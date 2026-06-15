> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 14 - Database Schema / Migration

Database: PostgreSQL.

## Rules

- Do not assume local DB credentials; ask user when needed.
- Do not drop data without explicit approval.
- Use migrations for schema changes.
- Use seed script for local admin only.

## Migration Naming

Suggested pattern:

```txt
YYYYMMDDHHMM_description.sql
```

or framework-equivalent naming.

## Base Fields

Most tables should include:

```txt
id
created_at
updated_at
created_by
updated_by
is_deleted / deleted_at if soft delete needed
```

## Multi-Tenant Boundary

Core business tables should include:

```txt
workspace_id
brand_id if applicable
```

Every query must enforce workspace ownership.

## Suggested Core Tables

```txt
users
roles
permissions
user_roles
workspaces
workspace_members
brands
social_accounts
provider_connections
campaigns
topics
content_drafts
content_variants
seo_metadata
video_assets
rendered_videos
approvals
schedule_items
publish_attempts
published_posts
public_content_pages
affiliate_destinations
affiliate_links
click_events
conversion_events
analytics_snapshots
audit_logs
UITranslate
```

## UITranslate Table

Required fields:

```txt
ID
varName
Page
Type
NameVi
NameEn
NameZh
NameJp
NameKr
created_at
updated_at
updated_by
```

Recommended unique key:

```txt
(Page, varName)
```

## Index Priorities

- `workspace_id`
- `brand_id`
- `campaign_id`
- `post_id`
- `platform`
- `scheduled_at`
- `status`
- `created_at`
- affiliate `link_code`
- analytics snapshot date

## Seed Admin

Local/dev seed only:

```txt
username: admin
password: 123
role: admin
```

Passwords must be hashed.
