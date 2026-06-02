import "@astrouxds/astro-web-components/dist/astro-web-components/astro-web-components.css"

let astroPromise: Promise<void> | null = null

export async function setupAstro(): Promise<void> {
  if (astroPromise) return astroPromise
  if (typeof window === "undefined") return Promise.resolve()

  ;(window as any).RUX_ICONS_PATH = "/icons/"

  astroPromise = (async () => {
    const { defineCustomElements } = await import(
      "@astrouxds/astro-web-components/loader"
    )
    await defineCustomElements(window as any)
  })()

  return astroPromise
}
