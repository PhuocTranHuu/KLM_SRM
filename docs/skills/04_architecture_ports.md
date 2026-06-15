> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 04 - Architecture / Ports / SQL

Required full-stack architecture:

```txt
Frontend
Backend API
PostgreSQL database
Worker/Scheduler
Provider adapters
```

Suggested structure:

```txt
frontend/   -> web UI, port 9021
backend/    -> API, port 9011
docs/       -> project docs
scripts/    -> helper scripts if needed
```

Ports:

```txt
Frontend: 9021
Backend: 9011
PostgreSQL: provided later
```

Database:

- PostgreSQL.
- Local PostgreSQL already exists on user's machine.
- Do not assume connection details.
- Ask user when DB connection is needed.

Backend health endpoint required:

```txt
GET /health
```

Frontend must target backend:

```txt
http://localhost:9011
```

AI provider:

- OpenAI GPT-4o mini / 4.0 mini target.
- User will provide API key/config when needed.

Google SSO:

- User will provide credentials when needed.
