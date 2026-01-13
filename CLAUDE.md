# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

M&A deck review tool that generates standalone HTML reviews of presentation slides using an 11-dimension analysis framework. Agnostic to any specific deal - works with any M&A document (Teaser, IM, Pitch, Rapport, etc.).

**Language:** French (all documentation, framework, and content are in French)

## Commands

```bash
# Generate HTML review from analysis folder
node generate.js <analysis-folder>

# Example
node generate.js audrex-IM-section-marche-2026-01-13
# Output: analyses/audrex-IM-section-marche-2026-01-13/review.html

# Interactive analysis workflow
/deck-analysis
```

No build step, no dependencies. Uses only Node.js built-ins (fs, path).

## Architecture

**Folder Structure:**
```
analyses/
└── {project}-{type}-{scope}-{date}/
    ├── slides/          # Input files (PDF/PNG)
    ├── meta.json        # Project metadata
    ├── review.json      # Analysis data
    └── review.html      # Generated output
```

**Generator Pattern:**
- `template.html` - HTML template with `__INJECT_DATA__` placeholder (dark mode UI)
- `analyses/{folder}/review.json` - Structured analysis data
- `generate.js` - Injects JSON into template, outputs HTML
- Output is fully standalone (no external assets, works offline)

## Review Statuses

| Status | Meaning |
|--------|---------|
| `ic-ready` | Can go to Investment Committee as-is |
| `needs-work` | 2-3 fixes needed |
| `blocker` | Slide needs to be redone |

## 11-Dimension Framework

See `framework-review-slides.md` for full methodology:

1. Message cle - One clear message in 5 seconds
2. Evidence - Data, facts, benchmarks
3. Defendabilite - Survives IC/DD scrutiny
4. Calibration - Oversell vs undersell
5. Clarte visuelle - Visual hierarchy
6. So what investisseur - Actionable insight
7. Conception / Angle - Right slide approach
8. Benchmark - Relevant comparisons
9. Temporalite / Momentum - Trend direction
10. Lien avec la these - Advances investment thesis
11. Redesign propose - Wireframe + changes

## JSON Structure

See `analyses/.example/review.json` for complete schema:

```json
{
  "meta": { "project": "...", "type": "IM", "scope": "section", "mode": "deep" },
  "summary": {
    "status": "needs-work",
    "verdict": "...",
    "counts": { "blocker": 1, "needsWork": 2, "icReady": 1 },
    "topActions": [{ "slide": 1, "priority": "high", "fix": "..." }]
  },
  "sequenceReview": { "status": "warning", "gaps": [], "redundancies": [], "missingSlides": [] },
  "slides": [{
    "id": 1, "title": "...", "status": "needs-work",
    "investorQuestion": "...",
    "verdict": "...",
    "strengths": ["..."],
    "actions": [{ "priority": "high", "fix": "..." }],
    "ddFlags": ["..."],
    "deepReview": { "dimensions": { ... } },
    "suggestions": { "charts": [], "design": [], "outOfTheBox": [] },
    "redesign": { "wireframe": "...", "changes": [] }
  }]
}
```

## Key Context

- **Audience:** M&A professionals (VP/Associate level)
- **Standard:** IC-ready, DD-defensible
- **Modes:** Quick (verdict + actions) or Deep (11 dimensions + suggestions)

## Workflow

1. Drop PDF/PNG slides in project folder
2. Run `/deck-analysis` for interactive analysis
3. Review generated HTML in browser
4. Discuss and refine if needed
5. Re-generate with `node generate.js <folder>`
