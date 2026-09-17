# Genera favicon-32x32.png y apple-touch-icon.png desde el diseño del favicon.svg
# (mismo logo: montana crema + banda sol de la bandera + fondo verde bosque)
Add-Type -AssemblyName System.Drawing

function New-CumbreIcon {
  param([int]$Size, [string]$OutPath)

  $bmp = New-Object System.Drawing.Bitmap($Size, $Size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)

  $k = $Size / 64.0

  # Fondo con esquinas redondeadas (rx=14)
  $r = 14 * $k
  $d = 2 * $r
  $bgPath = New-Object System.Drawing.Drawing2D.GraphicsPath
  $bgPath.AddArc(0, 0, $d, $d, 180, 90)
  $bgPath.AddArc($Size - $d, 0, $d, $d, 270, 90)
  $bgPath.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
  $bgPath.AddArc(0, $Size - $d, $d, $d, 90, 90)
  $bgPath.CloseFigure()
  $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 42, 58, 51))
  $g.FillPath($bgBrush, $bgPath)

  # Montana (crema)
  $pts = @(
    (New-Object System.Drawing.PointF((12 * $k), (43 * $k))),
    (New-Object System.Drawing.PointF((26 * $k), (19 * $k))),
    (New-Object System.Drawing.PointF((34 * $k), (32 * $k))),
    (New-Object System.Drawing.PointF((40 * $k), (24 * $k))),
    (New-Object System.Drawing.PointF((52 * $k), (43 * $k)))
  )
  $cream = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 247, 245, 241))
  $g.FillPolygon($cream, $pts)

  # Banda (naranja) - pill horizontal
  $bx = 20 * $k; $by = 49 * $k; $bw = 24 * $k; $bh = 8 * $k
  $bandPath = New-Object System.Drawing.Drawing2D.GraphicsPath
  $bandPath.AddArc($bx, $by, $bh, $bh, 90, 180)
  $bandPath.AddArc($bx + $bw - $bh, $by, $bh, $bh, 270, 180)
  $bandPath.CloseFigure()
  $orange = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 192, 86, 33))
  $g.FillPath($orange, $bandPath)

  # Sol (circulo naranja)
  $g.FillEllipse($orange, [float](41 * $k), [float](11 * $k), [float](10 * $k), [float](10 * $k))

  $g.Dispose()
  $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Host "OK $OutPath"
}

New-CumbreIcon -Size 32 -OutPath (Join-Path $PSScriptRoot '..\public\favicon-32x32.png')
New-CumbreIcon -Size 180 -OutPath (Join-Path $PSScriptRoot '..\public\apple-touch-icon.png')