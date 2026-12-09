# Migrations

Changes that require an existing `local/` to be aligned. After an update, `npm run housekeeping` lists every entry newer than `aligned_through` in `local/settings/housekeeping.json`. Apply them oldest first. Make mechanical changes directly, ask before changing the person's own content, explain what is new in everyday words, then run `npm run housekeeping -- --aligned`.

Maintainers add an entry whenever a change alters the shape of `local/`, such as a template, settings file, folder, or file format, and set `aligned_through` in `templates/local/settings/housekeeping.json` to the entry's date. Paths below are relative to `local/`.

## 2026-12-09: Word budgets for spaces and preferences

- `npm run check:context` now also holds each space's `CONTEXT.md` to 800 words, each file in `preferences/` to 500, and `artifacts/index.md` to 800. Offer to bring any file over budget down: logs, histories and procedures move to a sibling file the `CONTEXT.md` links to, and a preference file holding several separate rules splits into one file per rule, each with its line in `PROFILE.md`. Ask before rewording the person's own text.

## 2026-11-03: Drop the unused memory settings

- `settings/memory.yaml` was never read by any script or method, and its `local_only` setting did not match how people back up `local/`. The template no longer has it. Offer to move this person's copy to the Trash.

## 2026-10-03: Housekeeping settings and one home for preferences

- `settings/housekeeping.json` now holds the role, kept items, and alignment date. The update adds it with `role` set to `user`; change it only if this person develops vuhri.
- Standing preferences live one per file under `preferences/`, each indexed by one line in `PROFILE.md` with its evidence in the file. Offer to move any preference held elsewhere, such as an agent's private memory, into that shape.
- `PROFILE.md` is read at every session start, so keep it under 400 words. `npm run check:context` enforces this and the 450-word limit on `NOW.md`.
