# portfolio

Built output for https://portfolio.agentic-engineering.work, served by GitHub Pages from `docs/`.
The source lives in a separate repository. Do not edit `docs/` by hand.

To update, build the source (`bun install --frozen-lockfile && bun run build`), then run this here:

```bash
node scripts/publish.mjs <path-to-source>/dist
```

Commit and push the result. The script strips location and camera metadata from every photo.
