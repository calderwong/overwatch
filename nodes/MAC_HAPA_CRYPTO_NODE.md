# Hapa Crypto Node — Swift-Native Cryptography Service

**Status:** VERIFIED (self-test)
**Maintainer:** Overwatch (Cascade)
**Architecture:** Swift Native (Hummingbird + CryptoKit)
**Default Port:** 8736

## 1) Overview
A "Swift-army-knife" for cryptographic operations. This node is detached from any wallet UI to provide a secure, performant, and modular service for encryption, signing, and identity verification across the Hapa ecosystem.

## 2) Design Goals
- **Performance:** Leverage Apple Silicon's hardware-accelerated CryptoKit.
- **Security:** Strict loopback-by-default, Bearer token auth, and clear boundaries between key storage and operation.
- **Modularity:** Stateless API for core crypto functions (encrypt/decrypt/sign/verify).
- **Standards:** Support for AES-GCM, ChaChaPoly, Ed25519, P256, and future post-quantum stubs.

## 3) API Contract (v1)

### Public
- `GET /health` -> `{ "ok": true, "service": "hapa-crypto-node" }`

### Authenticated (Bearer Token)
- `GET /v1/capabilities` -> List supported algorithms and curves.
- `POST /v1/encrypt` -> Symmetric encryption (AES-GCM).
- `POST /v1/decrypt` -> Symmetric decryption (AES-GCM).
- `POST /v1/sign` -> Generate digital signatures (Ed25519).
- `POST /v1/verify` -> Validate digital signatures (Ed25519).
- `POST /v1/identity/generate` -> Generate new identity keys (Ed25519 or P256).
- `POST /v1/hash` -> SHA256 or SHA512 hashing.
- `POST /v1/exchange` -> P256 (ECDH) key agreement / shared secret.

## 4) Implementation Plan
1. **Repository:** `$HAPA_CRYPTO_NODE_ROOT`
2. **Framework:** Hummingbird (lightweight Swift HTTP server).
3. **Core:** `CryptoKit` for primary operations.
4. **Auth:** Bearer token persisted to `.node_token`.
5. **CLI:** `hapa-crypto` CLI for local operations.
6. **UI:** Minimal "Lore Mode" console for monitoring.

## 5) Security Invariants
- Keys never leave the node memory unless explicitly exported (authed).
- Every operation is logged to Telemetry if enabled.
- Private keys stored in `data/keys` (encrypted at rest if possible).
