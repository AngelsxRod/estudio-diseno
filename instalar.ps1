# Instalador para Windows. Todo queda dentro de esta carpeta: no pide permisos de administrador.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8
Set-Location -LiteralPath $PSScriptRoot
$version = '26.15.1'

function Salir($mensaje) { Write-Host "`n  $mensaje" -ForegroundColor Red; exit 1 }

Write-Host "`n  Estudio de diseño: instalación`n  Tarda unos minutos. No cierres esta ventana.`n"
if (-not [Environment]::Is64BitOperatingSystem) { Salir 'Se necesita un Windows de 64 bits.' }

$destino = Join-Path $PSScriptRoot '.herramientas\node'
$node = Join-Path $destino 'node.exe'
$actual = if (Test-Path -LiteralPath $node) { & $node --version } else { '' }
if ($actual -ne "v$version") {
  Write-Host '1/3  Descargando el motor del estudio…'
  # La versión x64 también funciona en Windows con ARM
  $nombre = "node-v$version-win-x64"
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid())
  New-Item -ItemType Directory $tmp | Out-Null
  try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $zip = Join-Path $tmp "$nombre.zip"
    try {
      Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/v$version/$nombre.zip" -OutFile $zip
      Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/v$version/SHASUMS256.txt" -OutFile "$tmp\sumas.txt"
    } catch { Salir 'No se pudo descargar. Revisa tu conexión a internet y vuelve a intentarlo.' }
    $esperado = (Select-String -LiteralPath "$tmp\sumas.txt" -SimpleMatch "  $nombre.zip").Line -split ' ' | Select-Object -First 1
    if (-not $esperado -or (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash -ne $esperado) {
      Salir 'La descarga llegó dañada. Vuelve a ejecutar el instalador.'
    }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [IO.Compression.ZipFile]::ExtractToDirectory($zip, $tmp)
    if (Test-Path -LiteralPath $destino) { Remove-Item -LiteralPath $destino -Recurse -Force }
    New-Item -ItemType Directory -Force (Split-Path $destino) | Out-Null
    Copy-Item -LiteralPath (Join-Path $tmp $nombre) -Destination $destino -Recurse
  } finally { Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue }
}
$env:Path = "$destino;$env:Path"

Write-Host '2/3  Instalando las herramientas de diseño…'
& "$destino\npm.cmd" ci --no-fund --no-audit --loglevel=error
if ($LASTEXITCODE) { Salir 'No se pudieron instalar las herramientas. Revisa tu conexión y vuelve a intentarlo.' }
Write-Host '3/3  Preparando el estudio…'
& $node scripts/instalar.js @args
exit $LASTEXITCODE
