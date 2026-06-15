> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 08 - Copyright / Policy Risk Guard

Goal: AI warns about copyright/policy risk before user approval/publish.

AI should not help reup/copy third-party content.

Risk checks:

- unknown media rights.
- watermark/logo risk.
- music/audio rights risk.
- high text similarity.
- duplicate caption/script risk.
- unsupported claims.
- affiliate disclosure missing.
- spam/duplicate posting risk.
- platform-sensitive categories.
- misleading health/finance claims.
- prohibited products.

Risk levels:

```txt
LOW      -> original/owned/licensed, safe to review
MEDIUM   -> uses references/claims, needs citation/user check
HIGH     -> unknown media rights/high similarity/policy-sensitive
BLOCKED  -> obvious copied media/text, watermark, no rights declaration
```

Behavior:

```txt
LOW/MEDIUM -> allow approval with warning
HIGH       -> require explicit user confirmation + remediation suggestion
BLOCKED    -> block publish until remediated
```

Required disclaimer:

```txt
AI warning is not legal advice and cannot guarantee copyright safety.
```
