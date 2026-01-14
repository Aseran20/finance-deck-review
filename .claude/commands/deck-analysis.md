# Deck Analysis

Analyse un deck M&A (PDF ou PNG) et genere une review structuree.

## Workflow

### 1. Detection des fichiers

Scanne la racine du projet (`finance-deck-review/`) pour trouver :
- Fichiers PDF (*.pdf)
- Fichiers PNG (*.png)

Ignore les dossiers (`analyses/`, `sources/`, `docs/`, etc.).

Liste les fichiers trouves et demande confirmation.

### 2. Questions de configuration

Pose ces questions a l'utilisateur (une par une) :

**Projet :**
> Nom du projet ? (ex: audrex, deal-xyz)

**Type de document :**
> Type de document ?
> 1. Teaser
> 2. IM
> 3. Pitch
> 4. Rapport
> 5. Ad-hoc

**Mode d'analyse :**
> Mode d'analyse ?
> 1. Quick (verdict + actions cles)
> 2. Deep (11 dimensions + suggestions design)

### 3. Creation du dossier

Cree le dossier d'analyse avec le format :
`analyses/{projet}-{type}-{scope}-{date}-{mode}-{hhmm}/`

Exemple : `analyses/audrex-IM-market-2026-01-14-quick-1430/`

Structure :
```
analyses/audrex-IM-market-2026-01-14-quick-1430/
├── slides/          # Copie des fichiers sources
├── meta.json        # Metadonnees
├── review.json      # Analyse (genere)
└── review.html      # Output (genere)
```

### 4. Analyse des slides

Pour chaque slide :

1. Lis le contenu visuel (PDF page ou PNG)
2. Identifie le titre et le message
3. Determine la question investisseur implicite
4. Evalue selon le mode :
   - **Quick** : verdict + 3 points cles
   - **Deep** : 11 dimensions completes

#### Framework 11 dimensions (mode Deep)

1. **Message cle** - Un message clair en 5 secondes ?
2. **Evidence** - Donnees, faits, benchmarks ?
3. **Defendabilite** - Tient en IC/DD ?
4. **Calibration** - Survente vs sous-vente ?
5. **Clarte visuelle** - Hierarchie, lisibilite ?
6. **So what investisseur** - Conclusion actionable ?
7. **Conception / Angle** - Bon choix de slide ?
8. **Benchmark** - Comparaisons pertinentes ?
9. **Temporalite / Momentum** - Tendance visible ?
10. **Lien avec la these** - Avance la conclusion ?
11. **Redesign propose** - Wireframe + modifications

### 5. Generation du JSON

Structure le review.json avec :
- meta (projet, type, scope, mode, dates)
- summary (status, verdict, counts, topActions)
- sequenceReview (si plusieurs slides)
- slides (analyse detaillee par slide)

### 6. Discussion (optionnel)

Demande a l'utilisateur :
> Tu veux qu'on discute avant de generer le HTML, ou je genere et tu reviewes ?

Si discussion : passe en revue les points cles, ajuste selon feedback.

### 7. Generation HTML

Execute :
```bash
node generate.js {nom-dossier}
```

Affiche le chemin du fichier HTML genere.

## Options

### --continue {dossier}

Reprend une analyse existante. Charge le meta.json et le review.json existants.

### --add {fichier}

Ajoute des slides a l'analyse en cours.

### --regenerate

Re-genere le HTML sans refaire l'analyse.

## Statuts

| Status | Signification |
|--------|---------------|
| `ic-ready` | Peut passer en comite tel quel |
| `needs-work` | 2-3 fixes et c'est bon |
| `blocker` | Refaire la slide |

## Schema JSON

Voir `analyses/.example/review.json` pour la structure complete.

## Notes

- Langue : Francais
- Standard : IC-ready (Investment Committee)
- Sources : Toujours citer et verifier
