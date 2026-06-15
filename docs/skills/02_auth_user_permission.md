> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 02 - Auth / User / Permission

Required features:

- Login.
- Google SSO.
- User management.
- Role-based permissions.
- User profile management.
- Work/task history tracking.

Local test admin:

```txt
username: admin
password: 123
```

Security:

- Local/dev only.
- Never use this credential in production.

SSO Google:

- User will provide client ID/secret when needed.

## Minimum Roles

```txt
admin
manager
editor
viewer
```

## Suggested Permissions

```txt
users.manage
roles.manage
posts.create
posts.approve
posts.publish
posts.view
campaigns.manage
media.manage
analytics.view
affiliate.manage
system.cache.clear
audit.view
```

## Profile Requirement

- Profile area must appear top-right.
- Profile must be clickable.
- User can manage profile info/settings from there.
- Admin sees extra admin submenu inside profile menu.
