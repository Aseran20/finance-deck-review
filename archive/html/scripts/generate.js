#!/usr/bin/env node

/**
 * Generateur de reviews HTML
 *
 * Usage (depuis la racine du projet):
 *   node .claude/skills/deck-analysis/scripts/generate.js <analysis-folder>
 *   node .claude/skills/deck-analysis/scripts/generate.js audrex-IM-section-marche-2026-01-13
 *
 * Lit:   analyses/<folder>/review.json
 * Ecrit: analyses/<folder>/review.html
 */

const fs = require('fs');
const path = require('path');

// Paths
// SCRIPT_DIR = ou est le script (pour trouver template.html)
// PROJECT_ROOT = d'ou on lance le script (pour trouver analyses/)
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = process.cwd();
const TEMPLATE_PATH = path.join(SCRIPT_DIR, 'template.html');
const ANALYSES_DIR = path.join(PROJECT_ROOT, 'analyses');

// Colors for console
const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    dim: '\x1b[2m'
};

function log(msg, color = 'reset') {
    console.log(`${colors[color]}${msg}${colors.reset}`);
}

function listAnalyses() {
    if (!fs.existsSync(ANALYSES_DIR)) {
        return [];
    }
    return fs.readdirSync(ANALYSES_DIR)
        .filter(f => {
            const fullPath = path.join(ANALYSES_DIR, f);
            return fs.statSync(fullPath).isDirectory() && !f.startsWith('.');
        });
}

function generate(analysisFolder) {
    // Validate input
    if (!analysisFolder) {
        log('Erreur: Nom du dossier d\'analyse requis', 'red');
        log('', 'reset');
        log('Usage: node generate.js <analysis-folder>', 'dim');
        log('', 'reset');

        const analyses = listAnalyses();
        if (analyses.length > 0) {
            log('Analyses disponibles:', 'yellow');
            analyses.forEach(a => log(`  - ${a}`, 'dim'));
        } else {
            log('Aucune analyse trouvee dans analyses/', 'yellow');
            log('Demandez a Claude d\'analyser un deck pour creer une nouvelle analyse.', 'dim');
        }
        process.exit(1);
    }

    // Paths for this analysis
    const analysisPath = path.join(ANALYSES_DIR, analysisFolder);
    const dataPath = path.join(analysisPath, 'review.json');
    const outputPath = path.join(analysisPath, 'review.html');

    // Check template exists
    if (!fs.existsSync(TEMPLATE_PATH)) {
        log(`Erreur: Template non trouve: ${TEMPLATE_PATH}`, 'red');
        process.exit(1);
    }

    // Check analysis folder exists
    if (!fs.existsSync(analysisPath)) {
        log(`Erreur: Dossier d'analyse non trouve: ${analysisPath}`, 'red');
        log('', 'reset');

        const analyses = listAnalyses();
        if (analyses.length > 0) {
            log('Analyses disponibles:', 'yellow');
            analyses.forEach(a => log(`  - ${a}`, 'dim'));
        }
        process.exit(1);
    }

    // Check review.json exists
    if (!fs.existsSync(dataPath)) {
        log(`Erreur: review.json non trouve dans ${analysisPath}`, 'red');
        log('', 'reset');
        log('Le dossier existe mais ne contient pas de review.json.', 'yellow');
        log('Demandez a Claude d\'analyser le deck pour generer le fichier.', 'dim');
        process.exit(1);
    }

    // Read template
    log(`Lecture du template...`, 'dim');
    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

    // Read data
    log(`Lecture des donnees: ${analysisFolder}/review.json`, 'dim');
    const dataContent = fs.readFileSync(dataPath, 'utf8');

    // Validate JSON
    let data;
    try {
        data = JSON.parse(dataContent);
    } catch (e) {
        log(`Erreur: JSON invalide dans ${dataPath}`, 'red');
        log(e.message, 'dim');
        process.exit(1);
    }

    // Validate required fields
    if (!data.meta || !data.summary || !data.slides) {
        log(`Erreur: Structure JSON invalide`, 'red');
        log('Le fichier doit contenir: meta, summary, slides', 'dim');
        process.exit(1);
    }

    // Inject data into template
    log(`Injection des donnees...`, 'dim');
    const output = template.replace('__INJECT_DATA__', dataContent);

    // Write output
    fs.writeFileSync(outputPath, output, 'utf8');

    // Update meta.json lastUpdated if it exists
    const metaPath = path.join(analysisPath, 'meta.json');
    if (fs.existsSync(metaPath)) {
        try {
            const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
            meta.lastUpdated = new Date().toISOString();
            fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2), 'utf8');
        } catch (e) {
            // Ignore meta update errors
        }
    }

    log('', 'reset');
    log(`✓ Genere: ${outputPath}`, 'green');
    log('', 'reset');

    // Summary
    const status = data.summary.status;
    const counts = data.summary.counts;
    const statusColors = {
        'blocker': 'red',
        'needs-work': 'yellow',
        'ic-ready': 'green'
    };

    log(`Status: ${status.toUpperCase()}`, statusColors[status] || 'reset');
    log(`${counts.blocker} blocker(s) | ${counts.needsWork} needs work | ${counts.icReady} IC ready`, 'dim');
    log('', 'reset');
    log(`Ouvre ${outputPath} dans ton navigateur.`, 'cyan');
}

// Run
const analysisFolder = process.argv[2];
generate(analysisFolder);
