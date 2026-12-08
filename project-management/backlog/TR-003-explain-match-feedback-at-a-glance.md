# TR-003 — Explain match feedback at a glance

- Status: backlog
- Priority: P0

## Context

Current row badges aggregate against locks; overall verdict aggregates every pair, so a clash between unlocked pieces can be hard to locate.

## Acceptance criteria

Keep symbol and lock distinct; show both conflicting locked rows as weak; identify which pieces are causing weak or possible feedback in plain language; make overall verdict and row feedback consistent without requiring AI.
