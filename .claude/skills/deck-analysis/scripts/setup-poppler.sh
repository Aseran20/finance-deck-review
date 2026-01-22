#!/bin/bash
# Setup script to add poppler to PATH
# Usage: source .claude/skills/deck-analysis/scripts/setup-poppler.sh

POPPLER_PATH="/c/tools/poppler/poppler-25.12.0/Library/bin"

if [[ ":$PATH:" != *":$POPPLER_PATH:"* ]]; then
    export PATH="$POPPLER_PATH:$PATH"
    echo "[INFO] Poppler added to PATH"
else
    echo "[INFO] Poppler already in PATH"
fi

# Test that it works
if command -v pdftoppm &> /dev/null; then
    echo "[OK] pdftoppm is available (version: $(pdftoppm -v 2>&1 | grep version | cut -d' ' -f3))"
else
    echo "[ERROR] pdftoppm not found. Check poppler installation."
    exit 1
fi
