# Poppler Setup - PDF Extraction

## Installation ✅ (Déjà fait)

Poppler est installé dans : `C:\tools\poppler\poppler-25.12.0\`

## Usage

### Option 1 : Temporaire (à faire à chaque session)

**Git Bash :**
```bash
source .claude/skills/deck-analysis/scripts/setup-poppler.sh
```

**PowerShell :**
```powershell
. .\.claude\skills\deck-analysis\scripts\setup-poppler.ps1
```

### Option 2 : Permanent (recommandé)

**Ajouter poppler au PATH Windows de manière permanente :**

1. Ouvrir les **Variables d'environnement Windows** :
   - Rechercher "Variables d'environnement" dans le menu Démarrer
   - Ou : `Système > Paramètres système avancés > Variables d'environnement`

2. Dans la section **Variables utilisateur** ou **Variables système**, éditer `Path`

3. Ajouter cette ligne :
   ```
   C:\tools\poppler\poppler-25.12.0\Library\bin
   ```

4. Cliquer **OK** et redémarrer le terminal

5. Tester :
   ```bash
   pdftoppm -v
   # Devrait afficher : pdftoppm version 25.12.0
   ```

## Extraction PDF automatique

Une fois poppler configuré, l'extraction fonctionne automatiquement :

```bash
python .claude/skills/deck-analysis/scripts/extract-pdf-slides.py <pdf> <output-dir>
```

Exemple :
```bash
python .claude/skills/deck-analysis/scripts/extract-pdf-slides.py \
  "data/sell-side/horizon/kick-off/full-deck/v1-quick/slides/deck.pdf" \
  "data/sell-side/horizon/kick-off/full-deck/v1-quick/slides/extracted/"
```

## Dépannage

**"pdftoppm not found" :**
- Vérifier que `C:\tools\poppler\poppler-25.12.0\Library\bin` existe
- Vérifier que le PATH est configuré : `echo $PATH` (Git Bash) ou `$env:PATH` (PowerShell)
- Sourcer le script setup : `source .claude/skills/deck-analysis/scripts/setup-poppler.sh`

**"pdf2image not installed" :**
```bash
pip install pdf2image pillow
```

**Encodage Windows :**
- Le script Python est configuré pour UTF-8, pas de souci normalement
