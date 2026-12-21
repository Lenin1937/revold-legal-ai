# Architecture (public, high-level)

```text
Browser (EN/ES/RU)
   │
   ├─ Landing  https://lexis.revold.us        (registration, SEO hubs)
   │              JWT handoff
   └─ Matter   https://lexis-dashboard.revold.us
                 ├─ Case Law / Reader
                 ├─ U.S. Law Library
                 ├─ Matters / Evidence / Petition
                 ├─ Tracker / Chat / Admin (role-gated)
                 └─ same-origin API proxies
```

## Design principles

- **PUBLIC HTTPS first** for product claims (not loopback)
- **LOCAL-first** tabs work without paid tokens; Token Vault is optional submenu only
- **Fail-closed** auth across Landing ↔ Matter hosts
- **Honesty gates** on connectors (PACER blocked, no DEMO_KEY)

## What is intentionally omitted here

Private deploy trees, database DSNs, Cloudflare tokens, vault slots, and corpus filesystem maps are not published in this repository.
