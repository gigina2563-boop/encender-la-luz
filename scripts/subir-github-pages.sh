#!/usr/bin/env bash
set -Eeuo pipefail

# Uso:
#   ./scripts/subir-github-pages.sh /ruta/al/corphub-github-pages.zip
# Opcionalmente se puede pasar una URL de repositorio como segundo argumento.

ZIP_PATH="${1:-}"
REPO_URL="${2:-https://github.com/gigina2563-boop/encender-la-luz.git}"

if [[ -z "$ZIP_PATH" || ! -f "$ZIP_PATH" ]]; then
  echo "Uso: $0 /ruta/al/corphub-github-pages.zip [URL_DEL_REPOSITORIO]" >&2
  exit 1
fi

for command in git unzip cp; do
  command -v "$command" >/dev/null 2>&1 || {
    echo "Falta el comando requerido: $command" >&2
    exit 1
  }
done

ROOT="$(mktemp -d -t encender-la-luz-upload.XXXXXX)"
trap 'rm -rf "$ROOT"' EXIT

unzip -q "$ZIP_PATH" -d "$ROOT/source"
git clone "$REPO_URL" "$ROOT/repo"
cd "$ROOT/repo"

if [[ -z "$(git config user.name || true)" || -z "$(git config user.email || true)" ]]; then
  echo "Git no tiene configurados user.name y user.email." >&2
  echo "Ejecutá: git config --global user.name \"Tu nombre\"" >&2
  echo "         git config --global user.email \"tu-correo@example.com\"" >&2
  exit 1
fi

# El repositorio puede estar vacío o ya tener una rama main.
if git show-ref --verify --quiet refs/remotes/origin/main; then
  git checkout -B main origin/main
  git pull --rebase origin main
else
  git checkout -B main
fi

# Copia el proyecto completo, pero nunca pisa la carpeta .git del clon.
cp -a "$ROOT/source/." "$ROOT/repo/"

git add -A
if git diff --cached --quiet; then
  echo "No hay cambios nuevos para subir."
  exit 0
fi

git commit -m "Actualiza documental Encender la luz"
git push -u origin main

echo "Actualización enviada a $REPO_URL (rama main)."
