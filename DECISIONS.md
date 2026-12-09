# Decisions

Choices that stay settled until new evidence changes them. Each records the choice and why. The method file it links to holds the how.

## 2026-12-09

### Budget every file a session reads to resume

Word budgets now cover space `CONTEXT.md` files, preference files, and the artifact index, as well as the entry files. Between the deep cleans of 2026-11-03 and 2026-12-09 those unbudgeted files roughly doubled while the budgeted ones held, so a limit works where a reminder did not.

### Decide each budget overflow on its trade-off

The workspace grows without end, so files will keep reaching their budgets. A budget is a prompt to decide, not a ceiling: split a file whose parts are separable, or raise the budget, with a recorded reason, when everything in it is live and read together. Larger context windows make raises affordable up to a point, and every raise is revisited at the next deep clean. See `method/context-map.md`.

## 2026-10-08

### Use the built-in browser first and Claude in Chrome as the fallback

The desktop app's Browser pane needs no setup and stays apart from the person's own browsers. Claude in Chrome is used only when the pane fails. Driving Safari through AppleScript was rejected, because it needs a Safari switch that lets any app with Automation access run code in every open tab, plus more macOS permissions, and it cannot reliably reach private windows. See `method/browsers.md`.

## 2026-10-03

### Verify Claude Code first

Claude Code is the primary environment, and the people vuhri is shared with use it in the desktop app. Codex and other agents stay compatible through `AGENTS.md`, plain files, and Agent Skills conventions. This replaces the earlier Codex-first decision.

### Keep one home per rule

Shared method lives in `method/` and skills, personal preferences in `local/preferences/` indexed by `local/PROFILE.md`, space rules in their space. An agent's private memory holds only a pointer, because rules kept there were invisible to other agents and drifted. The `consolidate` skill repeats the audit.

### Separate maintainer and user roles

People who use vuhri without developing it are wary of an agent with access to their computer. For them the agent stays inside the vuhri folder unless asked, never commits to the public repository, and offers updates in everyday words. See `method/housekeeping.md`.

### Keep the workspace small

Download what a task needs when it needs it. Remove only on a yes and only to the Trash, and remember what the person chose to keep. See `method/housekeeping.md`.

### Treat the HTML frame renderer as a peer of Remotion

A page that draws any frame from a time value, captured in headless Chromium and encoded with ffmpeg, produced the most successful video so far without a per-project install. See `direct-video/references/rendering.md`.

### Keep beat analysis optional

Beat analysis needs librosa, which breaks the Python-plus-ffmpeg boundary. It stays optional, with pinned requirements, installed only when a video needs it, and never part of the verification gate.

## 2026-09-21

### Let the medium decide how mathematics is written

Chat renders markdown in a proportional font, where subscripts collide with emphasis and nothing aligns, so displayed mathematics goes in fenced code blocks there. A web page typesets. See `method/math-notation.md`.

### Treat a growing annotated document as append-only

The learner's annotated copy is the only place their work exists, so the document is never regenerated. New sections are spliced in and corrections are inserted pages. See `method/artifacts.md`.

### Require an artifact to survive printing

An artifact meant for paper or a tablet must transfer completely apart from its interactivity, and every page is inspected after any content change. See `method/artifacts.md`.

## 2026-09-16

### Allow incognito sessions

A session declared incognito in its first message reads and writes no personal state. It is one way: it cannot be declared later, because that would mean deleting work already recorded, and it cannot be lifted, because a session that can rejoin memory is not private. The agent never offers it. See `AGENTS.md`.

## 2026-08-24

### Use vuhri as the public identity

The project, repository, package scope, and studio use the lowercase name `vuhri`.

### Make video pre-verification portable and evidence-backed

Every built video passes a verification stage against the actual render before a person reviews it. The boundary is Python 3, `ffmpeg`, `ffprobe`, JSON, Markdown, and PNG, so any agent or a person at a terminal runs the same checks. An automated pass never implies a visual pass. See `direct-video/references/observability-and-verification.md`.

### Direct for non-editors by default

Video work assumes the person can describe the idea, audience, taste, and reaction but not production terms. The director recommends in plain language and asks only for business, truth, source, permission, or taste decisions it cannot infer safely.

### Separate general video direction from its adapters

`direct-video` owns the format-neutral direction, stable IDs, revision protocol, and library. `remotion-learning-director` adds instructional evidence and `remotion-marketing-director` adds campaign, proof, and claims, each as a thin layer.

### Size the video process by duration

2 to 45 seconds is the rapid high-polish envelope, 45 to 90 seconds adds sections and review, and longer work is built in chapters. The boundary controls process and promises, not ambition. See `direct-video/references/duration-and-quality.md`.

### Learn from verified outcomes at the closest layer

Raw generated output is never a reference. A correction stays project-specific until reuse or a deliberate cross-topic test supports a broader rule, and a promoted failure lesson carries a regression check. Library entries start as candidates and earn stability from rendered evidence. See `direct-video/references/learning-loop.md`.

## 2026-08-23

### Begin with the inquiry

vuhri answers or teaches first. It does not force a course, mode, or onboarding ritual onto an ordinary question.

### Use spaces for durable continuity

A space can be an inquiry, topic, course, exam, paper, project, or practice track. A course is one possible context, not the root abstraction.

### Keep public method and private learner state separate

The public repository holds reusable method and tooling. `local/` holds personal sources, attempts, memory, and artifacts.

### Store structured evidence by default

Meaningful sessions store concise evidence. Raw transcripts are not duplicated.

### Keep inferred preferences tentative

Explicit preferences take effect immediately. Inferred ones begin as candidates, keep counterevidence, and strengthen only through confirmation or repeated use.

### Track capability with conditions

Capability records say what was demonstrated, in which context, with what help, and when, using descriptive states rather than unsupported percentages.

### Treat artifacts as instructional software

A learning artifact begins with a brief and is verified in a real browser for build, interaction, visuals, accessibility, and instruction.

### Grow the artifact kit from use

The shared kit gains components that proved useful in real artifacts. It does not predict a catalog in advance.
