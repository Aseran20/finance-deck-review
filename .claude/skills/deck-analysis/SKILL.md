---
name: deck-analysis
description: Analyse des presentations M&A (Teaser, IM, Pitch, Rapport) avec le framework 11 dimensions. Utiliser quand on parle de slides, decks, presentations investisseurs, review de documents M&A, ou analyse de pitch books.
allowed-tools:
  - Bash(mkdir:*)
  - Bash(cp:*)
  - Bash(mv:*)
  - Read
  - Write
  - Edit
  - Glob
---

# Deck Analysis

Analyse un deck M&A et genere une review Markdown structuree selon le framework 11 dimensions.

## Workflow en 3 phases

### Phase 1 : Brief (NOUVEAU)

**Contextualiser avant d'analyser**

1. Creer `brief.md` a partir du template
2. Poser les questions cles :
   - Qui est l'audience ? (fonds, consolidateurs, industriels)
   - Quel est leur niveau de connaissance du secteur ?
   - Quel est l'objectif du document ? (eduquer, prouver, rassurer, convaincre)
   - Quelles sont les sensibilites particulieres a adresser ?
3. Identifier les dimensions prioritaires pour ce contexte
4. Valider le brief avec l'utilisateur avant de lancer l'analyse

**Pourquoi c'est important :**
- Une IM pour experts secteur ≠ un Teaser premier contact
- Un kick-off client (rassurer) ≠ un pitch IC (convaincre)
- Le contexte determine quelles dimensions sont critiques

**Template disponible :** `templates/brief-template.md`

### Phase 2 : Analyse

**Application du framework ajuste au contexte**

1. **Detecter et preparer les fichiers**
   - PDF fourni → copier + extraire pages en PNG (`slides/extracted/`)
   - PNG deja presents → copier directement
   - Garder le PDF comme source de verite + PNG pour navigation facile

2. Creer la structure de dossier dans `data/`

3. Analyser chaque slide selon le mode :
   - **Quick** : Verdict + actions cles + DD flags (2-5 min/slide)
   - **Deep** : Analyse complete des dimensions + suggestions + redesign (10-15 min/slide)

4. Evaluer la sequence (si plusieurs slides)

5. Ecrire directement `review.md` avec les conclusions

**Pas de script de generation - tout est ecrit directement en Markdown.**

### Phase 3 : Iteration

**Modifications directes du Markdown**

1. L'utilisateur donne du feedback en texte libre
2. Modifier `review.md` avec Edit tool
3. Pas de regeneration necessaire
4. Boucler jusqu'a validation

## Modes d'analyse

| Mode | Temps | Output |
|------|-------|--------|
| **Quick** | ~2-5 min/slide | Verdict + 3-5 actions cles + DD flags |
| **Deep** | ~10-15 min/slide | Analyse complete dimensions + suggestions + redesign |

**Quick suffit pour 90% des cas.** Deep seulement si besoin de suggestions design ou de redesign complet.

## Statuts

| Status | Signification |
|--------|---------------|
| 🔴 `blocker` | Refaire la slide |
| 🟠 `needs-work` | 2-3 fixes et c'est bon |
| ✅ `ic-ready` | Peut passer en comite tel quel |

## Structure des dossiers

**Nouvelle organisation :**

```
data/
├── sell-side/
│   └── {projet}/
│       └── {doc}/
│           └── {scope}/
│               └── v{N}-{mode}/
│                   ├── brief.md          # Phase 1 : contexte
│                   ├── slides/           # Fichiers sources
│                   └── review.md         # Phase 2 : analyse
├── buy-side/
│   └── [meme structure]
└── prospection/
    └── [meme structure]
```

**Exemple (avec PDF) :**
```
data/sell-side/audrex/im/marche/v1-quick/
├── brief.md
├── slides/
│   ├── audrex-im-marche.pdf         # PDF source (nom original garde)
│   └── extracted/                   # PNG auto-extraits
│       ├── slide-01.png
│       ├── slide-02.png
│       ├── slide-03.png
│       ├── slide-04.png
│       └── slide-05.png
└── review.md
```

**Exemple (avec PNG deja fournis) :**
```
data/sell-side/audrex/im/marche/v1-quick/
├── brief.md
├── slides/
│   ├── slide-01.png
│   ├── slide-02.png
│   └── slide-03.png
└── review.md
```

**Iterations :** v1-quick, v2-deep, v3-quick (pas de timestamps, juste versioning simple)

## Framework 11 dimensions

Pour la methodologie complete, voir [framework.md](framework.md)

**Dimensions d'analyse :**

**Niveau slide individuelle :**
1. Message cle - Une slide = un message en 5 secondes
2. Evidence - Data, faits, benchmarks qui prouvent
3. Defendabilite - Resiste a l'IC et la DD
4. Calibration - Oversell vs undersell
5. Clarte visuelle - Hierarchie, lisibilite, signal/bruit
6. So what investisseur - Pourquoi ca compte pour la these
7. Conception/Angle - La bonne slide a faire
8. Benchmark - Comparaisons pertinentes
9. Momentum - Tendances, acceleration/ralentissement
10. Lien avec la these - Avance vers "donc investissez"

**Niveau sequence :**
11. Fil rouge - Coherence narrative globale

**Important :** En mode Quick, focus sur les dimensions les plus critiques selon le brief. Pas besoin d'analyser les 11 systematiquement.

## Workflow detaille

Pour le processus complet etape par etape, voir [workflow.md](workflow.md)

## Templates disponibles

- `templates/brief-template.md` - Structure de brief reutilisable
- `templates/review-template.md` - Structure de review Markdown

## Notes

- **Pas de scripts de generation** - Tout est ecrit directement en Markdown avec Write/Edit
- **Pas de JSON** - Le Markdown est la source de verite
- **Versionning simple** - v1, v2, v3 (pas de timestamps complexes)
- **Brief obligatoire** - Ne jamais analyser sans avoir contextualise
