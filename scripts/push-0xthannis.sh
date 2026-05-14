#!/usr/bin/env bash
# Pousse le projet vers https://github.com/0xthannis/facelesskit
# À exécuter dans Terminal.app (pas dans le terminal intégré sandbox de Cursor si ça échoue).
set -euo pipefail
cd "$(dirname "$0")/.."

ORIGIN="https://github.com/0xthannis/facelesskit.git"

echo "→ Nettoyage d’un éventuel .git cassé…"
chmod -R u+w .git 2>/dev/null || true
rm -rf .git

echo "→ git init"
git init -b main

if git config --global --get user.name >/dev/null 2>&1; then
  echo "→ user.name global : $(git config --global user.name)"
else
  git config user.name "0xthannis"
  echo "→ user.name local : 0xthannis"
fi
if git config --global --get user.email >/dev/null 2>&1; then
  echo "→ user.email global : $(git config --global user.email)"
else
  git config user.email "0xthannis@users.noreply.github.com"
  echo "→ user.email local : 0xthannis@users.noreply.github.com"
fi

git remote remove origin 2>/dev/null || true
git remote add origin "$ORIGIN"

git add -A
git commit -m "feat: FacelessKit — landing Next.js 15 + kit 100 scripts + Gumroad"

echo "→ push vers $ORIGIN (branche main)"
set +e
git push -u origin main
STATUS=$?
set -e

if [[ "$STATUS" -ne 0 ]]; then
  echo ""
  echo "Le push a échoué. Causes fréquentes :"
  echo "  1) Authentification : utilise un Personal Access Token comme mot de passe (voir PUBLIER-GITHUB.md)"
  echo "  2) Le repo GitHub contient déjà des commits (README) : lance :"
  echo "       git fetch origin && git pull --rebase origin main && git push -u origin main"
  echo "  3) La branche par défaut sur GitHub n'est pas main : adapte ou renomme."
  exit "$STATUS"
fi

echo ""
echo "✅ Publié : https://github.com/0xthannis/facelesskit"
