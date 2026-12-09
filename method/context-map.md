# Context map

Spaces hold durable working context. Shared concept records hold knowledge that crosses spaces.

## Spaces

A space is an inquiry, topic, course, exam, paper, project, or practice track. Its type helps routing but imposes no folder tree.

Every space has a `CONTEXT.md` that a session reads to resume: purpose, level, current target, constraints, source priority, current position, relationships, and open threads, as each applies. Logs, histories, procedures, and reference detail go in sibling files it links to.

Folders appear when they gain content. A small space may have only `CONTEXT.md` and `sessions/`. A large one may add sources, targets, attempts, assessments, artifacts, misconceptions, and an archive.

## Concepts and targets

Reusable concepts live under `local/knowledge/`. A space links to them and records its own targets. Binary search may need loop-invariant proofs for a university exam and search-on-answer recognition for interviews: the concept is shared, the evidence and expectations stay scoped.

## Relationships

Ordinary Markdown links express relationships such as prerequisite, assessed by, applied in, contrasts with, source for, attempted in, or artifact for. Add metadata fields only when they improve routing or a check.

## Progressive loading

Load in this order and stop when enough is known: `AGENTS.md`; `local/NOW.md` and `local/PROFILE.md`; the relevant space; learner records; concept records; then specific sources, attempts, assessments, or artifacts. An unrelated quick inquiry does not inherit yesterday's topic.

## Budgets

The files a session reads to resume have word budgets in `scripts/check-context.mjs`. The workspace keeps growing, so files will keep reaching them, and each time is a trade-off to decide, not a reflex:

- **Split** when the file holds separable parts: logs, histories, procedures, reference detail, finished threads, or rules that stand alone. Each part gets its own file one link away, and only what resuming needs stays.
- **Raise** when everything in it is live and read together, so a split would only add hops. Context is cheaper than it was but not free, since every word loads each time the file does.

Record a raise with its reason and date: for a private file in `local/settings/budgets.json`, as `{"<path>": {"budget": 1000, "reason": "...", "date": "YYYY-MM-DD"}}`; for a shared budget in the script itself, with a lesson. The deep clean revisits every raise and lowers it once the reason has passed.

## Lifecycle

Spaces are active, paused, completed, or archived. Archived spaces stay searchable but do not load by default. Keep links working when splitting, merging, renaming, or reopening.
