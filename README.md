# Threadroom

**Build a better outfit, one piece at a time.**

Threadroom is an interactive menswear outfit studio. Browse shirts, midlayers, trousers, belts and shoes in independent carousels, lock the pieces you want to keep, and discover combinations that work together.

## Try it

[Open the development studio](https://threadroom-dev.better-parse.com/)

- Swipe, click a card, or use the arrow keys to browse a category.
- Lock garments to filter the remaining choices without changing your current outfit.
- See good, possible and weak matches based on deterministic colour and style rules.
- Skip the optional belt if you prefer.

## Run locally

No build step or backend is required. From the repository root:

```sh
python -m http.server 8000 --directory website
```

Open http://localhost:8000 in your browser.

Run the model regression tests with Node.js:

```sh
node tests/compatibility.test.cjs
node tests/carousel-state.test.cjs
node tests/match-feedback.test.cjs
```

## Project structure

- `website/` — static website, garment assets, styles and JavaScript
- `tests/` — regression tests for compatibility and carousel behaviour
- `project-management/` — task board, backlog and completed work
- `DESIGN_BRIEF.md` — product vision and interaction requirements

## Roadmap

The initial demo focuses on a curated, predefined wardrobe and reliable outfit matching. Personal garment entry, photo recognition and My Closet are planned for a later milestone.

Follow the [design brief](DESIGN_BRIEF.md) and [current status](project-management/STATUS.md) for the latest priorities.

## Development workflow

Changes are submitted through pull requests, reviewed and tested before merging. GitHub Actions deploys only the `website/` directory to the configured dev, QA and production environments.
