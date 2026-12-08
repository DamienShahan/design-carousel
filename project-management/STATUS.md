# Threadroom — Current status

## Goal

Initial demo of the outfit carousel using predefined menswear pieces only. No personal closet, personal garment entry, photo recognition, accounts or AI explanations in this milestone.

## Baseline review (2026-12-08)

The repository already implements a static five-row carousel with default complete outfit, independent selection, locking, filtering, three match levels, outfit preview and a field guide. Yellow alternatives are eligible; red alternatives are excluded unless currently selected. Source review shows the main brief walkthrough is supported by the basic formality rule, but broader colour matching, conflict clarity, edge cases and regression coverage need work. Browser validation is tracked in TR-006; successful deployment was confirmed by Damien.

## Task board

| ID | Task | Priority | Status |
|---|---|---|---|
| TR-001 | [Compatibility rules and garment catalogue](backlog/TR-001-compatibility-rules-and-garment-catalogue.md) | P0 | backlog |
| TR-002 | [Carousel selection and lock edge cases](backlog/TR-002-carousel-selection-and-lock-edge-cases.md) | P0 | backlog |
| TR-003 | [Explain match feedback at a glance](backlog/TR-003-explain-match-feedback-at-a-glance.md) | P0 | backlog |
| TR-004 | [Visual carousel polish and mobile interaction](backlog/TR-004-visual-carousel-polish-and-mobile-interaction.md) | P1 | backlog |
| TR-005 | [Expand and curate predefined pieces](backlog/TR-005-expand-and-curate-predefined-pieces.md) | P1 | backlog |
| TR-006 | [Demo acceptance tests and rehearsal](backlog/TR-006-demo-acceptance-tests-and-rehearsal.md) | P0 | backlog |
| TR-000 | [Initial prototype and deployment](done/TR-000-initial-prototype-and-deployment.md) | Baseline | done |

## Recommended order

TR-001 → TR-002 → TR-003, then TR-004 and TR-005, and complete TR-006 before demo sign-off. Tests may start alongside the earlier tasks.

## Working agreement

- One Markdown file per task; move between backlog/, doing/ and done/ as status changes. Keep this status index current, including links after moves.
- Branch from main; open a pull request for every change. Review the diff and run appropriate tests, then ask Damien to review and approve. Do not merge on his behalf.
- Dev is for PR review, QA follows main and production follows version tags. Do not promote the demo until acceptance is agreed.
- Defer all personal wardrobe features to a later milestone.
