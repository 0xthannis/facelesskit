#!/usr/bin/env bash
# =============================================================================
#  Publier FacelessKit sur GitHub (lancer dans Terminal.app sur ton Mac)
#  Lisez PUBLIER-GITHUB.md pour : compte, token, SSH ou « gh auth login ».
# =============================================================================
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "📁 Dossier projet : $ROOT"
echo ""

# Identité Git minimale (évite l’échec du premier commit)
if [[ -z "$(git config user.name 2>/dev/null || true)" ]]; then
  read -r -p "Ton nom pour Git (ex. Thanh) : " GIT_NAME
  git config user.name "${GIT_NAME:-Thanh}"
fi
if [[ -z "$(git config user.email 2>/dev/null || true)" ]]; then
  read -r -p "Ton email Git (idéalement celui de GitHub) : " GIT_EMAIL
  git config user.email "${GIT_EMAIL:-you@example.com}"
fi

if [[ ! -d .git ]]; then
  echo "→ git init"
  git init -b main
fi

git add -A
if git diff --cached --quiet; then
  echo "Rien à committer (déjà à jour)."
else
  git commit -m "feat: FacelessKit — landing Next.js 15 + kit 100 scripts + Gumroad"
  echo "✅ Commit créé."
fi

echo ""
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  echo "✅ GitHub CLI connecté. Création du repo + push possible en une commande :"
  echo ""
  echo "   cd \"$ROOT\""
  echo "   gh repo create facelesskit --public --source=. --remote=origin --push"
  echo ""
  echo "   (Remplace facelesskit par le nom voulu ; ajoute --private pour privé.)"
  read -r -p "Lancer cette commande maintenant ? [o/N] " YES
  if [[ "${YES:-}" =~ ^[oOyY]$ ]]; then
    read -r -p "Nom du repo sur GitHub [facelesskit] : " REPO
    REPO="${REPO:-facelesskit}"
    read -r -p "Repo privé ? [o/N] " PRIV
    if [[ "${PRIV:-}" =~ ^[oOyY]$ ]]; then
      gh repo create "$REPO" --private --source=. --remote=origin --push
    else
      gh repo create "$REPO" --public --source=. --remote=origin --push
    fi
    echo "✅ Terminé. Voir : $(gh repo view --web 2>/dev/null || echo 'sur github.com')"
    exit 0
  fi
else
  echo "ℹ️  Installe et connecte la CLI GitHub pour tout automatiser :"
  echo "   brew install gh"
  echo "   gh auth login"
  echo ""
fi

echo "─── Sinon : repo vide sur github.com/new puis ───"
echo ""
echo "  git remote add origin https://github.com/VOTRE_USER/NOM_REPO.git"
echo "  git push -u origin main"
echo ""
echo "  Mot de passe Git : utilise un Personal Access Token (voir PUBLIER-GITHUB.md)."
echo "  Ou en SSH : git remote add origin git@github.com:VOTRE_USER/NOM_REPO.git"
echo ""
