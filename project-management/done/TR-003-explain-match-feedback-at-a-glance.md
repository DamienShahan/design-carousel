# TR-003 — Explain match feedback at a glance

- Status: done
- Priority: P0

## Context

Current row badges aggregate against locks; overall verdict aggregates every pair, so a clash between unlocked pieces can be hard to locate.

## Acceptance criteria

Keep symbol and lock distinct; show both conflicting locked rows as weak; identify which pieces are causing weak or possible feedback in plain language; make overall verdict and row feedback consistent without requiring AI.

## Implementation
All selected garments have a badge based on their worst pairwise match. Every non-good pair appears on both affected rows with the other garment and a deterministic reason. The overall verdict uses the same pair results and highlights the strongest conflict. Lock filtering is unchanged; omitted belts have no badge. Tests cover unlocked and locked conflicts, resolution, possible matches and omitted belts.
