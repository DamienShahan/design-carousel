# TR-002 — Carousel selection and lock edge cases

- Status: backlog
- Priority: P0

## Context

Existing independent selection and filtering are promising. With two choices, CSS can place the sole alternative on the opposite side from the next arrow; an omitted piece can be locked and the generic empty message is unclear.

## Acceptance criteria

Preserve selections and lock states across all swipes/unlocks; retain weak selected pieces; show actionable category-specific no-alternative message; define whether only the belt or all categories may be omitted; ensure arrows/cards reflect actual direction and no-op safely.
