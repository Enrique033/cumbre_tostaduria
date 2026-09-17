# =============================================================
#  CUMBRE · Descarga de imágenes de producto (por búsqueda)
# =============================================================
#  Complementa `fetch-images.ps1`. Para cada entrada resuelve una
#  foto REAL en Wikimedia Commons mediante búsqueda (sin depender
#  de títulos exactos), la descarga a public/img/products/ y
#  registra el crédito en public/img/CREDITS-products.md.
#
#  Uso:
#    powershell -ExecutionPolicy Bypass -File scripts/fetch-product-images.ps1
#    powershell -ExecutionPolicy Bypass -File scripts/fetch-product-images.ps1 -Width 1200 -Force
# =============================================================

param(
  [int] $Width = 900,
  [switch] $Force
)

$ErrorActionPreference = 'Continue'
$UA = 'CumbreTostaduriaDemo/1.0 (demo educativa; contacto hola@cumbre.demo)'
$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root 'public'

# local = ruta relativa a public/ · query = búsqueda en Commons
# pick = índice del resultado (0-based) · fallback = búsqueda de reserva
$entries = @(
  # — Galerías cortas de productos 001–013 ————————————————
  @{ local = 'img/products/cum-002-03.jpg'; query = 'cappuccino cup coffee'; pick = 0; fallback = 'coffee cup' },
  @{ local = 'img/products/cum-003-03.jpg'; query = 'coffee cup table morning'; pick = 0; fallback = 'coffee cup' },
  @{ local = 'img/products/cum-004-03.jpg'; query = 'coffee beans spoon'; pick = 0; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-005-02.jpg'; query = 'coffee cherries harvest'; pick = 1; fallback = 'coffee plant' },
  @{ local = 'img/products/cum-005-03.jpg'; query = 'dried coffee beans natural'; pick = 0; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-006-03.jpg'; query = 'pour over coffee brewing'; pick = 1; fallback = 'coffee brewing' },
  @{ local = 'img/products/cum-007-03.jpg'; query = 'french press coffee'; pick = 0; fallback = 'french press' },
  @{ local = 'img/products/cum-008-03.jpg'; query = 'pour over brewing kettle'; pick = 0; fallback = 'coffee dripper' },
  @{ local = 'img/products/cum-009-03.jpg'; query = 'coffee grinder'; pick = 1; fallback = 'coffee mill' },
  @{ local = 'img/products/cum-010-02.jpg'; query = 'kitchen scale'; pick = 3; fallback = 'digital scale' },
  @{ local = 'img/products/cum-010-03.jpg'; query = 'digital kitchen scale'; pick = 1; fallback = 'kitchen scale' },
  @{ local = 'img/products/cum-011-03.jpg'; query = 'coffee cupping'; pick = 3; fallback = 'coffee tasting' },
  @{ local = 'img/products/cum-012-03.jpg'; query = 'coffee brewing equipment'; pick = 0; fallback = 'coffee maker' },
  @{ local = 'img/products/cum-013-02.jpg'; query = 'coffee cupping'; pick = 2; fallback = 'coffee tasting' },
  @{ local = 'img/products/cum-013-03.jpg'; query = 'two coffee cups'; pick = 0; fallback = 'coffee cups' },

  # — 14 · Huánuco Honey ————————————————————————————
  @{ local = 'img/products/cum-014-01.jpg'; query = 'coffee beans bag'; pick = 0; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-014-02.jpg'; query = 'coffee cup wooden table'; pick = 0; fallback = 'coffee cup' },
  @{ local = 'img/products/cum-014-03.jpg'; query = 'coffee grounds'; pick = 0; fallback = 'ground coffee' },

  # — 15 · Puno Natural ———————————————————————————————
  @{ local = 'img/products/cum-015-01.jpg'; query = 'roasted coffee beans dark'; pick = 1; fallback = 'roasted coffee' },
  @{ local = 'img/products/cum-015-02.jpg'; query = 'coffee cherries red'; pick = 0; fallback = 'coffee cherries' },
  @{ local = 'img/products/cum-015-03.jpg'; query = 'coffee cup dark background'; pick = 0; fallback = 'coffee cup' },

  # — 16 · Piura Huancabamba ——————————————————————————
  @{ local = 'img/products/cum-016-01.jpg'; query = 'roasted coffee beans'; pick = 5; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-016-02.jpg'; query = 'coffee cup morning'; pick = 2; fallback = 'coffee cup' },
  @{ local = 'img/products/cum-016-03.jpg'; query = 'white coffee mug'; pick = 1; fallback = 'coffee mug' },

  # — 17 · Pasco Villa Rica Honey —————————————————————
  @{ local = 'img/products/cum-017-01.jpg'; query = 'coffee beans spoon'; pick = 2; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-017-02.jpg'; query = 'french press coffee'; pick = 2; fallback = 'french press' },
  @{ local = 'img/products/cum-017-03.jpg'; query = 'coffee beans macro'; pick = 1; fallback = 'coffee beans' },

  # — 18 · Cajamarca Jaén Reserva —————————————————————
  @{ local = 'img/products/cum-018-01.jpg'; query = 'coffee beans sack'; pick = 0; fallback = 'coffee sack' },
  @{ local = 'img/products/cum-018-02.jpg'; query = 'pourover coffee'; pick = 1; fallback = 'pour over coffee' },
  @{ local = 'img/products/cum-018-03.jpg'; query = 'ceramic coffee cup'; pick = 0; fallback = 'coffee cup' },

  # — 19 · Cusco Espresso Oscuro ——————————————————————
  @{ local = 'img/products/cum-019-01.jpg'; query = 'espresso machine brewing'; pick = 0; fallback = 'espresso machine' },
  @{ local = 'img/products/cum-019-02.jpg'; query = 'espresso cup'; pick = 1; fallback = 'espresso' },
  @{ local = 'img/products/cum-019-03.jpg'; query = 'dark roast coffee beans'; pick = 0; fallback = 'roasted coffee' },

  # — 20 · Amazonas Descafeinado ——————————————————————
  @{ local = 'img/products/cum-020-01.jpg'; query = 'coffee beans bowl'; pick = 3; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-020-02.jpg'; query = 'latte art cup'; pick = 1; fallback = 'latte' },
  @{ local = 'img/products/cum-020-03.jpg'; query = 'coffee bag'; pick = 1; fallback = 'coffee beans' },

  # — 21 · San Martín Honey ———————————————————————————
  @{ local = 'img/products/cum-021-01.jpg'; query = 'coffee beans pile'; pick = 1; fallback = 'coffee beans' },
  @{ local = 'img/products/cum-021-02.jpg'; query = 'coffee cup saucer'; pick = 1; fallback = 'coffee cup' },
  @{ local = 'img/products/cum-021-03.jpg'; query = 'coffee plantation'; pick = 0; fallback = 'coffee farm' },

  # — 22 · Chemex 6 tazas —————————————————————————————
  @{ local = 'img/products/cum-022-01.jpg'; query = 'chemex coffee maker'; pick = 1; fallback = 'chemex' },
  @{ local = 'img/products/cum-022-02.jpg'; query = 'chemex brewing'; pick = 0; fallback = 'chemex' },
  @{ local = 'img/products/cum-022-03.jpg'; query = 'chemex coffee'; pick = 2; fallback = 'chemex' },

  # — 23 · AeroPress ——————————————————————————————————
  @{ local = 'img/products/cum-023-01.jpg'; query = 'aeropress'; pick = 0; fallback = 'aero press coffee' },
  @{ local = 'img/products/cum-023-02.jpg'; query = 'aeropress brewing'; pick = 0; fallback = 'aeropress' },
  @{ local = 'img/products/cum-023-03.jpg'; query = 'aeropress coffee'; pick = 1; fallback = 'aeropress' },

  # — 24 · Moka 6 tazas ———————————————————————————————
  @{ local = 'img/products/cum-024-01.jpg'; query = 'moka pot'; pick = 1; fallback = 'moka' },
  @{ local = 'img/products/cum-024-02.jpg'; query = 'moka pot stove'; pick = 0; fallback = 'moka pot' },
  @{ local = 'img/products/cum-024-03.jpg'; query = 'moka coffee'; pick = 0; fallback = 'moka pot' },

  # — 25 · Molino eléctrico ———————————————————————————
  @{ local = 'img/products/cum-025-01.jpg'; query = 'coffee grinder electric'; pick = 0; fallback = 'coffee grinder' },
  @{ local = 'img/products/cum-025-02.jpg'; query = 'burr grinder'; pick = 0; fallback = 'coffee grinder' },
  @{ local = 'img/products/cum-025-03.jpg'; query = 'coffee grinder beans'; pick = 0; fallback = 'coffee grinder' },

  # — 26 · Jarra servidor 600 ml ——————————————————————
  @{ local = 'img/products/cum-026-01.jpg'; query = 'glass carafe coffee'; pick = 0; fallback = 'coffee carafe' },
  @{ local = 'img/products/cum-026-02.jpg'; query = 'coffee server glass'; pick = 0; fallback = 'coffee server' },
  @{ local = 'img/products/cum-026-03.jpg'; query = 'pouring coffee carafe'; pick = 0; fallback = 'coffee pour' },

  # — 27 · Filtros V60 —————————————————————————————————
  @{ local = 'img/products/cum-027-01.jpg'; query = 'paper coffee filter'; pick = 0; fallback = 'coffee filter' },
  @{ local = 'img/products/cum-027-02.jpg'; query = 'coffee filter dripper'; pick = 0; fallback = 'coffee dripper' },
  @{ local = 'img/products/cum-027-03.jpg'; query = 'coffee filter paper'; pick = 3; fallback = 'coffee filters' },

  # — 28 · Tetera cuello de ganso —————————————————————
  @{ local = 'img/products/cum-028-01.jpg'; query = 'gooseneck kettle'; pick = 0; fallback = 'kettle coffee' },
  @{ local = 'img/products/cum-028-02.jpg'; query = 'pour over kettle'; pick = 0; fallback = 'kettle' },
  @{ local = 'img/products/cum-028-03.jpg'; query = 'pouring hot water kettle'; pick = 1; fallback = 'kettle' },

  # — 29 · Kit Espresso en Casa ———————————————————————
  @{ local = 'img/products/cum-029-01.jpg'; query = 'espresso machine home'; pick = 0; fallback = 'espresso machine' },
  @{ local = 'img/products/cum-029-02.jpg'; query = 'portafilter espresso'; pick = 0; fallback = 'espresso machine' },
  @{ local = 'img/products/cum-029-03.jpg'; query = 'espresso shot'; pick = 1; fallback = 'espresso' },

  # — 30 · Kit Prensa Perfecta ————————————————————————
  @{ local = 'img/products/cum-030-01.jpg'; query = 'french press coffee maker'; pick = 0; fallback = 'french press' },
  @{ local = 'img/products/cum-030-02.jpg'; query = 'cafetiere coffee'; pick = 0; fallback = 'french press' },
  @{ local = 'img/products/cum-030-03.jpg'; query = 'coffee plunger'; pick = 0; fallback = 'french press' },

  # — 31 · Kit Cata 4 orígenes ————————————————————————
  @{ local = 'img/products/cum-031-01.jpg'; query = 'coffee cupping'; pick = 1; fallback = 'coffee tasting' },
  @{ local = 'img/products/cum-031-02.jpg'; query = 'coffee tasting'; pick = 0; fallback = 'coffee cupping' },
  @{ local = 'img/products/cum-031-03.jpg'; query = 'coffee cupping'; pick = 4; fallback = 'coffee tasting' },

  # — 32 · Suscripción 3 meses ————————————————————————
  @{ local = 'img/products/cum-032-01.jpg'; query = 'coffee gift box'; pick = 2; fallback = 'coffee package' },
  @{ local = 'img/products/cum-032-02.jpg'; query = 'coffee subscription'; pick = 0; fallback = 'coffee package' },
  @{ local = 'img/products/cum-032-03.jpg'; query = 'coffee beans package'; pick = 0; fallback = 'coffee bag' }
)

$searchCache = @{}
$used = New-Object 'System.Collections.Generic.HashSet[string]'

function Get-Candidates {
  param([string] $Query)

  if ($searchCache.ContainsKey($Query)) { return $searchCache[$Query] }

  $url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
         '&generator=search&gsrnamespace=6&gsrlimit=20' +
         '&gsrsearch=' + [uri]::EscapeDataString("filetype:bitmap $Query") +
         '&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&iiurlwidth=' + $Width

  $candidates = @()
  try {
    $data = Invoke-RestMethod -Uri $url -Headers @{ 'User-Agent' = $UA } -TimeoutSec 60
    if ($data.query -and $data.query.pages) {
      $pages = @($data.query.pages.PSObject.Properties.Value)
      foreach ($p in ($pages | Sort-Object { $_.index })) {
        $info = $p.imageinfo
        if (-not $info -or $info.Count -eq 0) { continue }
        $i = $info[0]
        if ($i.width -lt 500 -or $i.height -lt 400) { continue }
        if ($p.title -notmatch '\.(jpe?g)$') { continue }
        if (-not $i.thumburl) { continue }
        $meta = $i.extmetadata
        $license = if ($meta.LicenseShortName) { $meta.LicenseShortName.value } else { 'Ver página del archivo' }
        $author = if ($meta.Artist) { ($meta.Artist.value -replace '<[^>]+>', '').Trim() } else { 'Desconocido' }
        # Si la original es más pequeña que el ancho pedido no hay thumburl;
        # en ese caso se descarga el archivo original.
        $thumb = if ($i.thumburl) { $i.thumburl } else { $i.url }
        if (-not $thumb) { continue }
        $candidates += @{
          Title   = $p.title
          Thumb   = $thumb
          Page    = $i.descriptionurl
          License = $license
          Author  = $author
        }
      }
    }
  }
  catch {
    Write-Host "  ! búsqueda falló: $Query ($($_.Exception.Message))" -ForegroundColor Yellow
  }

  Start-Sleep -Milliseconds 350
  $searchCache[$Query] = $candidates
  return $candidates
}

Write-Host '· Resolviendo imágenes en Wikimedia Commons…' -ForegroundColor Cyan
$credits = @(
  '# Créditos de imágenes de producto',
  '',
  'Descargadas desde **Wikimedia Commons** con `scripts/fetch-product-images.ps1`',
  '(resolución 900 px). Consulta la página de origen antes de reutilizar.',
  ''
)

$ok = 0
$failed = @()

foreach ($e in $entries) {
  $target = Join-Path $publicDir $e.local
  if ((Test-Path $target) -and -not $Force) {
    Write-Host "· ya existe  $($e.local)" -ForegroundColor DarkGray
    $ok++
    continue
  }

  $candidates = Get-Candidates -Query $e.query
  if ($candidates.Count -eq 0 -and $e.fallback) {
    Write-Host "  · sin resultados, probando fallback: $($e.fallback)" -ForegroundColor DarkYellow
    $candidates = Get-Candidates -Query $e.fallback
  }

  if ($candidates.Count -eq 0) {
    $failed += "$($e.local)  <-  '$($e.query)' (sin candidatos)"
    continue
  }

  # Elige el pick; si ese archivo ya se usó, recorre hasta hallar uno libre.
  $idx = [Math]::Min($e.pick, $candidates.Count - 1)
  $chosen = $null
  for ($d = 0; $d -lt $candidates.Count; $d++) {
    $probe = ($idx + $d) % $candidates.Count
    if (-not $used.Contains($candidates[$probe].Title)) {
      $chosen = $candidates[$probe]
      break
    }
  }
  if (-not $chosen) { $chosen = $candidates[$idx] }  # reuso solo si no queda otra

  [void]$used.Add($chosen.Title)
  $dir = Split-Path -Parent $target
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

  try {
    Invoke-WebRequest -Uri $chosen.Thumb -OutFile $target -UseBasicParsing -TimeoutSec 90 `
      -Headers @{ 'User-Agent' = $UA }
    Write-Host "+ $($e.local)  <-  $($chosen.Title)" -ForegroundColor Green
  }
  catch {
    $failed += "$($e.local)  <-  $($chosen.Thumb) ($($_.Exception.Message))"
    continue
  }

  $ok++
  $credits += "- **$($e.local)** -- [$($chosen.Title)]($($chosen.Page)) - $($chosen.License) - $($chosen.Author)"
}

$creditsPath = Join-Path $publicDir 'img/CREDITS-products.md'
[System.IO.File]::WriteAllText($creditsPath, ($credits -join "`n"), (New-Object System.Text.UTF8Encoding($false)))

Write-Host ''
Write-Host "Listo: $ok/$($entries.Count) imágenes en public/img/products/." -ForegroundColor Cyan
Write-Host 'Créditos: public/img/CREDITS-products.md'

if ($failed.Count -gt 0) {
  Write-Host ''
  Write-Host 'Incidencias:' -ForegroundColor Yellow
  $failed | ForEach-Object { Write-Host "  - $_" -ForegroundColor Yellow }
  exit 1
}