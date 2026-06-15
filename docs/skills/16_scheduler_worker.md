> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 16 - Scheduler / Worker

Goal: schedule and publish posts safely without duplicates.

## Lifecycle

```txt
draft
-> approved
-> scheduled
-> due
-> publishing
-> published
```

Failure states:

```txt
failed
retrying
needs_user_action
cancelled
```

## Rules

- Do not publish unapproved content.
- Do not publish before video/render is ready.
- Do not publish if account health is invalid.
- Use idempotency key per schedule item.
- Store every provider call as `PublishAttempt`.

## Retry Policy

Retry safe transient errors:

```txt
PROVIDER_ERROR
PLATFORM_ERROR
RATE_LIMITED after delay
NETWORK_ERROR
```

Do not auto-retry without user action:

```txt
AUTH_EXPIRED
PERMISSION_MISSING
POLICY_REJECTED
MEDIA_INVALID
BLOCKED_COPYRIGHT_RISK
```

## Duplicate Prevention

- Lock schedule item during publish.
- Check existing successful `PublishAttempt` before retry.
- Use provider idempotency if supported.
- Store platform post URL/ID once published.

## Dead Letter

After max retries:

```txt
status = needs_user_action
```

Show in Monitor dashboard.

## Timezone

Store:

```txt
scheduled_at_utc
timezone
user_selected_local_time
```
