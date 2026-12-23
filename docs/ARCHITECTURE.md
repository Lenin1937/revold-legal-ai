# Architecture (public, high-level)

```text
Browser (EN/ES/RU)
   │
   ├─ Landing  https://lexis.revold.us        (registration, public pages)
   │              sign-in handoff
   └─ Matter   https://lexis-dashboard.revold.us
                 ├─ Case Law / Reader
                 ├─ U.S. Law Library
                 ├─ Matters / Evidence / Petition
                 └─ Tracker / Chat / Admin (role-gated)
```

## Design principles

- **HTTPS public sites** are the reference for every product claim
- **Local-first** tabs work without paid keys
- **Closed by default:** the workspace requires sign-in
- **No imitation connectors:** a feature that is not available is not presented as available

## What is intentionally omitted here

Deployment details, configuration, and corpus storage are not published in this repository.
