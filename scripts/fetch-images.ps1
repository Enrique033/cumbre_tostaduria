# =============================================================
#  CUMBRE · Tostaduría — Descarga de imágenes de demostración
# =============================================================
#
#  Descarga las imágenes del catálogo desde Wikimedia Commons
#  a `public/img/...` y genera `public/img/CREDITS.md` con la
#  atribución correspondiente (la mayoría son CC BY-SA / CC0).
#
#  Uso:
#    powershell -ExecutionPolicy Bypass -File scripts/fetch-images.ps1
#    powershell -ExecutionPolicy Bypass -File scripts/fetch-images.ps1 -Width 1200 -Force
#
#  Requiere conexión a internet. No borra archivos existentes
#  que no estén en el mapa.
# =============================================================

param(
  [int] $Width = 900,
  [switch] $Force
)

$ErrorActionPreference = 'Stop'

$UA = 'CumbreTostaduriaDemo/1.0 (demo educativa; contacto hola@cumbre.demo)'
$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root 'public'

# local = ruta relativa dentro de public/ · title = archivo en Wikimedia Commons
$map = @(
  # — Editorial ————————————————————————————————
  @{ local = 'img/editorial/hero-desktop.jpg'; title = 'File:Chemex brew at Second Shot Coffee (27735284615).jpg' },
  @{ local = 'img/editorial/hero-mobile.jpg'; title = 'File:Tasty Coffee pourover V60 bloom 2025.jpg' },
  @{ local = 'img/editorial/finca.jpg'; title = 'File:Freshly harvested coffee cherries.jpg' },
  @{ local = 'img/editorial/tueste.jpg'; title = 'File:Coffee roasting machine at Cúcuta, Colombia.jpg' },
  @{ local = 'img/editorial/cata.jpg'; title = 'File:Coffee Cupping-2.jpg' },
  @{ local = 'og-image.jpg'; title = 'File:Barista prepares espresso at coffee shop.jpg' },

  # — Categorías ————————————————————————————————
  @{ local = 'img/editorial/categorias/cafe.jpg'; title = 'File:Roasted coffee beans in white bowl.png' },
  @{ local = 'img/editorial/categorias/equipos.jpg'; title = 'File:Chemex coffeemaker with filter.jpg' },
  @{ local = 'img/editorial/categorias/accesorios.jpg'; title = 'File:Coffee Mug on table with creamer.jpg' },
  @{ local = 'img/editorial/categorias/kits.jpg'; title = 'File:Coffee, Chemex, and book (Unsplash).jpg' }
)

$map += @(
  # — Productos ————————————————————————————————
  @{ local = 'img/products/cum-001-01.jpg'; title = 'File:A bag of coffee J1.jpg' },
  @{ local = 'img/products/cum-001-02.jpg'; title = 'File:Coarsely grounded coffee beans in white bowl with intact roasted bean.png' },
  @{ local = 'img/products/cum-001-03.jpg'; title = 'File:Coffee pour over using Hario cone.jpg' },

  @{ local = 'img/products/cum-002-01.jpg'; title = 'File:Union Hand-Roasted Coffee - Coffee Bag.jpg' },
  @{ local = 'img/products/cum-002-02.jpg'; title = 'File:Cup of espresso 02.jpg' },

  @{ local = 'img/products/cum-003-01.jpg'; title = 'File:Try-Me Coffee New Orleans - 1 pound of Guatemala Antigua freshly roasted.jpg' },
  @{ local = 'img/products/cum-003-02.jpg'; title = 'File:Espresso Coffee 01.jpg' },

  @{ local = 'img/products/cum-004-01.jpg'; title = 'File:Espresso-roasted coffee beans.jpg' },
  @{ local = 'img/products/cum-004-02.jpg'; title = 'File:Gray espresso cup with amaretto.jpg' },

  @{ local = 'img/products/cum-005-01.jpg'; title = 'File:Coffee cherries on bush at Fairview Estate, Kiambu, KE.jpg' },

  @{ local = 'img/products/cum-006-01.jpg'; title = 'File:Roasted coffee beans.jpg' },
  @{ local = 'img/products/cum-006-02.jpg'; title = 'File:French press cafetiere with coffee on Coffee Right in Brno, Brno-City District.jpg' },

  @{ local = 'img/products/cum-007-01.jpg'; title = 'File:Stainless steel french press.png' },
  @{ local = 'img/products/cum-007-02.jpg'; title = 'File:Coffee press with coffee.jpg' },

  @{ local = 'img/products/cum-008-01.jpg'; title = 'File:Hario V60 dripper (30519007832).jpg' },
  @{ local = 'img/products/cum-008-02.jpg'; title = 'File:Manual Brew V60.jpg' },

  @{ local = 'img/products/cum-009-01.jpg'; title = 'File:Coffee burr grinder.jpg' },
  @{ local = 'img/products/cum-009-02.jpg'; title = 'File:Coffee grinder mechanism.jpg' },

  @{ local = 'img/products/cum-010-01.jpg'; title = 'File:Coffee scale (balança de café).jpg' },

  @{ local = 'img/products/cum-011-01.jpg'; title = 'File:Coffee cups.jpg' },
  @{ local = 'img/products/cum-011-02.jpg'; title = 'File:Tray with espresso cups.jpg' },

  @{ local = 'img/products/cum-012-01.jpg'; title = 'File:Manual drip (pour-over) coffee.jpg' },
  @{ local = 'img/products/cum-012-02.jpg'; title = 'File:Drip filter coffee Before pouring water.jpg' },

  @{ local = 'img/products/cum-013-01.jpg'; title = 'File:Coffee Cupping-1.jpg' }
)

function Get-ThumbUrls {
  param([string[]] $Titles)

  $result = @{}

  # La API admite 50 títulos por llamada.
  for ($i = 0; $i -lt $Titles.Count; $i += 40) {
    $end = [Math]::Min($i + 39, $Titles.Count - 1)
    $chunk = $Titles[$i..$end]
    $joined = $chunk -join '|'
    $url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo' +
           '&iiprop=url|extmetadata&iiurlwidth=' + $Width +
           '&titles=' + [uri]::EscapeDataString($joined)

    $data = Invoke-RestMethod -Uri $url -Headers @{ 'User-Agent' = $UA } -TimeoutSec 60

    foreach ($page in $data.query.pages.PSObject.Properties.Value) {
      $info = $page.imageinfo
      if (-not $info -or $info.Count -eq 0) { continue }

      $key = $page.title.Replace('_', ' ').Trim()
      $meta = $info[0].extmetadata

      $license = 'Ver página del archivo'
      if ($meta.LicenseShortName) { $license = $meta.LicenseShortName.value }

      $author = 'Desconocido'
      if ($meta.Artist) { $author = ($meta.Artist.value -replace '<[^>]+>', '').Trim() }

      $result[$key] = @{
        ThumbUrl = $info[0].thumburl
        PageUrl  = $info[0].descriptionurl
        License  = $license
        Author   = $author
      }
    }

    Start-Sleep -Milliseconds 500
  }

  return $result
}

Write-Host '· Consultando Wikimedia Commons…' -ForegroundColor Cyan
$titles = @($map | ForEach-Object { $_.title })
$lookup = Get-ThumbUrls -Titles $titles

$credits = @(
  '# Créditos de imágenes',
  '',
  'Las fotografías de esta demo se descargaron desde **Wikimedia Commons** con',
  '`scripts/fetch-images.ps1`. Cada archivo conserva su licencia original: consulta',
  'la página de origen antes de reutilizarlo en un proyecto real.',
  ''
)

$ok = 0
$failed = @()

foreach ($item in $map) {
  $key = $item.title.Replace('_', ' ').Trim()
  $entry = $lookup[$key]

  if (-not $entry -or -not $entry.ThumbUrl) {
    $failed += "$($item.local)  <-  $($item.title) (no encontrado en la API)"
    continue
  }

  $target = Join-Path $publicDir $item.local
  $dir = Split-Path -Parent $target
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

  if ((Test-Path $target) -and -not $Force) {
    Write-Host "· ya existe  $($item.local)" -ForegroundColor DarkGray
  }
  else {
    try {
      Invoke-WebRequest -Uri $entry.ThumbUrl -OutFile $target -UseBasicParsing -TimeoutSec 60 `
        -Headers @{ 'User-Agent' = $UA }
      Write-Host "+ $($item.local)" -ForegroundColor Green
    }
    catch {
      $failed += "$($item.local)  <-  $($entry.ThumbUrl) ($($_.Exception.Message))"
      continue
    }
  }

  $ok++
  $credits += "- **$($item.local)** — [$($item.title)]($($entry.PageUrl)) · $($entry.License) · $($entry.Author)"
}

$creditsPath = Join-Path $publicDir 'img/CREDITS.md'
[System.IO.File]::WriteAllText($creditsPath, ($credits -join "`n"), (New-Object System.Text.UTF8Encoding($false)))

Write-Host ''
Write-Host "Listo: $ok imágenes en public/." -ForegroundColor Cyan
Write-Host 'Créditos: public/img/CREDITS.md'

if ($failed.Count -gt 0) {
  Write-Host ''
  Write-Host 'Incidencias:' -ForegroundColor Yellow
  $failed | ForEach-Object { Write-Host "  - $_" -ForegroundColor Yellow }
  exit 1
}
