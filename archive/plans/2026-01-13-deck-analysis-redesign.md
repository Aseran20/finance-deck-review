# Design : Outil de Review de Decks M&A

**Date :** 13 janvier 2026
**Statut :** Validé

---

## Contexte

L'outil actuel est couplé à Audrex. On veut le rendre agnostique pour reviewer n'importe quel deck M&A (Teaser, IM, Pitch, etc.) sur n'importe quel projet.

---

## Workflow Général

```
┌─────────────────────────────────────────────────────────────────┐
│  UTILISATEUR                   CLAUDE                           │
├─────────────────────────────────────────────────────────────────┤
│  1. Drop slides (PDF/PNG)                                       │
│          ↓                                                      │
│  2. /deck-analysis                                              │
│          ↓                                                      │
│  3. Questions rapides ←───────  "Projet? Type? Quick/Deep?"     │
│          ↓                                                      │
│  4. Création dossier            analyses/{projet}-{type}-...    │
│          ↓                                                      │
│  5. Analyse slides ←──────────  (mode quick ou deep)            │
│          ↓                                                      │
│  6. Discussion (optionnel) ←──  "Slide 3, je trouve que..."     │
│          ↓                                                      │
│  7. Génération JSON + HTML                                      │
│          ↓                                                      │
│  8. Review HTML ←─────────────  Ouvrir dans navigateur          │
│          ↓                                                      │
│  9. Raffinement (optionnel) ──→ "Slide 3 trop sévère"           │
│          ↓                                                      │
│  10. Re-génération si besoin                                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Structure des Dossiers

```
analyses/
└── audrex-IM-section-marche-2026-01-13/
    ├── slides/                    # Inputs (PDF ou PNG)
    │   ├── deck.pdf
    │   └── slide-bonus.png
    ├── review.json                # Données structurées (généré)
    ├── review.html                # Output final (généré)
    └── meta.json                  # Métadonnées projet
```

**Naming convention :** `{projet}-{type}-{scope}-{date}`

- **Type :** Teaser, IM, Pitch, Rapport, Ad-hoc
- **Scope :** full, section-{nom}, slides

---

## Formats d'Input

| Format | Support |
|--------|---------|
| PDF | Oui - lecture directe |
| PNG | Oui - optimal pour analyse visuelle |
| PPTX | Non recommandé - export PDF préféré |

---

## Modes d'Analyse

### Quick
- Verdict global (IC-ready / Needs work / Blocker)
- 3-5 points clés
- Actions prioritaires

### Deep
- 11 dimensions complètes
- Strengths (ce qui marche)
- Actions détaillées
- DD Flags (red flags due diligence)
- Suggestions (charts, design, out-of-the-box)
- Redesign (wireframe ASCII + changements)

---

## Structure JSON (review.json)

```json
{
  "meta": {
    "project": "audrex",
    "type": "IM",
    "scope": "section",
    "scopeDetail": "marche",
    "mode": "deep",
    "created": "2026-01-13T14:30:00",
    "lastUpdated": "2026-01-13T16:45:00"
  },

  "summary": {
    "status": "needs-work",
    "verdict": "Section solide sur les données mais manque de narrative",
    "counts": {
      "blocker": 1,
      "needsWork": 3,
      "icReady": 1
    },
    "topActions": [
      { "slide": 3, "priority": "high", "fix": "Sourcer le 15.2 Mds€" },
      { "slide": 1, "priority": "high", "fix": "Ajouter croissance YoY en header" }
    ]
  },

  "sequenceReview": {
    "narrativeFlow": "warning",
    "gaps": ["Pas de transition entre macro et micro"],
    "redundancies": ["Slides 2 et 4 répètent le même message"],
    "missingSlides": ["Slide 'So what' de conclusion manquante"]
  },

  "slides": [
    {
      "id": 1,
      "source": "slide-19.png",
      "title": "Aperçu du marché français",
      "status": "needs-work",

      "investorQuestion": "Le marché est-il attractif et en croissance ?",
      "verdict": "Données solides mais conclusion pas explicite",

      "strengths": [
        "Bon choix de métrique (TCAM vs croissance brute)",
        "Visualisation claire du split régional"
      ],

      "actions": [
        { "priority": "high", "fix": "Ajouter la croissance YoY en header" },
        { "priority": "medium", "fix": "Sourcer le 15.2 Mds€" }
      ],

      "ddFlags": [
        "Chiffre 15.2 Mds€ non sourcé - sera challengé en DD"
      ],

      "quickReview": {
        "summary": "Données pertinentes mais message noyé",
        "keyPoints": [
          "Message principal pas clair en 5 secondes",
          "Bonnes données mais pas de 'so what'",
          "Sources manquantes sur chiffres clés"
        ]
      },

      "deepReview": {
        "dimensions": {
          "message": {
            "name": "Message clé",
            "verdict": "warning",
            "content": "Pas de message clair en 5 secondes..."
          },
          "evidence": {
            "name": "Evidence",
            "verdict": "good",
            "content": "Données solides avec TCAM..."
          },
          "defendability": {
            "name": "Défendabilité",
            "verdict": "warning",
            "content": "Le 15.2 Mds€ non sourcé..."
          },
          "calibration": {
            "name": "Calibration",
            "verdict": "good",
            "content": "Ton approprié..."
          },
          "clarity": {
            "name": "Clarté visuelle",
            "verdict": "warning",
            "content": "Trop dense..."
          },
          "soWhat": {
            "name": "So what investisseur",
            "verdict": "critical",
            "content": "Pas de conclusion actionable..."
          },
          "conception": {
            "name": "Conception / Angle",
            "verdict": "good",
            "content": "Bon choix de slide..."
          },
          "benchmark": {
            "name": "Benchmark",
            "verdict": "warning",
            "content": "Comparaison vs GDP manquante..."
          },
          "momentum": {
            "name": "Temporalité / Momentum",
            "verdict": "good",
            "content": "Tendance claire..."
          },
          "thesis": {
            "name": "Lien avec la thèse",
            "verdict": "warning",
            "content": "Lien implicite seulement..."
          },
          "redesign": {
            "name": "Redesign proposé",
            "verdict": "needed",
            "content": "Voir wireframe..."
          }
        }
      },

      "suggestions": {
        "charts": [
          {
            "type": "waterfall",
            "data": "évolution CA marché",
            "why": "Montre la construction du chiffre et les drivers"
          }
        ],
        "design": [
          {
            "idea": "Split en 2 slides",
            "detail": "Slide 1: Vue macro France. Slide 2: Zoom région AURA"
          }
        ],
        "outOfTheBox": [
          {
            "idea": "Benchmark vs marchés adjacents",
            "detail": "Comparer croissance EC vs avocats vs notaires"
          }
        ]
      },

      "redesign": {
        "wireframe": "┌─────────────────────────────┐\n│ [TITRE] Marché EC: +X% TCAM │\n├─────────────────────────────┤\n│  ┌─────┐    ┌──────────┐   │\n│  │Chart│    │ 3 KPIs   │   │\n│  │Trend│    │ sourcés  │   │\n│  └─────┘    └──────────┘   │\n├─────────────────────────────┤\n│ SO WHAT: [Conclusion]       │\n└─────────────────────────────┘",
        "changes": [
          { "zone": "Header", "avant": "Titre descriptif", "apres": "Message + chiffre clé" },
          { "zone": "Footer", "avant": "Vide", "apres": "So what explicite" }
        ]
      }
    }
  ]
}
```

---

## Statuts (remplace les scores numériques)

| Statut | Signification | Couleur |
|--------|---------------|---------|
| `ic-ready` | Peut passer en comité tel quel | 🟢 Vert |
| `needs-work` | 2-3 fixes et c'est bon | 🟠 Orange |
| `blocker` | Refaire la slide | 🔴 Rouge |

---

## Template HTML

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER                                                         │
│  [Projet] [Type] [Scope] [Date]              Status: NEEDS WORK │
├─────────────────────────────────────────────────────────────────┤
│  SUMMARY BAR                                                    │
│  "Section solide mais manque de punch sur la conclusion"        │
│  [1 Blocker] [3 Needs work] [1 IC-ready]                        │
├─────────────────────────────────────────────────────────────────┤
│  TOP ACTIONS (les 5 fixes prioritaires across all slides)       │
│  🔴 Slide 3 - Sourcer le chiffre 15.2 Mds€                      │
│  🔴 Slide 1 - Ajouter la croissance YoY                         │
│  🟠 Slide 4 - Clarifier le message principal                    │
├─────────────────────────────────────────────────────────────────┤
│  SEQUENCE REVIEW (si section/full deck)                         │
│  Fil rouge: ⚠️  |  Gaps: 1  |  Redondances: 1                   │
│  "Il manque une slide de conclusion 'So what'"                  │
├─────────────────────────────────────────────────────────────────┤
│  SLIDES (collapsibles)                                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Slide 1 - Aperçu marché                      [NEEDS WORK]  ││
│  │ Question: "Le marché est-il attractif?"                    ││
│  │ Verdict: Données solides, conclusion pas explicite         ││
│  │ [Expand: Strengths | Actions | DD Flags | Dimensions | ...]││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Principes :**
- Actions globales visibles en premier (ce qu'un VP lit en premier)
- Chaque slide collapsible (overview visible, détails on-demand)
- Mode quick = pas de sections Dimensions/Redesign
- Standalone (pas de CDN, fonctionne offline)
- Dark mode

---

## Commande `/deck-analysis`

### Usage interactif

```
/deck-analysis
```

Questions posées :
1. Nom du projet ?
2. Type de document ? (Teaser/IM/Pitch/Rapport/Ad-hoc)
3. Mode d'analyse ? (Quick/Deep)

### Options

| Option | Description |
|--------|-------------|
| `/deck-analysis` | Mode interactif |
| `/deck-analysis --continue <dossier>` | Reprendre une analyse existante |
| `/deck-analysis --add <fichier>` | Ajouter des slides à l'analyse en cours |
| `/deck-analysis --regenerate` | Re-générer HTML après édits JSON |

---

## Ce qui change vs aujourd'hui

| Aspect | Avant | Après |
|--------|-------|-------|
| Scope | Hardcodé Audrex | Agnostique multi-projet |
| Organisation | `data/` + `output/` | `analyses/{projet}-{type}-{scope}-{date}/` |
| Scores | Numérique (1-10) | Statuts (IC-ready/Needs work/Blocker) |
| Structure JSON | Dimensions first | Actions first |
| Feedback | Ce qui ne va pas | Strengths + Actions + DD Flags |
| Commande | `node generate.js` | `/deck-analysis` interactif |

---

## Ce qui reste

- Framework 11 dimensions (cœur méthodologique)
- Output HTML standalone dark mode
- Itération possible sur une analyse
- Redesign avec wireframes ASCII

---

## Implémentation (next steps)

1. Créer la structure de dossiers `analyses/`
2. Implémenter la commande `/deck-analysis` (Claude Code skill)
3. Adapter le JSON schema
4. Refactorer `template.html`
5. Mettre à jour `generate.js` pour la nouvelle structure
6. Tester sur un deck réel
