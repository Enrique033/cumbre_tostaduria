# =============================================================
#  Migración: galerías propias para productos cum-014..cum-032
# =============================================================
#  Reescribe el array `images` de cada producto con sus fotos
#  propias (-01/-02/-03) y alts fieles a lo descargado.
#  Requiere UTF-8 con BOM (se auto-convierte si hace falta).
# =============================================================

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$path = Join-Path $root 'src/data/products.ts'

# Asegura que el script se interprete como UTF-8 (PS 5.1)
$raw = [IO.File]::ReadAllText($PSCommandPath, [Text.Encoding]::UTF8)
if (-not $raw.StartsWith([char]0xFEFF)) {
  [IO.File]::WriteAllText($PSCommandPath, $raw, (New-Object Text.UTF8Encoding($true)))
}

$text = [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8)

$alts = @{
  'cum-014' = @('Granos de café Huánuco Honey', 'Taza de café con libro en mesa de madera', 'Café molido listo para preparar')
  'cum-015' = @('Granos tostados Puno Sandia', 'Cerezas de café en la mano', 'Capuchino con chocolate · Puno Sandia')
  'cum-016' = @('Granos tostados de Huancabamba', 'Taza de café al amanecer', 'Taza de café Piura Huancabamba')
  'cum-017' = @('Granos con cuchara de madera · Pasco', 'Prensa francesa con Pasco Honey', 'Macro de granos Villa Rica')
  'cum-018' = @('Granos de café Jaén Reserva', 'Café de goteo · Jaén Reserva', 'Tazas con Cajamarca Jaén')
  'cum-019' = @('Grupo de erogación de máquina espresso', 'Espresso en taza con fondo desenfocado', 'Granos de tueste oscuro Quillabamba')
  'cum-020' = @('Granos en tazón · Descafeinado Amazonas', 'Latte con arte · Descafeinado', 'Bolsa de Descafeinado Amazonas')
  'cum-021' = @('Granos San Martín Moyobamba', 'Taza con plato · Moyobamba Honey', 'Camino entre cafetales')
  'cum-022' = @('Diseño original de Peter Schlumbohm (1941)', 'Chemex clásica en la barra', 'Chemex preparada junto a un libro')
  'cum-023' = @('AeroPress en preparación', 'AeroPress en método invertido', 'Piezas de la AeroPress')
  'cum-024' = @('Moka italiana · detalle', 'Moka italiana en la cocina', 'Café de moka recién hecho')
  'cum-025' = @('Molino eléctrico en la barra', 'Mecanismo de molienda cónico', 'Molinillo de café con muelas')
  'cum-026' = @('Graduaciones de la jarra servidora', 'Jarra servidora en la cafetería', 'Molienda tradicional del café')
  'cum-027' = @('Filtros de papel V60 02', 'Goteo tras verter el agua', 'Pila de filtros de papel')
  'cum-028' = @('Tetera de hierro fundido', 'Tetera dorada de acero', 'Vertiendo agua a 92 °C')
  'cum-029' = @('Máquina espresso doméstica', 'Tamper de acero para espresso', 'Shot de espresso recién extraído')
  'cum-030' = @('Prensa francesa con café recién hecho', 'Prensa francesa servida en taza', 'Prensa francesa lista para servir')
  'cum-031' = @('Mesa de cata en la tostaduría', 'Sala de cata y tostado', 'Catas en paralelo de 4 orígenes')
  'cum-032' = @('Caja de regalo del plan de suscripción', 'Flat white incluido en el plan', 'Paquete de café del plan')
}

$changed = 0
foreach ($id in $alts.Keys) {
  $startMarker = "id: '$id',"
  $start = $text.IndexOf($startMarker, [StringComparison]::Ordinal)
  if ($start -lt 0) { Write-Host "no encontrado: $id" -ForegroundColor Yellow; continue }
  $next = $text.IndexOf("id: 'cum-", $start + $startMarker.Length, [StringComparison]::Ordinal)
  if ($next -lt 0) { $next = $text.Length }
  $chunk = $text.Substring($start, $next - $start)

  $num = [int]$id.Substring(4)
  $block = "images: [`n      {{ src: '/img/products/cum-{0:D3}-01.jpg', alt: '{1}' }},`n      {{ src: '/img/products/cum-{0:D3}-02.jpg', alt: '{2}' }},`n      {{ src: '/img/products/cum-{0:D3}-03.jpg', alt: '{3}' }},`n    ]," -f $num, $alts[$id][0], $alts[$id][1], $alts[$id][2]

  $pattern = 'images: \[[\s\S]*?\],'
  if ([regex]::Matches($chunk, $pattern).Count -ne 1) {
    Write-Host "bloque ambiguo en $id (se omite)" -ForegroundColor Yellow
    continue
  }
  $new = [regex]::Replace($chunk, $pattern, $block)
  $text = $text.Substring(0, $start) + $new + $text.Substring($next)
  $changed++
}

[IO.File]::WriteAllText($path, $text, (New-Object Text.UTF8Encoding($false)))
Write-Host "productos migrados: $changed" -ForegroundColor Green