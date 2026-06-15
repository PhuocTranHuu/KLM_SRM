> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 12 - Provider Adapter

Goal: keep ssocial core independent from Zernio/all-in-one APIs.

## Rule

Zernio or any all-in-one API is a provider adapter only, never core domain.

## Required Interface Areas

```txt
connect account
list accounts
check account health
upload media
create/schedule/publish post
get publish status
fetch post URL
sync analytics
fetch inbox/comments if needed later
```

## ID Mapping

Always store internal IDs first:

```txt
internal_account_id -> provider_account_id
internal_post_id    -> provider_post_id
internal_post_id    -> platform_post_id
```

Never expose provider IDs as primary app IDs.

## Normalized Error Codes

```txt
AUTH_EXPIRED
PERMISSION_MISSING
MEDIA_INVALID
RATE_LIMITED
DUPLICATE_CONTENT
POLICY_REJECTED
PROVIDER_ERROR
PLATFORM_ERROR
UNKNOWN
```

## Migration Readiness

Every provider must implement the same adapter contract.

Future adapters:

- ZernioProvider
- SelfHostedProvider
- NativeYouTubeProvider
- NativeMetaProvider
- NativeTikTokProvider

## Publish Safety

- Use idempotency keys for publish attempts.
- Never publish same schedule twice.
- Store raw provider response for debugging.
- Do not let provider outage corrupt internal state.
