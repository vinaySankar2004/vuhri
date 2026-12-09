---
name: close-session
description: Close a sustained session. Bring the session record, NOW.md, and every document the session touched current and concise, then commit and push local/ if it is a Git repository. Use when the user says "close the session", or that they are done, stopping, or wrapping up, or when a sustained piece of work reaches a natural end.
---

# Close a session

A session is closed when a later session can resume from the files alone. Quick inquiries need none of this, and an incognito session leaves no record, so it is never closed this way.

## Update the record first

Write the session record before committing anything: what was demonstrated, the conditions, help used, and the date, in under 900 words. Preserve original attempts.

Then bring `local/NOW.md` current. Every session loads it, so its length is a standing cost.

- It holds what is live: each active space with its exact continuation point, and open threads that need an action.
- Move detail into the space, session record, or note it belongs to, and link to it. Do not restate a fact one link away.
- Delete what resolved. A finished thread is not context.
- Convert relative dates to absolute ones.

## Freshness pass

Apply the same discipline to every document the session created or edited, such as space `CONTEXT.md` files, procedures, preferences, `PROFILE.md`, and whatever links to them:

- It states the current status. Rewrite the status lines the session changed and delete what resolved.
- Each fact lives in one place. Replace a repeat with a link.
- It stays within its budget in `scripts/check-context.mjs`. Logs, histories, and procedures go to a sibling file the `CONTEXT.md` links to.

An explicit user rule from the session goes into `local/` once, where it belongs. A public rule changed because of what the session saw gets its entry in `lessons/log.md`.

## Tidy up

Offer to move to the Trash anything this session downloaded or generated that is no longer needed, as `method/housekeeping.md` describes. Offer the deep clean once if housekeeping reports it due.

## Checkpoint

If `local/` is its own Git repository, commit it at close without asking, once the freshness pass is done. Its contents are personal, so the only question is whether the writing is accurate. Run `npm run check:privacy` and `npm run check:context` first, and commit only this session's work, since other sessions may have changes in the same tree.

Only the maintainer commits to the public repository. Show what changed there, get a yes, and run `npm run check` for method, script, or skill changes. Never force-add ignored content. Follow `commit-changes` for staging, message style, and history, and create no tags.

## Push

When `local/` is a Git repository with a remote, push it after the commit so the session is backed up and can resume on another machine. Most users' `local/` is a plain folder, so the freshness pass is their whole close. Push the public repository only when the user asks. Report what is committed locally and what reached the remote, and never describe one as the other.

## Report

One short paragraph: what the session established, where it stopped, and the state of each repository it touched. The files carry the detail.
