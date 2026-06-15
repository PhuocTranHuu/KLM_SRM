> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 19 - Observability / Logging

Goal: make publish, scheduler, provider, auth, and analytics issues traceable.

## Structured Logs

Use structured logs with fields:

```txt
timestamp
level
request_id
user_id
workspace_id
action
entity_type
entity_id
message
error_code
```

## Request ID

Every API request should have a request ID.

- Generate if missing.
- Return in response header if possible.
- Include in logs.

## Audit Logs

Audit important actions:

- login/logout.
- user/role changes.
- social account connect/disconnect.
- content approval.
- schedule create/update/cancel.
- publish attempt.
- affiliate destination changes.
- admin cache clear.

## Publish Attempt Logs

For each publish attempt store:

```txt
schedule_item_id
provider
platform
status
request_summary
response_summary
raw_response_safe
error_code
started_at
finished_at
```

Do not store secrets/tokens in raw logs.

## Health / Status

Required:

```txt
GET /health
```

Recommended later:

```txt
GET /status
GET /admin/jobs
GET /admin/provider-health
```

## Error Taxonomy

Use stable error codes from API/provider skills.

Show user-friendly messages in UI, keep technical details in admin/debug view.
