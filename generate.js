#!/usr/bin/env node

/**
 * Générateur de reviews HTML
 *
 * Usage:
 *   node generate.js <section-name>
 *   node generate.js section-marche
 *   node generate.js section-entreprise
 *
 * Lit:   data/<section-name>.json
 * Écrit: output/review-<section-name>.html
 */

const fs = require('fs');
const path = require('path');

// Paths
const ROOT = __dirname;
const TEMPLATE_PATH = path.join(ROOT, 'template.html');
const DATA_DIR = path.join(ROOT, 'data');
const OUTPUT_DIR = path.join(ROOT, 'output');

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

function generate(sectionName) {
    // Validate input
    if (!sectionName) {
        log('Erreur: Nom de section requis', 'red');
        log('Usage: node generate.js <section-name>', 'dim');
        log('Exemple: node generate.js section-marche', 'dim');
        process.exit(1);
    }

    // Paths for this section
    const dataPath = path.join(DATA_DIR, `${sectionName}.json`);
    const outputPath = path.join(OUTPUT_DIR, `review-${sectionName}.html`);

    // Check template exists
    if (!fs.existsSync(TEMPLATE_PATH)) {
        log(`Erreur: Template non trouvé: ${TEMPLATE_PATH}`, 'red');
        process.exit(1);
    }

    // Check data file exists
    if (!fs.existsSync(dataPath)) {
        log(`Erreur: Fichier data non trouvé: ${dataPath}`, 'red');
        log('', 'reset');
        log('Fichiers disponibles dans data/:', 'yellow');

        if (fs.existsSync(DATA_DIR)) {
            const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));
            if (files.length === 0) {
                log('  (aucun fichier .json)', 'dim');
            } else {
                files.forEach(f => log(`  - ${f.replace('.json', '')}`, 'dim'));
            }
        } else {
            log('  (dossier data/ non trouvé)', 'dim');
        }
        process.exit(1);
    }

    // Ensure output directory exists
    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    // Read template
    log(`Lecture du template...`, 'dim');
    const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

    // Read data
    log(`Lecture des données: ${sectionName}.json`, 'dim');
    const dataContent = fs.readFileSync(dataPath, 'utf8');

    // Validate JSON
    try {
        JSON.parse(dataContent);
    } catch (e) {
        log(`Erreur: JSON invalide dans ${dataPath}`, 'red');
        log(e.message, 'dim');
        process.exit(1);
    }

    // Inject data into template
    log(`Injection des données...`, 'dim');
    const output = template.replace('__INJECT_DATA__', dataContent);

    // Write output
    fs.writeFileSync(outputPath, output, 'utf8');

    log('', 'reset');
    log(`✓ Généré: ${outputPath}`, 'green');
    log('', 'reset');
    log(`Ouvre ce fichier dans ton navigateur pour voir la review.`, 'cyan');
}

// Run
const sectionName = process.argv[2];
generate(sectionName);
