> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 03 - UI Layout

Use clean, modern, light-first design.

Must-have layout:

```txt
Top main menu
Top-right profile dropdown
Main content area
Status cards/tables
Clear empty/loading/error states
```

Suggested top menu:

- Dashboard
- Campaigns
- Posts
- Media
- Calendar
- Monitor
- Analytics
- Affiliate
- Public Pages

Profile dropdown:

- My Profile
- Account Settings
- Connected Accounts
- Work History
- Logout
- Admin submenu for admin users

Admin submenu:

- Users
- Roles/Permissions
- System Settings
- Audit Logs
- Cache Management
- UI Translate / Edit UI Text

Visual rules:

- Bright/light-first palette.
- Modern spacing.
- Clear status badges.
- Avoid clutter.
- Responsive layout.
- Main body content inside the remaining app frame must occupy ~98% of the available content width, not feel narrow or centered like a small card.
- When the sidebar/menu is collapsed, the content area must automatically expand horizontally to use the newly available width.
- If a page adds a secondary/right-side block, default layout is 3/4 body width for primary content and 1/4 body width for the new right-side block.
- New right-side blocks must be configurable/adaptive, but the default priority is: primary block = 75%, secondary block = 25%.
- Frame/card/panel border radii in the product UI should be reduced to 1/2 of the previous large-rounded style for a lighter, calmer professional look.
- The entire System menu group is admin-only and must live inside the admin user's profile menu/dropdown.
- The standing/side navigation menu is reserved for business workflow features only; do not place admin/system configuration items there.
- Follow `docs/skills/11_SKILL_UIUX.md` as primary UI/UX standard.

## i18n / UI Translate Requirement

All visible UI text must be translation-key based, not hardcoded.

This includes:

- logo text.
- favicon/title/software name where configurable.
- page headers.
- page descriptions.
- column titles.
- labels.
- buttons.
- notices.
- messages.
- pop-ups/modals.
- warnings.
- alerts.
- empty/loading/error states.

## SQL Table: UITranslate

Required table fields:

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
```

Future languages can be added later.

Suggested `Type` values:

```txt
SoftwareName
LogoText
PageName
PageHeader
Description
ColumnTitle
Label
Button
Notice
Message
Popup
Warning
Alert
Tooltip
Placeholder
EmptyState
ErrorState
```

## Admin Edit-On-UI

Admin can enable `edit_on_UI` from admin menu.

When enabled:

- every translatable UI text shows a small black pencil edit icon.
- icon should be subtle and not break layout.
- clicking icon opens a small modal.
- modal lets admin update translation values directly.
- saving updates `UITranslate` in SQL.
- UI refreshes updated text without requiring code change when possible.

Rules:

- All pages/features must use this translation system.
- Do not hardcode display text except bootstrap/fallback cases.
- Fallback order should be current language -> English -> Vietnamese -> varName.
- Only admin role can use edit-on-UI.
- All translation edits must be audit logged.
