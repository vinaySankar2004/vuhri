# Learner model

An inspectable evidence system, not a hidden personality summary.

## What is remembered

Identity and privacy boundaries the user supplied; goals at inquiry, session, space, and long-term levels; declared and inferred preferences; capability in a defined context and level; specific misconceptions and their correction state; tentative patterns about what helps or hinders; commitments, open threads, and review suggestions.

## Evidence strength

Keep these types distinct:

1. User declaration
2. Recognition
3. Immediate explanation
4. Assisted attempt
5. Independent attempt
6. Transfer to a different problem
7. Delayed retrieval
8. Timed or constrained performance
9. External assessment

An attempt also records available notes, hints, timing, source, and relevant situation. One poor attempt does not erase stronger evidence.

## Descriptive states

Inferred preferences are `candidate`, `tentative`, `supported`, `confirmed`, `contradicted`, or `deprecated`. Capability is `unassessed`, `introduced`, `developing`, `reliable-with-support`, `reliable-independently`, `demonstrated-in-transfer`, or `stale`. No numerical mastery without a validated model and enough structured data.

## Contradictions

Keep evidence and counterevidence. Narrow the scope or update the interpretation without deleting history. A direct user correction changes behavior immediately.

## Storage

1. Session records hold meaningful events and attempts.
2. Atomic records distill reusable beliefs. Standing preferences live one per file in `local/preferences/`, each with its evidence.
3. Indexes route agents to records. `local/PROFILE.md` gives each preference one line and is read every session.

Archive old sessions when needed, keeping the links from active records to their evidence.

Write durable memory only when it may improve a future interaction. Collect inferred preferences as candidates and distill them at checkpoints, not after every message.

## User control

The user can ask what is remembered and why, correct a belief, change its scope, remove reminders, export a profile, or delete a topic and what was derived from it. A deletion names the claims that lose their only evidence.
