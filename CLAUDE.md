# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

M&A deck review tool that generates standalone HTML reviews of presentation slides using an 11-dimension analysis framework. Works with any M&A document (Teaser, IM, Pitch, Rapport, Ad-hoc).

**Language:** French (documentation, framework, content)

## Commands

```bash
# Generate HTML review from analysis folder
node generate.js <analysis-folder>
node generate.js .example

# Interactive analysis workflow (Claude Code command)
/deck-analysis
```

No build step, no dependencies. Uses only Node.js built-ins (fs, path).

## Architecture

```
analyses/{project}-{type}-{scope}-{date}-{mode}-{hhmm}/
├── slides/          # Input files (PDF/PNG)
├── meta.json        # Project metadata
├── review.json      # Analysis data (input for generator)
└── review.html      # Generated output (standalone)
```

Exemple : `analyses/audrex-IM-market-2026-01-14-quick-1430/`

**Generator pattern:** `template.html` contains `__INJECT_DATA__` placeholder. `generate.js` reads `review.json` and injects it into template.

## Review Statuses

| Status | Meaning |
|--------|---------|
| `ic-ready` | Can go to Investment Committee as-is |
| `needs-work` | 2-3 fixes needed |
| `blocker` | Slide needs to be redone |

## 11-Dimension Framework (Deep Mode)

1. Message clé - One clear message in 5 seconds
2. Evidence - Data, facts, benchmarks
3. Défendabilité - Survives IC/DD scrutiny
4. Calibration - Oversell vs undersell
5. Clarté visuelle - Visual hierarchy
6. So what investisseur - Actionable insight
7. Conception / Angle - Right slide approach
8. Benchmark - Relevant comparisons
9. Temporalité / Momentum - Trend direction
10. Lien avec la thèse - Advances investment thesis
11. Redesign proposé - Wireframe + changes

See `framework-review-slides.md` for full methodology.

## JSON Schema

See `analyses/.example/review.json` for complete structure. Key fields:

- `meta`: project, type, scope, mode (quick/deep)
- `summary`: status, verdict, counts, topActions
- `sequenceReview`: gaps, redundancies, missingSlides
- `slides[]`: id, title, investorQuestion, status, verdict, strengths, actions, ddFlags, deepReview, suggestions, redesign

## Key Context

- **Audience:** M&A professionals (VP/Associate level)
- **Standard:** IC-ready, DD-defensible
- **Modes:** Quick (verdict + actions) or Deep (11 dimensions + suggestions)
- **Output:** Dark mode UI, standalone HTML (works offline)
