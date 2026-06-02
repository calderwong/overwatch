#!/usr/bin/env python3
from pathlib import Path
import subprocess, json

source_repos = [
  '$HAPA_FRONT_DOOR_ROOT',
  '$HAPA_OVERWATCH_ROOT',
  '$HAPA_DEV_PROTO_ROOT',
  '$HAPA_MLX_STATION_ROOT',
  '$HAPA_LLADA_NODE_ROOT',
  '$HAPA_LORE_NODE_ROOT',
  '$HAPA_OPEN_TASKS_NODE_ROOT',
  '$HAPA_TELEMETRY_NODE_ROOT',
  '$HAPA_KEYS_NODE_ROOT',
  '$HAPA_AGENT_REGISTRY_NODE_ROOT',
  '$HAPA_CRYPTO_NODE_ROOT',
  '$HAPA_CONSUL_NODE_PROTO_ROOT',
  '$HAPA_ANVIL_NODE_ROOT',
  '$HAPA_LUMINASTEM_STATION_ROOT',
  '$HAPA_AVATAR_NODE_ROOT',
  '$HAPA_OG_ROOT',
  '$HAPA_WIKI_VIEWER_ROOT',
  '$HAPA_WIKI_ROOT',
  '$HAPA_CHAT_APP_ROOT',
  '$HAPA_SONG_REGISTRY_ROOT',
  '$HAPA_SPACESHIP_DESKTOP_HIJACK_ROOT',
  '$HAPA_LANCE_NODE_ROOT',
  '$HAPA_LIVING_COMIC_ROOT',
  '$HAPA_JANUS_WORLD_NODE_ROOT',
  '$HAPA_CULTIVATION_SUITE_ROOT',
  '$HAPA_CYMATICA_ROOT',
  '$HAPA_CAPSULE_ROOT',
  '$HAPA_SPEC_SCAFFOLD_ROOT',
  '$HAPA_WIKI_GROWTH_AGENT_ROOT',
]

classified_non_repos = {
 '$HAPA_PULSE_PROTO_ROOT':'wrapper; source repo is nested hapa-cultivation-suite',
 '$HAPA_CYMATICA_PROJECT_ROOT':'wrapper; source repo is nested cymatica',
 '$HAPA_CAMPFIRE_SEED_ZIPPER_ROOT':'standalone utility launcher; source modules live as adjacent files, not promoted',
 '$HAPA_CU_ROOT':'ComfyUI runtime/model/data bundle',
 '$HAPA_MEDIA_SNAPSHOT_ROOT':'media export artifact folder',
 '$HAPA_HELP_FUND_ROOT':'mixed funding artifact/spec bundle; source repo is nested capsule',
 '$HAPA_FRONT_DOOR_ROOT-artifacts':'large raw/export artifact archive',
 '$HAPA_DESKTOP_ROOT/gemy-hapa-project-dragon':'single prose/reference doc only',
 '$HAPA_FRONT_DOOR_ROOT-dev-campfire-me-starter.rtfd':'macOS RTFD document bundle',
 '$HAPA_DESKTOP_ROOT/Hapa Song Lyrics':'song/lyrics document archive',
 '$HAPA_NOTEBOOK_MOD_ROOT':'wrapper; nested open-notebook is third-party fork already git/licensed upstream',
 '$HAPA_AC_ROOT':'empty placeholder',
 '$HAPA_DESKTOP_ROOT/Hapa Music.app':'macOS app bundle/launcher artifact',
 '$HAPA_FRONT_DOOR_ROOT-proto-dev-alpha-oh-hi-m':'single note pointing to hapa-dev-proto',
 '$HAPA_DESKTOP_ROOT/Launch Hapa Game Node Desktop.app':'macOS app bundle/launcher artifact',
 '$HAPA_DESKTOP_ROOT/Launch Hapa Dev Proto.app':'macOS app bundle/launcher artifact',
 '$HAPA_FRONT_DOOR_ROOT-production-runs':'production artifact collection; nested run repo is artifact-oriented and not promoted as source',
}

def git(args, cwd):
    r=subprocess.run(['git']+args,cwd=cwd,text=True,capture_output=True,timeout=90)
    return r.returncode, r.stdout.strip(), r.stderr.strip()

def has_mit_license(p: Path):
    for n in ['LICENSE','LICENSE.md','License.md']:
        f=p/n
        if f.exists():
            t=f.read_text(errors='ignore')[:4000]
            if 'MIT License' in t:
                return True, n
            return False, n
    return False, ''

def readme_image_refs(p: Path):
    f=p/'README.md'
    if not f.exists(): return []
    refs=[]
    for line in f.read_text(errors='ignore').splitlines():
        s=line.strip()
        if s.startswith('![') or '<img' in s.lower(): refs.append(s[:180])
    return refs

rows=[]
for s in source_repos:
    p=Path(s)
    row={'path':s,'exists':p.exists()}
    if p.exists():
        rc,out,err=git(['rev-parse','--show-toplevel'],p)
        row['git']=rc==0
        row['git_top']=out if rc==0 else ''
        row['is_repo_root']=(out==s) if rc==0 else False
        row['readme']=(p/'README.md').exists()
        row['mit_license'], row['license_file']=has_mit_license(p)
        rc,out,err=git(['status','--short'],p)
        row['dirty_lines']=len(out.splitlines()) if rc==0 and out else 0 if rc==0 else None
        rc,out,err=git(['log','--oneline','-1'],p)
        row['head']=out if rc==0 else ''
        row['readme_image_refs']=readme_image_refs(p)
    rows.append(row)

summary={
 'source_repo_count':len(source_repos),
 'classified_non_repo_count':len(classified_non_repos),
 'missing_paths':[r['path'] for r in rows if not r.get('exists')],
 'source_repos_not_git':[r['path'] for r in rows if r.get('exists') and not r.get('git')],
 'source_repos_not_repo_root':[r['path'] for r in rows if r.get('git') and not r.get('is_repo_root')],
 'source_repos_missing_readme':[r['path'] for r in rows if r.get('exists') and not r.get('readme')],
 'source_repos_missing_mit':[r['path'] for r in rows if r.get('exists') and not r.get('mit_license')],
 'source_repos_dirty':[{'path':r['path'],'dirty_lines':r.get('dirty_lines')} for r in rows if r.get('dirty_lines')],
 'ui_readme_screenshot_gap_note':'Static README screenshots now exist for the browser-dashboard/UI repos captured in the 2026-05-22 screenshot pass. Native/Electron/Vite apps that render blank or require runtime launch still need a dedicated runtime screenshot pass; see $HAPA_OVERWATCH_ROOT/ecosystem/REPORT_2026-05-22_REPO_NORMALIZATION.md.'
}
print(json.dumps({'summary':summary,'rows':rows,'classified_non_repos':classified_non_repos},indent=2))
