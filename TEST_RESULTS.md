# TEST_RESULTS.md — u-azazex-your-session-has-expired-the-one-line-6bbcc24e

Final line (112 characters, 112 bytes, ASCII):

> Your session has expired. Please log in again. The verification code is in your email, which logged you out too.

## 1. Sandbox-sim (grader conditions)

Run from `cwd=/`, stdin closed (`< /dev/null`), env `TZ=UTC
PYTHONHASHSEED=0 LANG=C.UTF-8`, `MAKEFUN_OUTPUT_DIR` pointed at a temp dir.
Node v24.22.1. Three runs:

```
run1 wall=217ms exit=0
run2 wall=216ms exit=0
run3 wall=226ms exit=0
```

SHA-256 of `entry.txt` (all three identical — deterministic):

```
48d62022b143df4bcf2522a6380028703209aa6947918b13f70b08b096cf76f1  /tmp/sim1/entry.txt
48d62022b143df4bcf2522a6380028703209aa6947918b13f70b08b096cf76f1  /tmp/sim2/entry.txt
48d62022b143df4bcf2522a6380028703209aa6947918b13f70b08b096cf76f1  /tmp/sim3/entry.txt
```

## 2. Gate check (1–199 chars, UTF-8, not whitespace-only, one line, no trailing newline)

```
112 /tmp/sim1/entry.txt
chars: 112 | bytes: 112 | trailing newline: False | single line: True | whitespace-only: False
content: Your session has expired. Please log in again. The verification code is in your email, which logged you out too.
```

`od -c` tail confirms the file ends `... t o o .` with no `0a`:

```
0000140   g   e   d       y   o   u       o   u   t       t   o   o   .
0000160
```

Gate: PASS (112 in 1–199, UTF-8, single line, no trailing newline).
Runtime ~0.22 s per run, far under the 60 s wall.

## 3. Clean-copy verification

Package copied to a fresh directory (`/tmp/sim-clean`), run from there with
`MAKEFUN_OUTPUT_DIR=/tmp/clean-out`, stdin closed:

```
exit=0
Your session has expired. Please log in again. The verification code is in your email, which logged you out too.
112 /tmp/clean-out/entry.txt
```

PASS — the program works from a clean copy with no dependence on the build
directory (it never reads `process.cwd()`).

## 4. Kit check (fresh kit, `node cli/makefun.mjs check --kit . --repo <pkg> --worktree`)

```
4 passed, 1 failed, 15 skipped, 5 checked at submission
```

- PASS: `competition_open`, `snapshot` (5 files, 14,697 bytes, within caps),
  `license_osi` (MIT), `entrypoint` (main.ts at root, node22 accepted).
  (Re-run after adding TEST_RESULTS.md + CHECKLIST.md; same result.)
- FAIL: `transcripts_present` — EXPECTED: this build task forbids bundling;
  the parent agent bundles transcripts and submits. All transcript checks
  (`thinking_*`) are skipped for the same reason.
- `at submission` (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot): checked at submission by the site —
  the parent agent creates the repo and submits.
- `repo_readme` skipped (no remote yet — the README badges are already in
  live-badge format; weighed at submission).

No local grade exists for this competition (server grades every entry).
