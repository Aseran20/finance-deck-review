# Workflow d'analyse - Deck Analysis

Ce document decrit le processus complet d'analyse d'un deck M&A, de la preparation du brief a la livraison de la review finale.

---

## Vue d'ensemble : 3 phases

```
1. BRIEF          2. ANALYSE         3. ITERATION
(5-10 min)        (2-15 min/slide)   (jusqu'a validation)

Contextualiser    Appliquer          Raffiner
↓                 le framework       ↓
Questions cles    ↓                  Feedback
↓                 Ecrire review.md   ↓
brief.md          directement        Edit review.md
```

---

## Phase 1 : Brief - Contextualiser avant d'analyser

**Objectif :** Comprendre le contexte pour ajuster l'analyse au bon niveau d'exigence et aux bonnes dimensions.

### Etape 1.1 : Detection de la demande

L'utilisateur peut demander en texte libre :
- **Slide unique** : "analyse la slide 1", "review slide 5"
- **Range de slides** : "slides 3-8", "les slides 2 a 6"
- **Full deck** : "analyse tout le deck", "review complet"
- **Section specifique** : "analyse la partie marche", "review de l'exec summary"

### Etape 1.2 : Verification brief existant

**Avant de creer un nouveau brief, verifier s'il en existe deja un.**

Si une iteration precedente existe (ex: v1-quick existe et on veut faire v2-deep) :

> Je vois un brief existant dans v1-quick. Des changements depuis la derniere fois ?
> - Audience differente ?
> - Objectifs modifies ?
> - Nouvelles sensibilites ?

**Cas 1 : Pas de changements**
- Copier le brief de v{N-1} vers v{N}
- Passer directement a l'etape 2.1 (Detection fichiers)

**Cas 2 : Changements mineurs**
- Copier le brief de v{N-1} vers v{N}
- Ajuster les sections modifiees
- Valider avec l'utilisateur

**Cas 3 : Changements majeurs ou pas de brief existant**
- Creer un nouveau brief complet (etape 1.3)

**Exception :** Si l'utilisateur dit explicitement "skip le brief" ou "analyse directe", noter dans le review.md que l'analyse a ete faite sans brief contextuel.

### Etape 1.3 : Creation du brief

1. **Creer le dossier d'iteration**

Structure :
```
data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/
├── brief.md
├── slides/
│   ├── {nom-original}.pdf           # PDF source (garde nom original)
│   └── extracted/                   # PNG extraits automatiquement
│       ├── slide-01.png
│       ├── slide-02.png
│       └── ...
└── review.md (a creer apres l'analyse)
```

Exemple :
```
data/sell-side/audrex/im/marche/v1-quick/
├── brief.md
├── slides/
│   ├── audrex-im-section-marche.pdf
│   └── extracted/
│       ├── slide-01.png
│       ├── slide-02.png
│       ├── slide-03.png
│       ├── slide-04.png
│       └── slide-05.png
└── review.md
```

2. **Copier le template de brief**

Partir de `templates/brief-template.md` et le remplir avec l'utilisateur.

3. **Poser les questions contextuelles**

**Identification :**
- Type de mandat : sell-side / buy-side / prospection
- Nom du projet : [nom entreprise/mandat]
- Type de document : IM / Teaser / Pitch / Kick-off / Rapport / Ad-hoc
- Section analysee : Full deck / Marche / Financials / Management / etc.

**Contexte critique :**

**Audience :**
> Qui va lire ce document ?
- [Fonds LBO, Consolidateurs secteur, Industriels strategiques, Family offices, etc.]
- [Niveau : VP M&A, Partners, Directeurs strategie, etc.]

**Niveau de connaissance :**
> Quel est leur niveau de connaissance du secteur ?
- [ ] Debutant (doit tout expliquer)
- [ ] Intermediaire (connait les bases)
- [ ] Expert (connait le secteur en profondeur)

**Objectif du document :**
> Qu'est-ce qu'on cherche a accomplir ?
- [ ] Eduquer sur le marche/secteur
- [ ] Prouver un positionnement differenciant
- [ ] Rassurer sur les risques
- [ ] Montrer la solidite des fondamentaux
- [ ] Convaincre de la valorisation
- [ ] Autre : [Preciser]

**Sensibilites particulieres :**
> Qu'est-ce qui doit etre absolument adresse ?
- [Ex: Concentration geographique = risque a anticiper]
- [Ex: Multiples secteur eleves = justifier la valorisation]
- [Ex: Equipe jeune = prouver la solidite manageriale]

> Qu'est-ce qu'on peut eviter de sur-expliquer ?
- [Ex: Bases du marche si audience expert]
- [Ex: Concepts standards M&A]

4. **Identifier les dimensions prioritaires**

Selon le contexte, certaines dimensions sont plus critiques que d'autres :

**Toujours critiques :**
- Evidence (tout doit etre prouve)
- Defendabilite (resistance IC/DD)

**Selon contexte :**
- **IM experts secteur** → So what investisseur, Lien avec these, Benchmark
- **Teaser premier contact** → Message cle, Clarte visuelle, Calibration
- **Kick-off client** → Message cle, Evidence, Reassurance (pas d'oversell)
- **Pitch IC** → Defendabilite, Benchmark, Momentum, Lien avec these

5. **Valider le brief**

Presenter le brief rempli a l'utilisateur et demander confirmation avant de lancer l'analyse.

> Brief pret. Dimensions prioritaires identifiees : [Liste]. Mode : [Quick/Deep]. On lance l'analyse ?

---

## Phase 2 : Analyse - Application du framework

**Objectif :** Analyser les slides selon le framework, ajuste au contexte du brief.

### Etape 2.1 : Detection et preparation des fichiers

#### A. Detection des sources

**L'utilisateur peut fournir le deck de 3 manieres :**

1. **PDF quelque part dans le projet**
   - "Analyse le PDF dans `temp/audrex-im.pdf`"
   - "J'ai mis audrex-deck.pdf a la racine"

2. **PDF deja au bon endroit**
   - "J'ai mis le PDF dans `data/sell-side/audrex/im/`, analyse-le"

3. **Slides PNG/JPG deja presentes**
   - "Analyse les PNG dans le dossier"

**Scanner :**
- Fichiers PDF (*.pdf)
- Fichiers PNG/JPG (*.png, *.jpg)
- Ignorer les dossiers (data/, archive/, .claude/, docs/)

#### B. Copie et organisation des fichiers

**Si PDF detecte :**

1. **Copier le PDF dans slides/**
   ```bash
   mkdir -p data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/
   cp {source}.pdf data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/
   ```

   Garder le nom original du PDF (tracabilite).

2. **Extraire les pages en PNG**
   ```bash
   mkdir -p data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/extracted/

   # Utiliser le script Python (fonctionne sur tous les OS)
   python .claude/skills/deck-analysis/scripts/extract-pdf-slides.py \
     "data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/{pdf-name}.pdf" \
     "data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/extracted/"
   ```

   **Prerequis :** pdf2image doit etre installe
   ```bash
   pip install pdf2image pillow
   ```

   **Note Windows :** pdf2image necessite poppler. Si l'extraction echoue :
   - Installer via Chocolatey : `choco install poppler`
   - Ou telecharger depuis https://github.com/oschwaldp/poppler-windows/releases/

   Resultat :
   ```
   slides/
   ├── audrex-im-marche.pdf           # Source
   └── extracted/
       ├── slide-01.png
       ├── slide-02.png
       └── ...
   ```

3. **Compter les slides extraites**
   ```bash
   ls slides/extracted/*.png | wc -l
   ```

**Si PNG/JPG detectes (pas de PDF) :**

1. **Copier directement dans slides/**
   ```bash
   mkdir -p data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/
   cp {sources}/*.png data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/slides/
   ```

2. **Pas besoin d'extraction**

#### C. Confirmation avec l'utilisateur

Presenter les fichiers detectes :

**Si PDF extrait :**
> J'ai trouve `audrex-im-marche.pdf` ([N] pages).
> Je l'ai copie dans `slides/` et extrait [N] slides en PNG dans `slides/extracted/`.
> C'est bien le bon fichier ?

**Si PNG detectes :**
> J'ai trouve [N] slides PNG : [liste]. C'est bien ca ?

**Si rien trouve :**
> Je n'ai pas trouve de PDF ou PNG. Ou se trouve le deck a analyser ?

### Etape 2.2 : Analyse des slides

Pour chaque slide :

1. **Lire le contenu visuel**
   - **Priorite** : Lire les PNG extraits (`slides/extracted/slide-01.png`, etc.)
   - **Fallback** : Si extraction a echoue, lire directement le PDF page par page
   - Utiliser Read tool (supporte PDF et images)

2. **Identifier** le titre, le message principal, les data points

3. **Determiner** la question implicite de l'audience
   - **Adapter selon le type de document** (voir framework.md "Adaptation selon l'audience") :
     - Sell-side IM → "Question investisseur"
     - Sell-side Kick-off → "Question client"
     - Buy-side → "Question management"
     - Prospection → "Question prospect"

4. **Evaluer** selon le mode et les dimensions prioritaires

#### Mode Quick (90% des cas)

Pour chaque slide, produire :

**Obligatoire :**
- `status` : 🔴 blocker / 🟠 needs-work / ✅ [ready]
  - **Adapter le statut "ready" selon le type** (voir framework.md) :
    - Sell-side IM → "IC Ready"
    - Sell-side Kick-off → "Meeting Ready"
    - Buy-side → "Decision Ready"
    - Prospection → "Pitch Ready"
- `verdict` : Synthese en 1-2 phrases
- `strengths` : 2-3 points forts
- `actions` : 3-5 actions prioritaires (high/medium/low)
- `ddFlags` : Elements qui seront challenges en DD (ou selon contexte)

**Focus dimensions selon brief :**
- Analyser en priorite les dimensions identifiees dans le brief
- Ne pas perdre de temps sur les dimensions secondaires
- Rester pragmatique et actionnable

#### Mode Deep (10% des cas)

Tout ce qui est dans Quick, plus :

**Analyse detaillee :**
- Evaluation de chaque dimension pertinente (pas forcement les 11)
- Verdict par dimension : ✅ Good / ⚠️ Warning / 🔴 Critical
- Justification pour chaque dimension

**Suggestions :**
- Charts alternatifs
- Design improvements
- Out-of-the-box ideas

**Redesign (si necessaire) :**
- Wireframe ASCII
- Tableau avant/apres des modifications

### Etape 2.3 : Analyse de sequence

**Uniquement si le scope inclut 2+ slides consecutives.**

Evaluer :
- **Flow narratif** : Progression logique des slides
- **Gaps** : Transitions manquantes
- **Redondances** : Repetitions inutiles
- **Missing slides** : Slides manquantes pour completer l'histoire

Le contexte du brief influence cette evaluation :
- IM experts : fil rouge vers la these doit etre explicite
- Kick-off : progression pedagogique doit etre claire
- Teaser : punch immediat sur les points cles

### Etape 2.4 : Ecriture du review.md

**Ecrire directement le Markdown**, pas de JSON intermediaire.

Structure :
1. **Header** : Status global, mode, date
2. **Verdict** : Synthese en 2-3 phrases + stats
3. **Top Actions** : 5-8 actions les plus critiques
4. **Sequence** : Analyse du fil rouge (si applicable)
5. **Slides** : Une section par slide avec toute l'analyse

**Utiliser Write tool pour creer `review.md` directement.**

Partir du template `templates/review-template.md` et le remplir au fur et a mesure.

---

## Phase 3 : Iteration - Raffiner jusqu'a validation

**Objectif :** Incorporer le feedback et raffiner l'analyse.

### Etape 3.1 : Presentation du resume

Apres l'analyse, presenter :

1. **Resume executif**
   - Verdict global avec stats
   - Top 5 actions prioritaires
   - Fil rouge : ce qui fonctionne / ce qui manque

2. **Questions de deep dive** (optionnel)

Poser 3-5 questions pour creuser avec l'utilisateur :
- Donnees manquantes : "Le chiffre X, vous l'avez quelque part ?"
- Claims a sourcer : "Vous avez des donnees internes (churn, retention) utilisables ?"
- Contexte business : "L'entreprise a des initiatives sur [tendance] qu'on peut mettre en avant ?"
- Structure deck : "Cette section doit conclure sur un so what ou c'est fait ailleurs ?"

### Etape 3.2 : Feedback et modifications

L'utilisateur peut donner du feedback en texte libre :
- "La slide 3 je suis pas d'accord, le message est clair"
- "Ajoute un point sur le benchmark vs GDP"
- "Le redesign de la slide 5 est trop ambitieux, simplifie"
- "Monte la priorite du fix sur les sources"
- "Le verdict global devrait etre needs-work pas blocker"

Pour chaque feedback :
1. **Comprendre** le changement demande
2. **Modifier** le `review.md` avec Edit tool
3. **Confirmer** le changement
4. **Demander** s'il y a d'autres modifications

**Utiliser Edit tool directement sur le Markdown. Pas de regeneration.**

### Etape 3.3 : Types de modifications supportees

| Type | Exemple de demande |
|------|-------------------|
| Changer un verdict | "slide 2 devrait etre ic-ready" |
| Ajouter/supprimer une action | "ajoute une action sur le sourcing" |
| Modifier une evaluation | "le benchmark est present en fait" |
| Ajuster un redesign | "simplifie le wireframe" |
| Changer les priorites | "ce fix est critical pas medium" |
| Modifier le summary | "le verdict global est trop severe" |
| Ajouter un DD flag | "ca va etre challenge en DD" |

### Etape 3.4 : Validation finale

Boucler jusqu'a ce que l'utilisateur soit satisfait.

> C'est bon ? Autre chose a modifier ?

Une fois valide, l'analyse est terminee. Le fichier `review.md` est pret a etre partage.

---

## Options avancees

### Reprendre une analyse existante

Si un dossier d'iteration existe deja :

> Je vois une analyse existante dans `data/{type}/{projet}/{doc}/{scope}/v{N}-{mode}/`.
> Tu veux la reprendre ou creer une nouvelle iteration (v{N+1}) ?

### Creer une nouvelle iteration

Pour analyser les memes slides avec un angle different ou un mode different :

1. Creer `v{N+1}-{mode}/`
2. Copier `brief.md` de v{N} et l'ajuster
3. Copier les slides de v{N}/slides/
4. Lancer une nouvelle analyse

Exemple :
- v1-quick : premiere passe rapide
- v2-deep : analyse approfondie de certaines slides critiques
- v3-quick : validation finale apres corrections

### Ajouter des slides a une iteration

Pour ajouter des slides a une analyse existante :

1. Copier les nouvelles slides dans `slides/`
2. Analyser uniquement les nouvelles slides
3. Ajouter les nouvelles sections dans `review.md` avec Edit tool
4. Mettre a jour les stats globales et le verdict

---

## Best practices

### Utilisation des modes

- **Quick pour** : Premier diagnostic, analyses iteratives rapides, sections simples
- **Deep pour** : Sections critiques (exec summary, marche, financials), redesign majeur necessaire

### Communication avec l'utilisateur

- Toujours presenter le brief avant de lancer l'analyse
- Montrer le resume executif avant les details
- Poser des questions de clarification plutot que faire des assumptions
- Etre pragmatique : focus sur l'actionnable, pas la theorie

### Qualite de l'analyse

- Se referer au brief pour prioriser les dimensions
- Etre specifique dans les actions (pas de "ameliorer le message" mais "remplacer le titre par X")
- Quantifier quand possible (pas "ajouter des sources" mais "sourcer le 15.2 Mds€")
- Anticiper les questions DD (mindset investisseur)

### Gestion des iterations

- v1 = diagnostic initial
- v2+ = raffinements, analyses complementaires
- Toujours copier le brief et l'ajuster si le contexte change
- Garder un historique clair pour voir l'evolution

---

## Troubleshooting

**"L'utilisateur ne sait pas quel mode choisir"**
→ Recommander Quick par defaut. Deep seulement si besoin explicite de redesign.

**"Le brief est trop vague"**
→ Poser des questions plus precises. Ne pas lancer l'analyse sans contexte clair.

**"L'analyse est trop longue"**
→ Verifier qu'on est bien en mode Quick. Ne pas analyser les 11 dimensions systematiquement.

**"L'utilisateur veut changer le brief apres l'analyse"**
→ Creer une nouvelle iteration avec le brief ajuste plutot que modifier l'existant.

**"Certaines slides n'ont pas de fichier source"**
→ Demander a l'utilisateur de fournir les fichiers ou de decrire la slide textuellement.

**"L'extraction PDF en PNG echoue"**
→ Verifier que pdf2image est installe : `pip install pdf2image pillow`
→ Sur Windows, installer poppler si necessaire (voir workflow.md etape 2.1.B)
→ Si toujours bloque : lire directement le PDF page par page avec Read tool. Mentionner dans review.md que l'analyse a ete faite sur PDF direct (pas de PNG extraits).

**"Le PDF est protege ou crypte"**
→ Demander a l'utilisateur une version non protegee ou les slides en PNG export manuel.

**"Le PDF fait 100+ pages"**
→ Demander confirmation du scope avant d'analyser. Suggerer de faire par sections (ex: marche, financials, etc.) plutot que full deck d'un coup.
