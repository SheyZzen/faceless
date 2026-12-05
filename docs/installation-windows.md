# Travailler sur votre PC Windows

Tout ce qui se fait dans la session cloud se fait aussi sur votre PC, **directement sous Windows** :
Claude Code, le Studio (tableau de bord dans le navigateur), le contrôle, le **rendu sur tous les cœurs de
votre processeur**, la livraison. Les enregistrements et les vidéos restent sur votre disque : plus de
téléchargement, plus de limite de 400 Mo, plus de session qui expire.

Installation : environ 15 minutes, une seule fois.

---

## 1. Récupérer le dépôt (une fois)

1. Ouvrez **PowerShell** : menu Démarrer, tapez « PowerShell », Entrée.
2. Installez Git et l'outil GitHub (copiez-collez une ligne, Entrée, puis la suivante) :
   ```powershell
   winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements
   ```
   ```powershell
   winget install -e --id GitHub.cli --accept-source-agreements --accept-package-agreements
   ```
3. **Fermez PowerShell et rouvrez-le** (pour que Windows trouve les nouveaux programmes).
4. Connectez-vous à GitHub (choisir GitHub.com → HTTPS → « Login with a web browser ») :
   ```powershell
   gh auth login
   ```
5. Téléchargez le dépôt dans votre dossier personnel (`C:\Users\<vous>\faceless`) :
   ```powershell
   gh repo clone SheyZzen/faceless "$HOME\faceless"
   ```

> Gardez le dépôt **hors de OneDrive** (pas dans Documents ni sur le Bureau si OneDrive les synchronise) :
> la synchronisation des vidéos ralentirait tout et bloquerait des fichiers pendant le rendu.

## 2. Installer le reste : double-clic sur `Installer.cmd`

Ouvrez le dossier `C:\Users\<vous>\faceless` dans l'Explorateur et double-cliquez sur **`Installer.cmd`**.
Il installe ou vérifie, sans rien vous demander de technique :

- Node.js, Python 3.12, ffmpeg, **Blender** (plans 3D réalistes) (via winget) ;
- les modules Python, les cartes et pictogrammes, Playwright et son navigateur Chromium ;
- **Claude Code** ;
- votre **clé ElevenLabs** : il vous la demande (saisie masquée) et l'enregistre dans le fichier `.env`,
  exclu de git. Ne collez jamais cette clé dans une conversation avec Claude ;
- un raccourci **« Studio vidéos »** sur le bureau.

À la fin, il affiche le nombre de processus de rendu prévus (16 sur un Ryzen 9 9950X3D).
Vous pouvez le relancer à tout moment : il ne refait que ce qui manque.

Si un message rouge parle de « python » et des « alias d'exécution » : Paramètres Windows → Applications →
Paramètres avancés des applications → **Alias d'exécution d'application**, désactivez `python.exe` et
`python3.exe`, puis relancez `Installer.cmd`.

La première fois que vous tapez `claude` (ou ouvrez Claude Code depuis le Studio), connectez-vous à votre
compte Claude.

## 3. Le Studio

Double-cliquez sur le raccourci **« Studio vidéos »** du bureau (ou `Studio.cmd` dans le dossier du dépôt).
Une petite fenêtre noire s'ouvre (le Studio tourne dedans : ne la fermez pas), puis votre navigateur affiche
**http://localhost:4321**.

- **Accueil** : vos épisodes, leur avancement, l'étape en cours.
- **Nouvelle vidéo** : crée le dossier de l'épisode.
- **Page d'un épisode** : les 9 étapes (Recherche → Publication), ce qu'il reste à faire, le script et la
  recherche (lecture et modification), les planches du contrôle, les boutons Contrôle / Valider / Rendu /
  Livraison avec la progression en direct, l'accès aux dossiers, et le bouton **« Ouvrir Claude Code »**.
- **Machine** : vérifie que tout est installé et indique quoi faire sinon.

## 4. Produire un épisode avec Claude Code

Dans le Studio, sur la page de l'épisode : **« Ouvrir Claude Code »**. Le bouton copie la commande de
l'épisode et ouvre Claude Code : clic droit dans la fenêtre pour coller, puis Entrée. Pour un nouveau sujet sans passer par le Studio : double-clic sur
`Lancer-Claude.cmd`, puis `/start video "Nom du sujet"`.

Différences avec la session cloud :
- **enregistrements** : déposez `01.mp4`, `02.mp4`… directement dans le dossier `recordings` de l'épisode
  (bouton « Ouvrir le dossier recordings » du Studio) ;
- **fichiers finaux** : ils sont déjà sur votre disque, dans le dossier `out` de l'épisode (bouton
  « Ouvrir le dossier out »).

## 5. Le rendu sur votre processeur

Le rendu dessine chaque image dans Chromium puis l'encode avec x264, uniquement sur le processeur. Il est
découpé en morceaux rendus en parallèle : **un processus par paire de threads**, soit 16 processus sur un
Ryzen 9 9950X3D (32 threads), contre 4 dans la session cloud.

Pour trouver le meilleur réglage : dans le Studio, étape **Rendu**, rendez un extrait de 60 s avec
12, puis 16, 20 et 24 processus (case « Processus ») et comparez les « img/s » dans la console. Pour garder la
valeur la plus rapide partout, dans PowerShell (remplacez 20 par votre valeur) :

```powershell
[Environment]::SetEnvironmentVariable("FACELESS_WORKERS", "20", "User")
```

puis fermez et relancez le Studio.

Chaque processus utilise environ 0,5 Go de mémoire. Facultatif : exclure le dossier `faceless` de l'analyse
en temps réel de Windows Defender (Sécurité Windows → Protection contre les virus → Gérer les paramètres →
Exclusions) accélère un peu l'écriture des fichiers.

## Mettre à jour

Dans PowerShell :

```powershell
cd "$HOME\faceless"; git pull
```

puis double-clic sur `Installer.cmd`.

## En cas de problème

| Symptôme | Solution |
|---|---|
| Une ligne rouge dans la page **Machine** du Studio | l'action indiquée à côté (souvent : relancer `Installer.cmd`) |
| `winget` introuvable | installer « App Installer » depuis le Microsoft Store |
| La page http://localhost:4321 ne s'ouvre pas | vérifier que la fenêtre noire affiche « Studio prêt » ; essayer http://127.0.0.1:4321 |
| Accents illisibles ou erreur « UnicodeEncodeError » | relancer `Installer.cmd`, puis fermer et rouvrir le Studio et Claude Code |
| `401` d'ElevenLabs | clé absente ou erronée : relancer `Installer.cmd` (ou corriger la ligne dans `.env`) |

## 6. Les plans 3D réalistes (Blender, carte graphique)

Les plans 3D réalistes (rue, immeuble en pierre, vue en transparence…) sont calculés par **Blender** sur
votre carte graphique. Installer.cmd l'installe ; sinon : `winget install BlenderFoundation.Blender`.

Avec une **Radeon RX 6800 XT**, Blender utilise HIP (AMD) : gardez le pilote AMD Adrenalin à jour. Le script
affiche au démarrage « rendu sur la carte graphique (HIP) ». S'il indique « processeur », mettez à jour le
pilote, puis dans Blender : Édition → Préférences → Système → Cycles → HIP, la carte doit apparaître.

Claude lance lui-même les rendus (`python motion/blender_rendu.py …`). Comptez quelques secondes par image en
1080p, soit 10 à 30 min pour un plan de 10 s. Un rendu interrompu reprend où il s'était arrêté.
