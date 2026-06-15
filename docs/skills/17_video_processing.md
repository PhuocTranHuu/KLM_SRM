> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 17 - Video Processing

Goal: support short user-shot videos and render platform-safe variants.

## Phase 1 Priority

- User records/uploads short video.
- AI assists SEO/content, not primary video generation.
- System validates and renders variants.

## Validation

Check:

- file type.
- codec/container.
- duration.
- resolution.
- aspect ratio.
- size limit.
- audio presence.
- corruption/readability.

## Variants

Suggested outputs:

```txt
TikTok/Reels/Shorts: 1080x1920
YouTube long if needed: 1920x1080
Facebook feed: 1080x1350 or 1080x1920
X: compressed MP4 safe profile
```

## FFmpeg Rules

If FFmpeg is used:

- generate deterministic output names.
- keep original master file.
- store render logs.
- fail gracefully with actionable error.
- do not overwrite approved video version silently.

## Captions / Subtitles

Optional but recommended:

- extract transcript if possible.
- generate subtitles.
- allow user review before burn-in.
- respect safe zones for vertical video.

## Thumbnails

Generate/allow:

- frame capture thumbnail.
- AI suggested thumbnail text.
- user-selected thumbnail.

## Storage

Store:

```txt
master video
rendered variants
thumbnail
subtitle file
metadata JSON
```

Do not delete source media during clear cache.
