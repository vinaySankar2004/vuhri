# Mathematical notation

How mathematics is written in anything the user reads. The medium decides the form.

Chat renders markdown in a proportional font. Unicode subscripts render small and collide with emphasis markers, and nothing aligns, so an inline derivation reads worse than its source. A web page has no such limit and typesets properly.

## In chat

**Every displayed equation, derivation, and matrix goes in a fenced code block** with no language tag. Markdown does not process inside a fence, the font is monospace, and columns align. It is the only way matrices render at all.

Inside the block:

- **No emphasis.** Asterisks appear literally.
- **Subscripts with an underscore**: `u_1`, `x_i`, `lambda_max`. Never `uᵢ`.
- **Superscripts with a caret**: `A^T`, `x^2`, `(X^T X)^{-1}`. Never `Aᵀ` or `x²`.
- **Sums written out**: `sum_{i=1..m}`, never a sigma with a unicode index.
- **Derivations aligned on the equals sign**, one step per line, each step's justification trailing it or in prose below.
- **Matrices as padded grids** in square brackets.
- Greek letters may stay as single characters when unambiguous. It is the sub and superscripts that break.

Outside a block, inline mathematics is for short names in backticks: `rank(A)`, `null(T)`, `S` perp. Anything with an index, an exponent, or more than one operator gets a fence. Never bold a variable to mark a vector. State the convention once in prose: lowercase for vectors, uppercase for matrices, Greek for scalars.

## In a web artifact

A page typesets, and the fence rules do not apply. Prefer MathJax over KaTeX in a published artifact: content policies often allow scripts from a short CDN list while blocking external stylesheets and fonts, which KaTeX needs. MathJax's SVG build is one self-contained script.

```
<script>window.MathJax = { tex:{...}, svg:{ fontCache:'global' } };</script>
<script id="MathJax-script" async
  src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js"></script>
```

Define macros in `tex.macros` instead of repeating long expressions, and give the pre-typeset state a monospace style so a blocked script degrades to readable source. MathJax skips `pre` and `code`, so a tabular block still renders as plain text. A page also read on paper follows the printing section of `artifacts.md`.

When the geometry is the content, draw it; `artifacts.md` says when that earns more than a quick inline visual.

## Example

```
Least squares, from the orthogonality of the residual.

  y - X w   orthogonal to   col(X)
  X^T (y - X w)  =  0
  X^T X w        =  X^T y

When rank(X) = d, X^T X is invertible and

  w  =  (X^T X)^{-1} X^T y
```
