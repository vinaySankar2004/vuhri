---
name: consolidate
description: Deep-clean vuhri's rules and working notes so each rule has one home, nothing is stale or contradictory, wording stays lean, and the files every session loads stay small. Use when housekeeping reports a deep clean due and the person agrees, or when they ask to tidy, clean up, consolidate, or review the rules.
---

# Consolidate rules and notes

Rules drift as lessons land in whichever file was open, and notes go stale as work finishes. This pass restores one home per rule and lean working context. A user consolidates only their own `local/`; public files are the maintainer's.

## Inventory

Measure before reading: word counts now against the last clean (`git log` in each repository), so the pass starts with what grew. Then read every place a rule can live:

- Public: `AGENTS.md`, `method/`, `.agents/skills/`, `DECISIONS.md`, `MIGRATIONS.md`, `lessons/log.md`, `templates/`.
- Personal: `local/PROFILE.md`, `local/preferences/`, `local/settings/` (including each budget raise in `budgets.json`, kept only while its reason holds), `local/README.md`, and each space's `CONTEXT.md`.
- Any agent-private memory, which should hold only a pointer to `local/`.
- Working context: `local/NOW.md`, `local/artifacts/index.md`, `local/sessions/index.md`, and each space's position and open threads.

Many spaces can be cleaned in parallel, one helper per group of spaces, while the main pass takes the rules. Review every helper's diff before committing.

## Classify

For each rule, decide where it belongs, then what is wrong with it:

- Belongs: everyone goes to `method/` or a skill, this person to `local/preferences/`, one space to that space, a machine fact to `local/settings/environment.md`.
- Duplicated: keep the most specific home and link from the others. `DECISIONS.md` records the choice and why, never the method's how.
- Stale: it describes a tool, file, or decision that no longer exists. Delete it rather than annotate it.
- Contradicted: the later explicit statement wins. Keep the earlier one's evidence if it still informs scope.
- Unenforced: a rule that keeps failing gets a check, not more words.
- Finished or bloated: resolved threads leave the working context, and wordy passages are cut to what a reader needs. A file still at its budget is split or raised, as `method/context-map.md` decides.

## Propose, then apply

Show a migration map: rule, current home, target home, reason. Apply it on approval, or straight away when the person asked for the whole pass done. Update every link to a moved rule. When a change alters the shape of `local/`, add a `MIGRATIONS.md` entry.

## Verify

- `npm run check` passes, including the budgets in `scripts/check-context.mjs`.
- Links inside `local/` resolve: from `local/`, run `node ../scripts/check-links.mjs` and ignore hits inside dependencies and nested repositories.
- Walk test: from `AGENTS.md`, any task reaches its governing file within two reads.
- Record the date as `last_consolidation` in `local/settings/housekeeping.json`. Log a lesson when a rule's meaning or a check changed.
