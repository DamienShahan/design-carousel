# TR-001 — Compatibility rules and garment catalogue

- Status: done (pending PR approval and merge)
- Priority: P0

## Context

Define explicit, explainable pairwise colour and style rules; keep yellow eligible and exclude red alternatives when locked. Current pairScore is mainly formality with one black/brown exception.

## Acceptance criteria

Document rules and test symmetric scores; white Oxford + brown loafers + grey joggers is weak, swapping only trousers to stone chinos is good; add at least two outfit examples with colour clashes and sensible alternatives.

## Implemented
The shared catalogue and deterministic compatibility rules live in `website/catalogue.js`. Styles are sporty (0), smart casual (1), dressy (2). Sporty/dressy is weak, sporty/smart casual possible, smart casual/dressy good. The strongest rule wins. Omitted pieces are neutral.

Colour rules are intentionally conservative demo heuristics: black/tan belt and shoes are weak; black/brown accessories, navy/black and olive/green are possible. Other catalogue colours are compatible by default. These are subjective styling suggestions, not universal fashion rules.

Examples:
- Grey joggers + white Oxford + brown loafers: weak; stone chinos resolve it.
- Black dress belt + tan desert boots: weak; tan woven belt resolves it.
- Navy sweatshirt + black dress belt: possible; brown leather belt resolves it.
- Olive overshirt + green fleece: possible; white Oxford and navy sweatshirt are good.

Tests: `node tests/compatibility.test.cjs` checks all 400 ordered catalogue pairs, symmetry, valid metadata and examples. Browser integration remains part of TR-006.
