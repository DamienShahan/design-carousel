# TR-002 — Carousel selection and lock edge cases

- Status: done
- Priority: P0

## Context

Existing independent selection and filtering are promising. With two choices, CSS can place the sole alternative on the opposite side from the next arrow; an omitted piece can be locked and the generic empty message is unclear.

## Acceptance criteria

Preserve selections and lock states across all swipes/unlocks; retain weak selected pieces; show actionable category-specific no-alternative message; define whether only the belt or all categories may be omitted; ensure arrows/cards reflect actual direction and no-op safely.

## Implementation
Only the belt may be omitted, as specified in the design brief. An omitted belt cannot be locked. Locked selections are preserved, weak current pieces stay visible, and alternatives return when locks are removed. With exactly two choices only Next is enabled and the alternative is displayed on the right; Next wraps to the previous item. Rows with no garment alternatives explain how to proceed.

Pure state transitions are covered by `node tests/carousel-state.test.cjs`. Live visual and pointer interaction validation remains TR-006.
