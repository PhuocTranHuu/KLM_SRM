> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 18 - Public Page / SEO

Goal: ssocial owns a public content hub for posts, albums, videos, and affiliate CTAs.

## Public Routes

Suggested:

```txt
/blog/{slug}
/video/{slug}
/album/{slug}
```

## Page Purpose

- Embed/list published videos from TikTok/YouTube/Facebook/X/etc.
- Show SEO title/description.
- Show related posts in same topic/group.
- Show affiliate CTA/buttons.
- Track web-owned views/clicks.

## SEO Requirements

Each public page should include:

- title tag.
- meta description.
- canonical URL.
- Open Graph tags.
- Twitter card tags.
- structured data where relevant.

Recommended schema:

```txt
VideoObject
Article
BreadcrumbList
```

## Related Links

Related content should support:

- same campaign.
- same topic/group.
- same affiliate destination.
- manually selected links.
- AI suggested links, user approved.

## Affiliate CTA

Affiliate links must be tracked through ssocial short links.

Display rules:

- clear CTA button.
- optional disclosure.
- do not hide affiliate nature where disclosure required.

## Embeds

Store social embed URLs and platform post URLs separately.

If embed fails:

- show fallback thumbnail/link.
- keep affiliate CTA visible.
