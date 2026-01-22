# Legacy HTML Generation

This folder contains the legacy HTML generation system used before migrating to pure Markdown workflow.

## What's here

**Scripts:**
- `generate.js` - Node.js script that injected JSON data into HTML template
- `template.html` - 700-line standalone HTML template with inline CSS/JS

**Legacy reviews:**
- `review-section-marche.html` - Old generated review example
- `section-marche.json` - JSON data structure used for generation
- `template-review.html` - Another template variant

## Why it was archived

The HTML generation system worked well but had overhead:
- Required a generation step (`node generate.js`) after every analysis change
- Made iterations slower (edit JSON → regenerate HTML)
- 700 lines of HTML/CSS/JS to maintain
- Git diffs on generated HTML were noisy

## Current workflow (Markdown)

The tool now uses pure Markdown:
- Write `review.md` directly during analysis
- Edit directly for iterations (no regeneration)
- Git-friendly, simple, fast
- Same content, simpler workflow

See `CLAUDE.md` and `.claude/skills/deck-analysis/` for current documentation.

## If you need HTML output

If you need to generate HTML from Markdown reviews for external sharing:

**Option 1: Use Pandoc**
```bash
pandoc review.md -o review.html --standalone --css=style.css
```

**Option 2: Use this legacy system**
1. Convert your `review.md` to the old JSON schema (manual mapping)
2. Run `node generate.js` with the JSON
3. Get standalone HTML with dark mode UI

For 99% of use cases, Markdown is sufficient.

## Archive date

2026-01-22 - Migrated to pure Markdown workflow
