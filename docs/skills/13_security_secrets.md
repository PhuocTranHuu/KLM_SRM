> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 13 - Security / Secrets

Goal: protect keys, tokens, OAuth credentials, DB credentials, and user data.

## Never Commit Secrets

Never commit:

- PostgreSQL connection string.
- OpenAI API key.
- Google SSO client secret.
- Zernio/provider API key.
- Affiliate webhook secret.
- JWT/session secret.

Use:

```txt
.env
.env.local
.env.example
```

Commit only `.env.example` with placeholder values.

## Config Separation

Use separate config for:

```txt
local
dev
staging
production
```

## Token Storage

For OAuth/provider tokens:

- encrypt at rest if stored.
- never expose to frontend.
- restrict by workspace/user ownership.
- support disconnect/revoke flow.

## Auth Security

- Passwords must be hashed.
- Local admin `admin/123` is dev-only.
- Production must force secure password/SSO.
- Sessions/JWT must expire.

## Logging Safety

Do not log:

- passwords.
- API keys.
- OAuth access/refresh tokens.
- full authorization headers.
- sensitive DB URLs.

Mask examples:

```txt
sk_abc...xyz
Bearer ***
```

## Admin Actions

Admin actions must be audited:

- user changes.
- role changes.
- cache clear.
- provider reconnect/disconnect.
- publish override.
