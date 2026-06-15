> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 15 - API Contract

Goal: keep Backend API consistent and frontend-friendly.

## Base Rules

- Backend runs on port `9011`.
- Health endpoint required: `GET /health`.
- Frontend calls `http://localhost:9011` locally.
- Use JSON request/response.

## Response Format

Success:

```json
{
  "success": true,
  "data": {},
  "meta": {}
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": {}
  }
}
```

## Pagination

Use:

```txt
?page=1&pageSize=20&sort=created_at:desc
```

Response meta:

```json
{
  "page": 1,
  "pageSize": 20,
  "total": 100
}
```

## Auth

Use standard auth/session strategy selected during implementation.

API must know:

- current user.
- workspace.
- role/permissions.

## Route Conventions

Suggested resources:

```txt
/api/auth/*
/api/users/*
/api/workspaces/*
/api/brands/*
/api/campaigns/*
/api/posts/*
/api/media/*
/api/schedules/*
/api/publish/*
/api/monitor/*
/api/analytics/*
/api/affiliate/*
/api/public-pages/*
/api/admin/*
```

## Error Codes

Use stable machine-readable codes.

Examples:

```txt
UNAUTHORIZED
FORBIDDEN
VALIDATION_ERROR
NOT_FOUND
CONFLICT
RATE_LIMITED
PROVIDER_ERROR
INTERNAL_ERROR
```

## Documentation

OpenAPI/Swagger is recommended once routes stabilize.
