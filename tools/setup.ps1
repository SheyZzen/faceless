# Prépare un PC Windows pour produire les épisodes (équivalent Windows de tools/setup.sh).
# Idempotent : relançable sans risque. Le plus simple : double-cliquer sur Installer.cmd à la racine du dépôt.
#   powershell -ExecutionPolicy Bypass -File tools\setup.ps1          (installation complète, avec questions)
#   powershell -ExecutionPolicy Bypass -File tools\setup.ps1 -Auto    (sans question : utilisé par le Studio et Claude)
param([switch]$Auto)
$ErrorActionPreference = "Continue"   # (« Stop » ferait échouer PowerShell 5.1 sur le moindre message d'erreur d'un programme)
$ProgressPreference = "SilentlyContinue"
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

function Say($m)  { Write-Host "… $m" -ForegroundColor Cyan }
function Ok($m)   { Write-Host "✓ $m" -ForegroundColor Green }
function Warn($m) { Write-Host "⚠ $m" -ForegroundColor Yellow }
function Have($c) { [bool](Get-Command $c -ErrorAction SilentlyContinue) }
function RefreshPath {
  $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
function PythonOk {   # « python » existe et n'est pas le raccourci du Microsoft Store
  try { $v = & python -c "import sys; print(sys.version_info[0])" 2>$null; return ($LASTEXITCODE -eq 0 -and "$v".Trim() -eq "3") } catch { return $false }
}
function WingetInstall($id, $label) {
  if (-not (Have winget)) { throw "winget est introuvable : installez « App Installer » depuis le Microsoft Store, puis relancez." }
  Say "installation de $label"
  winget install -e --id $id --silent --accept-source-agreements --accept-package-agreements
  RefreshPath
}
function AddToUserPath([string[]]$dirs) {   # en tête du PATH utilisateur : passe devant l'alias Microsoft Store
  $user = [Environment]::GetEnvironmentVariable("Path", "User"); if (-not $user) { $user = "" }
  $parts = @($user.Split(";") | Where-Object { $_ -and ($dirs -notcontains $_.TrimEnd("\")) })
  [Environment]::SetEnvironmentVariable("Path", (($dirs + $parts) -join ";"), "User")
  RefreshPath
}
function FindPython {   # python.exe réel (pas l'alias du Store), même si le PATH n'est pas à jour
  $found = @()
  foreach ($pat in "$env:LOCALAPPDATA\Programs\Python\Python3*\python.exe", "$env:ProgramFiles\Python3*\python.exe") {
    $found += @(Get-ChildItem $pat -ErrorAction SilentlyContinue)
  }
  if ($found.Count -eq 0 -and (Have py)) {
    $exe = & py -3 -c "import sys; print(sys.executable)" 2>$null
    if ($LASTEXITCODE -eq 0 -and $exe -and (Test-Path "$exe".Trim())) { $found += Get-Item "$exe".Trim() }
  }
  $found | Where-Object { $_.FullName -notlike "*WindowsApps*" } |
    Sort-Object FullName -Descending |
    Select-Object -First 1
}

# 1. logiciels (winget)
if (-not (Have git))    { WingetInstall "Git.Git" "Git" }
if (-not (Have node))   { WingetInstall "OpenJS.NodeJS.LTS" "Node.js" }
if (-not (PythonOk)) {
  $py = FindPython
  if (-not $py) { WingetInstall "Python.Python.3.12" "Python 3.12"; $py = FindPython }
  if ($py) {
    Say "ajout de Python au PATH ($($py.DirectoryName))"
    AddToUserPath @($py.DirectoryName, (Join-Path $py.DirectoryName "Scripts"))
  }
}
if (-not (Have ffmpeg)) { WingetInstall "Gyan.FFmpeg" "ffmpeg" }
if (-not (Have gh))     { WingetInstall "GitHub.cli" "GitHub CLI" }
# Blender (plans 3D réalistes, rendu sur la carte graphique) : ~400 Mo, trouvé par motion/blender_rendu.py
if (-not (Have blender) -and -not (Get-ChildItem "$env:ProgramFiles\Blender Foundation\Blender*\blender.exe" -ErrorAction SilentlyContinue)) {
  try { WingetInstall "BlenderFoundation.Blender" "Blender (plans 3D réalistes)" } catch { Say "Blender non installé (facultatif) : $_" }
}
if (-not (PythonOk)) {
  throw "« python » ne répond pas. Paramètres Windows > Applications > Paramètres avancés des applications > Alias d'exécution d'application : désactivez « python.exe » et « python3.exe », puis relancez Installer.cmd."
}
foreach ($c in "git", "node", "ffmpeg", "ffprobe") {
  if (-not (Have $c)) { throw "$c reste introuvable : fermez cette fenêtre et relancez Installer.cmd (Windows doit recharger le PATH)." }
}

# 2. Python en UTF-8 partout (accents, ✓) — variable utilisateur, valable pour Claude Code et le Studio
if ([Environment]::GetEnvironmentVariable("PYTHONUTF8", "User") -ne "1") {
  [Environment]::SetEnvironmentVariable("PYTHONUTF8", "1", "User")
}
$env:PYTHONUTF8 = "1"

# 3. modules Python
& python -c "import numpy, requests, PIL, scipy, soundfile" 2>$null
if ($LASTEXITCODE -ne 0) {
  Say "modules Python"
  & python -m pip install --quiet --disable-pip-version-check numpy requests pillow scipy soundfile
  if ($LASTEXITCODE -ne 0) { throw "échec de l'installation des modules Python" }
}

# 4. cartes et pictogrammes, Playwright + Chromium (dans motion/, hors package.json)
Push-Location motion
try {
  if (-not (Test-Path "build\static.js")) {
    Say "cartes et pictogrammes"
    & npm.cmd install --no-audit --no-fund --silent
    & node prep_data.mjs | Out-Null
  }
  & node -e "require('playwright')" 2>$null
  if ($LASTEXITCODE -ne 0) {
    Say "Playwright et Chromium (première fois : quelques minutes)"
    & npm.cmd install --no-save --no-audit --no-fund --silent playwright
    & npx.cmd playwright install chromium
  }
  & node -e "require('playwright')" 2>$null
  if ($LASTEXITCODE -ne 0) { Warn "Playwright introuvable : le rendu en a besoin" }
} finally { Pop-Location }

# 5. Claude Code
if (-not (Have claude)) {
  if ($Auto) { Warn "Claude Code absent : relancez Installer.cmd" }
  else {
    Say "Claude Code"
    Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression
    RefreshPath
    $local = Join-Path $env:USERPROFILE ".local\bin"
    $userPath = [Environment]::GetEnvironmentVariable("Path", "User")
    if ((Test-Path $local) -and ($userPath -notlike "*$local*")) {
      [Environment]::SetEnvironmentVariable("Path", "$userPath;$local", "User"); RefreshPath
    }
  }
}

# 6. clé ElevenLabs dans .env (jamais dans git, jamais dans une conversation)
$envFile = Join-Path $Root ".env"
$hasKey = $env:ELEVENLABS_API_KEY -or ((Test-Path $envFile) -and (Select-String -Path $envFile -Pattern '^﻿?ELEVENLABS_API_KEY=.+' -Quiet))
if (-not $hasKey) {
  if ($Auto) { Warn "clé ElevenLabs absente : relancez Installer.cmd pour la saisir" }
  else {
    $sec = Read-Host "Clé API ElevenLabs (collez-la puis Entrée ; Entrée seule pour passer)" -AsSecureString
    $key = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
    if ($key) {
      $lines = @(); if (Test-Path $envFile) { $lines = Get-Content $envFile | Where-Object { $_ -notmatch '^﻿?ELEVENLABS_API_KEY=' } }
      $lines += "ELEVENLABS_API_KEY=$($key.Trim())"
      [IO.File]::WriteAllLines($envFile, [string[]]$lines, (New-Object Text.UTF8Encoding $false))
      Ok "clé enregistrée dans .env"
    } else { Warn "clé non saisie : la musique et les bruitages ne pourront pas être générés" }
  }
}

# 7. raccourci « Studio » sur le bureau
if (-not $Auto) {
  try {
    $lnk = Join-Path ([Environment]::GetFolderPath("Desktop")) "Studio vidéos.lnk"
    $sh = New-Object -ComObject WScript.Shell
    $s = $sh.CreateShortcut($lnk)
    $s.TargetPath = Join-Path $Root "Studio.cmd"
    $s.WorkingDirectory = $Root
    $s.IconLocation = "$env:SystemRoot\System32\imageres.dll,18"
    $s.Save()
    Ok "raccourci « Studio vidéos » créé sur le bureau"
  } catch { Warn "raccourci non créé : lancez Studio.cmd depuis le dossier du dépôt" }
}

$threads = [Environment]::ProcessorCount
$workers = [Math]::Max(4, [Math]::Floor($threads / 2))
Ok "environnement prêt ($threads threads → rendu sur $workers processus)"
