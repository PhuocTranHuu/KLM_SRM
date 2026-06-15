> Reading protocol: This file is part of `PJ_Context.md` Required Reading Flow.
> After reading this file fully, return to `docs/PJ_Context.md`, continue from the next required item, and do not plan/code until the full flow is complete.
# 05 - Runtime BAT Menu

Project must include Windows `.bat` menu script.

Suggested script:

```txt
run_menu.bat
```

Required menu:

```txt
1. Start all FE + BE
2. Stop all FE + BE
3. Clear cache
4. Show status
5. Exit
```

Behavior:

- FE runs on port `9021`.
- BE runs on port `9011`.
- Start FE/BE in two separate terminals.
- Stop all must stop FE/BE processes and related terminals when possible.
- Avoid orphan processes.
- Clear cache must not delete DB/user data.

Potential cache targets:

- frontend build cache.
- backend temp/cache.
- local logs if safe.
- node_modules cache only with explicit approval.
