# Travailler en local sous Windows (WSL2)

Avec cette installation, tout se passe sur votre ordinateur : Claude Code, le tableau de bord (Studio),
le contrôle et le **rendu, qui utilise tous les cœurs de votre processeur**. Les enregistrements et les
vidéos restent sur votre disque : plus de téléchargement, plus de limite de 400 Mo, plus de session qui expire.

Les outils du dépôt sont prévus pour Linux. Sous Windows, ils tournent dans **WSL2** : un Ubuntu intégré à
Windows, sans machine virtuelle à gérer. Comptez 20 à 30 minutes, à ne faire qu'une fois.

---

## 1. Installer Ubuntu (WSL2)

1. Clic droit sur le menu Démarrer → **Terminal (administrateur)**.
2. Tapez :
   ```powershell
   wsl --install -d Ubuntu
   ```
3. Redémarrez l'ordinateur si Windows le demande.
4. Ouvrez **Ubuntu** depuis le menu Démarrer. À la première ouverture, choisissez un nom d'utilisateur et un
   mot de passe (il sera demandé par les commandes `sudo`).

Toutes les commandes suivantes se tapent **dans la fenêtre Ubuntu**.

## 2. Installer les outils de base

```bash
sudo apt update && sudo apt upgrade -y
```

```bash
sudo apt install -y git gh curl ffmpeg fonts-inter python-is-python3 python3-numpy python3-requests python3-pil python3-scipy python3-soundfile
```

Node.js 22 :

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
```

Claude Code :

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Fermez puis rouvrez la fenêtre Ubuntu, puis tapez `claude` une fois pour vous connecter à votre compte.

## 3. Récupérer le dépôt

> Important : gardez le dépôt **dans Ubuntu** (`~/faceless`), pas dans `C:\`. Sur `/mnt/c`, le rendu et
> les scripts sont nettement plus lents.

```bash
gh auth login
```
(choisir GitHub.com → HTTPS → se connecter avec le navigateur)

```bash
gh repo clone SheyZzen/faceless ~/faceless
```

```bash
cd ~/faceless && bash tools/setup.sh
```

`setup.sh` installe le reste : cartes et pictogrammes, Playwright et Chromium (quelques minutes la
première fois). Il affiche à la fin le nombre de processus de rendu prévus (16 sur un Ryzen 9 9950X3D).

## 4. Clé ElevenLabs

En local, la clé est lue dans un fichier `.env` à la racine du dépôt. Ce fichier est exclu de git : il ne
sera jamais publié.

```bash
nano ~/faceless/.env
```

Écrivez une ligne `ELEVENLABS_API_KEY=` suivie de votre clé, puis `Ctrl+O`, `Entrée`, `Ctrl+X`.
Ne collez jamais cette clé dans une conversation avec Claude.

## 5. Lancer le Studio (tableau de bord)

```bash
cd ~/faceless && node studio/server.mjs --open
```

Le navigateur Windows s'ouvre sur **http://localhost:4321**. Laissez la fenêtre Ubuntu ouverte tant que
vous utilisez le Studio (`Ctrl+C` pour l'arrêter).

**Raccourci sur le bureau** (facultatif) : créez un fichier `Studio.bat` sur le bureau contenant :

```bat
@echo off
wsl.exe -d Ubuntu -- bash -lc "cd ~/faceless && node studio/server.mjs --open"
```

Un double-clic lance le Studio et ouvre le navigateur.

Dans le Studio :
- **Accueil** : vos épisodes, leur avancement et l'étape en cours ;
- **Nouvelle vidéo** : crée le dossier de l'épisode ;
- **page d'un épisode** : les 9 étapes (Recherche → Publication), ce qu'il reste à faire, le script et la
  recherche (lecture et modification), les planches du contrôle, les boutons Contrôle / Valider / Rendu /
  Livraison avec la progression en direct, et la commande à copier pour Claude Code ;
- **Machine** : vérifie que tout est installé.

## 6. Produire un épisode avec Claude Code

Dans une **deuxième** fenêtre Ubuntu :

```bash
cd ~/faceless && claude
```

Puis, comme avant : `/start video "Nom du sujet"` (ou collez la commande affichée dans le Studio pour un
épisode créé depuis celui-ci). Différences avec la session cloud :
- **enregistrements** : déposez `01.mp4`, `02.mp4`… directement dans le dossier `recordings` de l'épisode
  (bouton « Ouvrir le dossier recordings » du Studio) ;
- **fichiers finaux** : ils sont déjà sur votre disque, dans le dossier `out` de l'épisode (bouton
  « Ouvrir le dossier out ») ;
- depuis l'Explorateur Windows, le dépôt se trouve à `\\wsl.localhost\Ubuntu\home\<votre nom>\faceless`.

## 7. Le rendu sur votre processeur

Le rendu dessine chaque image dans Chromium puis l'encode avec x264, uniquement sur le processeur. Il est
découpé en morceaux rendus en parallèle : **un processus par paire de threads**, soit 16 processus sur un
Ryzen 9 9950X3D (32 threads), contre 4 dans la session cloud.

- Automatique : `node motion/render.mjs <slug>` (ou le bouton « Lancer le rendu complet » du Studio).
- Pour trouver le meilleur réglage, rendez un extrait de 60 s avec différents nombres de processus et
  comparez les « img/s » affichés :
  ```bash
  node motion/render.mjs <slug> --from 0 --to 60 --workers 16
  ```
  Essayez 12, 16, 20 et 24. Pour garder le meilleur partout :
  ```bash
  echo 'export FACELESS_WORKERS=20' >> ~/.bashrc
  ```
  (remplacez 20 par la valeur la plus rapide).

**Mémoire** : chaque processus utilise environ 0,5 Go. Par défaut, WSL2 dispose de la moitié de la mémoire
de l'ordinateur, ce qui suffit en général. Si le rendu manque de mémoire, créez `C:\Users\<vous>\.wslconfig` :

```ini
[wsl2]
memory=24GB
```

puis, dans PowerShell, `wsl --shutdown`, et rouvrez Ubuntu.

## Mettre à jour le dépôt

```bash
cd ~/faceless && git pull && bash tools/setup.sh
```

## En cas de problème

| Symptôme | Solution |
|---|---|
| Une ligne rouge dans la page **Machine** du Studio | la commande indiquée à côté, ou `bash tools/setup.sh` |
| `Playwright introuvable` | `cd ~/faceless/motion && npm install --no-save playwright && npx playwright install --with-deps chromium` |
| La page http://localhost:4321 ne s'ouvre pas | vérifier que la fenêtre Ubuntu affiche « Studio prêt » ; essayer http://127.0.0.1:4321 |
| `401` d'ElevenLabs | clé absente ou erronée dans `~/faceless/.env` |
| Rendu très lent | dépôt sur `/mnt/c` ? Le recloner dans `~/faceless` |
