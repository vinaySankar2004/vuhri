# Artifacts

An artifact is anything vuhri builds to be seen: a web page, a document, a deck, or a video. It earns its place only when a smaller explanation cannot do the job. Personal artifacts and their evidence live under `local/artifacts/`.

## Choose the smallest fit

| Job | Build | Route | Done when |
| --- | --- | --- | --- |
| Show something during a conversation | A sentence, table, trace, or sketch in chat | Answer directly; mathematics follows [math-notation.md](math-notation.md) | It reads clearly where it is shown |
| Let someone see or manipulate a concept | An interactive page | `build-web-artifact`, then `verify-web-artifact` | All four lanes pass in a real browser |
| Notes read and annotated over months | An accumulating document | [Accumulating documents](#accumulating-documents) | Every new page is inspected in print |
| A talk | A deck set from one outline | [Slide decks](#slide-decks) | Every slide stepped, every printed page inspected |
| A loop, sting, or micro-animation | One shot, 2 to 6 seconds | `direct-video`: one shot sentence, then build | Verifier and visual pass |
| A short video | Beats and shots, 6 to 45 seconds | `direct-video` brief, beat sheet, and shot plan, then build | One frame per second and every boundary reviewed |
| A longer video | A staged workspace, 45 seconds and up | `direct-video` with `init_video_project.py` and a design board; chapters past 90 seconds | Board approved, then each section reviewed |
| A social post | A video, graphic, or carousel per platform | `manage-social` | Handed over, then logged with its numbers |
| A change to any of these | The smallest stable target | The medium's revision rules; for video, the revision protocol | The change and its seams are rechecked |

For learning, start with `direct-learning-artifact` whatever the medium; it may conclude a chat answer is enough. Learning videos add `remotion-learning-director`; marketing, ads, and launch clips add `remotion-marketing-director`.

An artifact is unfinished until it has been exercised in its actual format: clicked through in a browser, printed and inspected page by page, or played with sound.

## Learning artifacts

Before building, state the concept, objective, learner action, misconception or difficulty, why this format, source basis, and success evidence. Track state as `draft`, `built`, `technically-verified`, `instructionally-verified`, `used`, `revised`, or `archived`.

## Interactive websites

Build from the shared artifact kit when its primitives fit, and keep domain logic in the artifact. Promote a shared component only after real reuse.

## Accumulating documents

A course or project notebook grows a section at a time while the learner annotates their copy and inserts pages of their own. That copy is the only place their work exists, so the document is never regenerated: each new section is rendered alone and spliced into the file they return.

The contents page belongs to the document and is replaced when stale. Every other page belongs to the learner once delivered, so a correction is an inserted page, never a replacement.

- One source file produces both the live page and the export, and can render a named subset of itself.
- Inspect the returned file before placing anything, since their inserted pages move the layout.
- Keep the filename stable for the life of the document.
- Assume every returned page is marked. Tablet exports often flatten ink into the page, so an annotation count of zero proves nothing. Replacing any page needs their confirmation.

`scripts/splice-notes-pdf.py` does this for an HTML source and a PDF export.

## Printing

An artifact meant for paper or a tablet transfers completely apart from its interactivity. Each control becomes the static result it would produce: a selector shows every option, a manipulable figure shows one worked state with its readout.

Three failures recur, and only looking at every rendered page finds them:

- An `overflow` container clips instead of scrolling, so nothing may depend on scrolling.
- Typeset mathematics cannot wrap. Scale display equations to their container and set anything long as display.
- CSS grid can overlap content across a page break. Tall containers use block layout in print.

New content moves every page break after it, so re-render and inspect every page after any change.

## Slide decks

A deck is built locally as the user's own work, never in a hosted slide tool. One outline with stable slide IDs feeds every output:

- `presentation.html`, one self-contained page where the arrow keys play each slide's builds, then advance;
- `deck.pdf`, printed from that page with every build shown, the copy to share;
- `video.mp4` when wanted, in the outline's order, narrated when watched without the presenter;
- presenter notes when asked, with the script and a checklist.

Use the design tokens in `apps/artifact-studio/src/styles.css` unless the user names another system. Before handover, step every slide forwards and back in a real browser and inspect every printed page. Outputs go in the project's `final/`.

## Video

A video that follows a deck uses the outline's slide IDs as its beat IDs.
