# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

M&A deck review tool that generates Markdown reviews of presentation slides using an 11-dimension analysis framework. Works with any M&A document (Teaser, IM, Pitch, Rapport, Ad-hoc).

**Language:** French (documentation, framework, content)

## Usage

```bash
# Interactive analysis workflow (Skill auto-triggered or manual)
/deck-analysis

# Or just ask to analyze a deck - the Skill triggers automatically
"Analyse les slides du marché"
"Review le deck complet"
```

No build step, no dependencies. Pure Markdown workflow using Claude Code tools (Write/Edit/Read).

## Architecture

```
.claude/skills/deck-analysis/     # Skill (auto-triggered)
├── SKILL.md                      # Entry point + description
├── workflow.md                   # Step-by-step process (3 phases)
├── framework.md                  # 11-dimension methodology
└── templates/
    ├── brief-template.md         # Context/brief template
    └── review-template.md        # Review structure template

data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/
├── brief.md                      # Phase 1: Context & priorities
├── slides/                       # Input files
│   ├── {original-name}.pdf       # PDF source (if provided)
│   └── extracted/                # Auto-extracted PNG (if PDF)
│       ├── slide-01.png
│       └── ...
└── review.md                     # Phase 2: Analysis output
```

**Types:** sell-side, buy-side, prospection
**Iterations:** v1-quick, v2-deep, v3-quick (simple versioning)

## Workflow: 3 Phases

### 1. Brief (5-10 min)
Contextualize before analyzing:
- Who is the audience? (funds, consolidators, strategics)
- Knowledge level? (beginner, intermediate, expert)
- Document objective? (educate, prove, reassure, convince)
- Specific sensitivities to address?
- → Identifies priority dimensions for this context

### 2. Analysis (2-15 min/slide)
Apply framework adjusted to context:
- **Quick mode (90%):** Verdict + key actions + DD flags
- **Deep mode (10%):** Full dimensions + suggestions + redesign
- Write `review.md` directly (no JSON, no generation step)

### 3. Iteration (until validated)
Refine with feedback:
- User gives feedback in free text
- Edit `review.md` directly with Edit tool
- Loop until validated

## Review Statuses

| Status | Meaning |
|--------|---------|
| 🔴 `blocker` | Slide needs to be redone |
| 🟠 `needs-work` | 2-3 fixes needed |
| ✅ `ic-ready` | Can go to Investment Committee as-is |

## 11-Dimension Framework (Deep Mode)

**Slide level:**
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

**Sequence level:**
11. Fil rouge - Narrative coherence

**Important:** In Quick mode, focus only on priority dimensions from brief. Don't analyze all 11 systematically.

See `.claude/skills/deck-analysis/framework.md` for full methodology.

## File Structure

**Brief (brief.md):**
- Type, project, document, section
- Audience & knowledge level
- Objectives & sensitivities
- Priority dimensions

**Review (review.md):**
- Header: status, mode, date
- Verdict: 2-3 sentence summary + stats
- Top Actions: 5-8 critical actions
- Sequence: narrative flow analysis
- Slides: detailed analysis per slide

See `templates/` for reusable structures.

## Key Context

- **Audience:** M&A professionals (VP/Associate level)
- **Standard:** IC-ready, DD-defensible
- **Modes:** Quick (verdict + actions) or Deep (11 dimensions + suggestions)
- **Output:** Markdown (direct Write/Edit, no generation step)
- **Brief first:** Always contextualize before analyzing

## Legacy

HTML generation (template + scripts) moved to `archive/html/` for reference.
Current workflow is pure Markdown - simpler, faster, git-friendly.
