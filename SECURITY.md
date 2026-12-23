# Security Policy

## Supported surfaces

- Public Landing: `https://lexis.revold.us`
- Matter Workspace: `https://lexis-dashboard.revold.us`

## Reporting a Vulnerability

Email **roman@revold.us** with:

- affected URL / surface
- steps to reproduce (no exploitation payloads against third parties)
- impact summary

Please do **not** open public GitHub issues for unpatched credential or auth bypass reports.

## Out of scope / expected

- Court e-filing is not offered; its absence is not a vulnerability
- Matter Workspace asking anonymous visitors to sign in is expected behavior
- Unknown Landing paths returning HTTP 404 is intentional

## Secrets

This public repository must never contain API keys, signing secrets, databases, or account credentials.
If you find an accidental secret in a commit, email roman@revold.us immediately.
