# Security Policy

## Supported surfaces

- Public Landing: `https://lexis.revold.us`
- Matter Workspace: `https://lexis-dashboard.revold.us`

## Reporting a vulnerability

Email **roman@revold.us** with:

- affected URL / surface
- steps to reproduce (no exploitation payloads against third parties)
- impact summary

Please do **not** open public GitHub issues for unpatched credential or auth bypass reports.

## Out of scope / expected

- PACER remains blocked by product policy — “cannot e-file PACER” is not a vulnerability
- Anonymous Matter Sign-In gate is expected fail-closed across Landing ↔ Matter hosts
- Soft-404 on unknown Landing paths is intentional (real HTTP 404)

## Secrets

This public repository must never contain API keys, JWT secrets, Vault DBs, PACER credentials, or DEMO_KEY stubs.
If you find an accidental secret in a commit, email roman@revold.us immediately.

## Reporting a Vulnerability

Email `roman@revold.us`.
