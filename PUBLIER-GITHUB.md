# Publier FacelessKit sur GitHub — guide complet

**Repo :** [github.com/0xthannis/facelesskit](https://github.com/0xthannis/facelesskit)

Push en une commande (Terminal **macOS**, pas le sandbox Cursor) :

```bash
cd ~/projects/facelesskit && ./scripts/push-0xthannis.sh
```

---

Tu fais tout depuis **Terminal** sur ton Mac (`Cmd + Espace` → tape `Terminal`).

---

## 1. Avoir un compte GitHub

1. Va sur [https://github.com/signup](https://github.com/signup)
2. Crée un compte avec ton email, choisis un **nom d’utilisateur** (ex. `thanh-dev`) — tu en auras besoin pour l’URL du repo.

---

## 2. Te connecter à GitHub (choisis UNE méthode)

### Méthode A — HTTPS + Personal Access Token (la plus simple pour débuter)

1. Va sur GitHub → **Settings** (ton avatar en haut à droite) → **Developer settings** → **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)**  
   Lien direct : [https://github.com/settings/tokens](https://github.com/settings/tokens)

2. Donne un nom au token (ex. `Mac FacelessKit`), coche la case **`repo`** (accès complet aux dépôts), puis **Generate token**.

3. **Copie le token** tout de suite (tu ne le reverras plus). Garde-le comme un mot de passe.

4. Dans le Terminal, après un `git push`, GitHub demandera :
   - **Username** : ton nom d’utilisateur GitHub  
   - **Password** : **colle le token** (pas ton mot de passe GitHub)

5. Option pratique — enregistrer le token dans le Trousseau macOS :

   ```bash
   git config --global credential.helper osxkeychain
   ```

   Au prochain `git push`, macOS mémorise user + token.

---

### Méthode B — SSH (recommandé si tu codes souvent)

1. Génère une clé sur ton Mac :

   ```bash
   ssh-keygen -t ed25519 -C "ton-email@example.com" -f ~/.ssh/id_ed25519_github -N ""
   ```

2. Affiche la clé **publique** à copier :

   ```bash
   cat ~/.ssh/id_ed25519_github.pub
   ```

3. Sur GitHub : **Settings** → **SSH and GPG keys** → **New SSH key** → colle le contenu → **Add SSH key**  
   Lien : [https://github.com/settings/keys](https://github.com/settings/keys)

4. Configure SSH pour utiliser cette clé avec GitHub (`~/.ssh/config`) :

   ```bash
   mkdir -p ~/.ssh
   chmod 700 ~/.ssh
   cat >> ~/.ssh/config << 'EOF'
   Host github.com
     HostName github.com
     User git
     IdentityFile ~/.ssh/id_ed25519_github
     IdentitiesOnly yes
   EOF
   chmod 600 ~/.ssh/config
   ```

5. Test :

   ```bash
   ssh -T git@github.com
   ```

   Tu dois voir un message du type : *Hi USERNAME! You've successfully authenticated...*

6. Utilise une URL **SSH** pour le remote :

   `git@github.com:TON_USER/facelesskit.git`

---

### Méthode C — GitHub CLI (`gh`) — tout-en-un

1. Installe [Homebrew](https://brew.sh) si besoin, puis :

   ```bash
   brew install gh
   ```

2. Connexion interactive (ouvre le navigateur) :

   ```bash
   gh auth login
   ```

   Choisis : **GitHub.com** → **HTTPS** ou **SSH** → suis les étapes.

3. Créer le repo + pousser en une commande (depuis le dossier du projet) :

   ```bash
   cd ~/projects/facelesskit
   gh repo create facelesskit --public --source=. --remote=origin --push
   ```

   Remplace `facelesskit` par le nom de repo que tu veux. Utilise `--private` si tu veux un repo privé.

---

## 3. Repo vide sur GitHub (si tu n’utilises pas `gh repo create`)

1. [https://github.com/new](https://github.com/new)  
2. Nom : `facelesskit` (ou autre)  
3. **Public** ou **Private**  
4. **Ne coche pas** « Add a README »  
5. **Create repository**

Puis dans le Terminal :

```bash
cd ~/projects/facelesskit
git init -b main
git add -A
git commit -m "feat: FacelessKit — landing Next.js 15 + kit 100 scripts + Gumroad"

git remote add origin https://github.com/TON_USER/facelesskit.git
git branch -M main
git push -u origin main
```

(Remplace `TON_USER` par ton pseudo GitHub.)

---

## 4. Script automatique

Depuis le dossier du projet :

```bash
chmod +x scripts/publish-github.sh
./scripts/publish-github.sh
```

Puis ajoute le `remote` et `git push` (ou utilise `gh repo create ... --push` comme en méthode C).

---

## 5. Première fois Git sur ton Mac (identité)

Si `git commit` te demande qui tu es :

```bash
git config --global user.name "Ton Prénom ou Pseudo"
git config --global user.email "ton@email.com"
```

Utilise de préférence l’email de ton compte GitHub (ou l’email `noreply` affiché dans GitHub → Settings → Emails).

---

## Récap ordre minimal (HTTPS + token)

1. Compte GitHub + token `repo`  
2. `git config --global credential.helper osxkeychain`  
3. Repo vide créé sur github.com  
4. `cd ~/projects/facelesskit` → `git init` → `git add -A` → `git commit` → `git remote add` → `git push`  
5. Quand Git demande le mot de passe → coller le **token**

Après ça, ton code est sur GitHub.
