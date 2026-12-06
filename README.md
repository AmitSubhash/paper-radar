# Paper Radar: ICML and NeurIPS 2026

Site: https://amitsubhash.github.io/paper-radar/

These are ICML 2026 and NeurIPS 2026 papers relevant to diffuse optical tomography, fNIRS and fMRI, inverse problems, neural operators, brain encoding, representation alignment, JEPA and world models.

| Page | Contents |
|---|---|
| [Explorer](https://amitsubhash.github.io/paper-radar/explorer.html) | Search and filter 1,920 papers by venue, category, oral or spotlight status, usefulness score and keyword |
| [ICML 2026 picks](reports/icml-2026.md) | Top 20, topic sections, awards, and every paper that scored 3 or higher |
| [NeurIPS 2026 picks](reports/neurips-2026.md) | Top 20, topic sections, and every paper that scored 3 or higher |
| [Trends 2024 to 2026](reports/trends-2024-2026.md) | Acceptance rates, field-wide topic shares, and counts for each research area across six conference years |

## How it was built

1. Downloaded the official accepted-paper listings: `icml.cc/static/virtual/data/icml-2026-orals-posters.json` and `neurips.cc/static/virtual/data/neurips-2026-orals-posters.json`, plus their `-abstracts.json` files. The 2024 and 2025 listings for both venues were downloaded for the trends page.
2. Ran a keyword prefilter over titles and abstracts and kept every oral and spotlight.
3. An LLM judge assigned each remaining paper a category and a usefulness score from 0 to 5.
4. Read the finalists' abstracts and ranked the top lists by hand.
5. Looked up citation counts on Semantic Scholar on 2026-12-06.

The rankings come from abstracts only, not full papers.

## Layout

- `index.html`, `explorer.html`, `icml-2026.html`, `neurips-2026.html` and `trends.html` are the static pages. There is no build step.
- `data/papers.json` holds one record per paper, with abstract, category, score, links and a note for the hand-picked papers.
- `reports/*.md` are the markdown sources of the picks and trends pages.
- `assets/` holds the stylesheet and the explorer script.
