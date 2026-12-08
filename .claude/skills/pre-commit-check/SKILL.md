---
name: pre-commit-check
description: Run lint and build, scan the diff for leftovers, then suggest a commit message. Use when the user says commit, ready to commit, or wrap up.
disable-model-invocation: true
---
Steps:
1. Run `git status --short` to see what changed.
2. Run lint and build (commands in AGENTS.md). Fix failures.
3. Review the diff for leftover `console.log`, `debugger`, TODOs, commented-out code, accidental secrets or large files.
4. Suggest a conventional commit message (`feat:`, `fix:`, `style:`, `content:`, `chore:`).
5. Wait for the user's approval before running `git commit`.
