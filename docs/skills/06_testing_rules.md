> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 06 - Testing Rules

When testing locally:

- Always verify FE port = `9021`.
- Always verify BE port = `9011`.
- Backend health endpoint should be checked at `http://localhost:9011/health`.

When testing browser login:

- Confirm URL uses FE port `9021`.
- Confirm API uses BE port `9011`.
- Before entering username/password:
  - clear existing input value first.
  - then type fresh value.
- Do not rely on stale browser autocomplete.

Local test credential:

```txt
admin
123
```
