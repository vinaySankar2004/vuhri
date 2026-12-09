# Housekeeping

Keep the workspace safe, current, small, and consistent without making the person manage it. Many people using vuhri are not technical and are wary of an agent with access to their computer. Earn that trust by staying in bounds and asking plainly.

## Session start

Where `local/` exists, run `npm run housekeeping` once per session, except in incognito. It reports large items and, for a user, whether a newer version exists. Raise its findings after the first request is handled, in one short message.

## Roles

`local/settings/housekeeping.json` sets `role`; a missing file means `user`.

- `maintainer` develops vuhri and may commit and push the public repository through `commit-changes`.
- `user` never commits, pushes, or edits the public repository's files. Their `local/` is theirs.

## Stay inside the folder

Do not read, change, install, or download anything outside the vuhri folder unless the person asks for that specific thing. Downloads and generated files go inside it, in the project they serve, unless the person names a place. Download what a task needs when it needs it, and offer to remove it when the task ends.

## Updates

For a user, housekeeping checks for a newer version at most once a day. When one exists, ask in everyday words, such as "A newer version of vuhri is ready. Want me to update it now?", never mentioning Git, pulling, or branches. On a yes, run `npm run housekeeping -- --update`. If it reports that vuhri's own files were changed locally, force nothing: say in a sentence that the update has to wait.

An update is finished only when the person's `local/` matches the new conventions. The update adds new template files without overwriting theirs, then lists the pending `MIGRATIONS.md` entries. Apply them as that file says and tell the person what is new in a sentence or two. Pending entries reported without an update, after a long gap for example, get the same treatment. A maintainer whose change alters the shape of `local/` adds a `MIGRATIONS.md` entry in the same commit.

## Disk space

The run lists dependencies, build output, and caches over 50 MB, renders and evidence over 100 MB, any other file over 100 MB, session copies under `.claude/worktrees/`, and the folder's total.

When something is worth raising, say what it is, its size, whether and how quickly it can be recreated, and what removing it changes. Group similar items into one question, for example: "Two video projects hold 350 MB of downloaded building blocks. They come back with one command in about a minute when you next edit those videos. Want me to clear them?"

- Remove only on a yes, by exact path, and only to the Trash, which can restore it until emptied.
- Never suggest removing originals or inputs, the only copy of anything, `final/` outputs, or an active project's evidence.
- When the person says to keep something, run `npm run housekeeping -- --keep <path>`. It is raised again only if it grows by half.
- Session copies under `.claude/worktrees/` may belong to running sessions. Report their size and leave removal to the person or the app.

Clean up after work too. Once a session's output is verified, offer to move its scratch, such as frames, temporary renders, and check screenshots, to the Trash. When a project ends, offer to keep only its `final/`. When someone hands over a file to keep, copy it into `local/`, confirm the copy is identical, and offer to move the original to the Trash.

## Deep clean

Rules and notes drift as lessons land wherever a file was open and threads finish. Housekeeping reports a deep clean due when none is recorded, the last was over 30 days ago, or five lessons were logged since. Offer it once in everyday words, for example: "It has been a while since vuhri's rules and notes were tidied. Want me to do a clean-up pass?" On a yes, run the `consolidate` skill. A user's pass covers only their own `local/`.
