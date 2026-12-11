# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/irfanaguswahyudi/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/irfanaguswahyudi/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

## What it does

`main.ts` writes one line — the "your session has expired, please log in
again" notice, rewritten to hurt — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output/entry.txt`). Exactly one line, no trailing newline,
deterministic, no dependencies, no network, no randomness.

## The line (112 characters, 112 bytes)

> Your session has expired. Please log in again. The verification code is in your email, which logged you out too.

The mechanism: the expired session doesn't just lock you out — the way back
in (the verification code in your email) sits behind the very door that just
closed. Recovery itself is the trap.

## Run

```sh
node main.ts
```

## Test in seconds

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && wc -c /tmp/out/entry.txt && cat /tmp/out/entry.txt
```

Expected: `112` bytes, the single line above, no trailing newline
(`xxd /tmp/out/entry.txt | tail -1` ends with `...too.` and no `0a`).

## Files

- `main.ts` — the entrypoint (Node 22, type-stripping)
- `LICENSE` — MIT
- `TEST_RESULTS.md` — real execution proof (sandbox-sim, 3× determinism, gate check)
- `CHECKLIST.md` — contract checklist + judge-critique rounds
