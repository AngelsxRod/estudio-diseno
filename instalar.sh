#!/bin/sh
# Instalador para macOS y Linux. Todo queda dentro de esta carpeta: no pide contraseña ni cambia tu sistema.
set -eu
cd "$(dirname "$0")"
NODE=26.15.1

echo
echo "  Estudio de diseño: instalación"
echo "  Tarda unos minutos. No cierres esta ventana."
echo

case "$(uname -s)" in
  Darwin) so=darwin ;;
  Linux) so=linux ;;
  *) echo "Este instalador es para Mac y Linux. En Windows abre «Instalar en Windows.cmd»."; exit 1 ;;
esac
case "$(uname -m)" in
  arm64|aarch64) cpu=arm64 ;;
  x86_64|amd64) cpu=x64 ;;
  *) echo "Este procesador no es compatible: $(uname -m)"; exit 1 ;;
esac
# En una terminal emulada con Rosetta, uname dice x86_64 aunque la Mac sea Apple Silicon
[ "$so" = darwin ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ] && cpu=arm64

destino=.herramientas/node
if [ "$("$destino/bin/node" --version 2>/dev/null || true)" != "v$NODE" ]; then
  echo "1/3  Descargando el motor del estudio…"
  paquete="node-v$NODE-$so-$cpu.tar.gz"
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  bajar() { curl -fsSL --retry 3 "https://nodejs.org/dist/v$NODE/$1" -o "$tmp/$1"; }
  if ! bajar "$paquete" || ! bajar SHASUMS256.txt; then
    echo "No se pudo descargar. Revisa tu conexión a internet y vuelve a intentarlo."; exit 1
  fi
  esperado=$(awk -v f="$paquete" '$2 == f { print $1 }' "$tmp/SHASUMS256.txt")
  if command -v shasum >/dev/null; then real=$(shasum -a 256 "$tmp/$paquete"); else real=$(sha256sum "$tmp/$paquete"); fi
  if [ -z "$esperado" ] || [ "$esperado" != "${real%% *}" ]; then
    echo "La descarga llegó dañada. Vuelve a ejecutar el instalador."; exit 1
  fi
  rm -rf "$destino" && mkdir -p "$destino"
  tar -xzf "$tmp/$paquete" -C "$destino" --strip-components 1
fi
PATH="$PWD/$destino/bin:$PATH"; export PATH

echo "2/3  Instalando las herramientas de diseño…"
if ! npm ci --no-fund --no-audit --loglevel=error; then
  echo "No se pudieron instalar las herramientas. Revisa tu conexión y vuelve a intentarlo."; exit 1
fi
chmod +x estudio
echo "3/3  Preparando el estudio…"
exec node scripts/instalar.js "$@"
