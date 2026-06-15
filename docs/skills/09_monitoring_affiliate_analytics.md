> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 09 - Monitoring / Affiliate / Analytics

System should aggregate:

- social platform views/engagement.
- public web page views.
- affiliate clicks.
- conversions.
- revenue/commission.
- ROI.

Dimensions:

- platform.
- post.
- campaign.
- topic/group.
- click source.
- affiliate destination.
- date/device/country.

Affiliate tracking:

- ssocial owns short links.
- link per post/platform/source.
- public web pages show affiliate CTA/buttons.
- conversion tracking via network webhook/postback/import when available.

Sources should distinguish:

```txt
tiktok
youtube
facebook
threads
x
public_web_page
related_post
email_or_manual
```

Monitor statuses:

```txt
scheduled
rendering
ready
publishing
published
failed
retrying
token_expired
rejected_by_platform
needs_user_action
```
