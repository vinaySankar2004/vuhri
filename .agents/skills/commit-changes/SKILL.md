---
name: commit-changes
description: Create a careful Git checkpoint when the user asks to commit, save, checkpoint, or commit and push repository work. Inspect scope, protect private data, run proportionate checks, and report the resulting state. A commit request does not imply permission to push, amend, force-push, or create a remote.
---

# Commit changes

Make the repository easier to understand and resume while preserving the user's work and authorization boundaries. Only the `maintainer` role commits to the public vuhri repository; a user's commits stay in their own `local/` (see `method/housekeeping.md`).

## Inspect before staging

Read the repository instructions. Inspect the branch, status, staged and unstaged diffs, and relevant untracked files. Treat pre-existing or unrelated changes as the user's work, included only when the request clearly covers them.

Check for private learner data, credentials, generated output, large binaries, and tool state. Run `npm run check:privacy` in vuhri. Never force-add ignored content to make the tree look clean.

## Commit only this session's work

Several sessions may run at once in the same files. A plain "commit" means this session's changes only.

- Stage the paths this session created or edited, never `git add .` or `-A`, unless the user explicitly says to commit everything.
- A file other sessions also changed gets hunk-level staging: build a patch from `git diff <file>`, keep this session's hunks, apply it with `git apply --cached`, and confirm with `git diff --cached` that nothing foreign went in.
- If a hunk mixes this session's lines with another's, or context was summarized and ownership is unclear, ask before staging it.
- If the index already holds another session's staged changes, commit through a temporary index so they stay staged. Set `GIT_INDEX_FILE` to a new file in the Git directory, run `git read-tree HEAD`, and add this session's paths there. For a shared file, write this session's version with `git hash-object -w` and stage it with `git update-index --cacheinfo`. Commit, delete the temporary index, then run `git reset -q -- <those paths>` in the real index.
- Report what was left unstaged, so other sessions' work is visibly untouched.

## Form the checkpoint

One coherent change per commit when practical. Review the staged diff before committing.

Run checks proportionate to the change, and the full check before a release or a broad foundation change. Never bypass hooks or checks to finish a commit.

Follow the repository's message style; otherwise a concise imperative subject with a conventional type such as `feat`, `fix`, `docs`, `test`, `refactor`, or `chore`, and a body only when the reason is not evident from the diff. A public rule changed because of something seen in use carries its `lessons/log.md` entry in the same commit.

Create a new commit. Never amend, rewrite history, squash, or change authorship unless the user explicitly asks.

## Push only when authorized

A commit is local. Push only when the user also asks, or has clearly established that this checkpoint should be synchronized now. The one standing case is `local/` at session close, which `close-session` pushes when it has a remote.

Before pushing, inspect the remote and upstream and use an ordinary push. Never force-push unless the user explicitly asks for the rewrite and the exact target is verified. Do not create a missing remote until the user or clear project context establishes ownership and visibility. If the remote advanced, fetch and inspect the divergence rather than overwriting it.

## Verify and report

After committing, report the short hash, subject, checks run, and any changes left out. After pushing, confirm whether local `HEAD` equals the upstream branch. Ignored private state may remain locally and is never described as synchronized.
