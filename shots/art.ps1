Add-Type -AssemblyName System.Drawing
function Show-Art($path, $cols) {
  $bmp = [System.Drawing.Bitmap]::FromFile((Resolve-Path $path))
  $rows = [math]::Max(1, [math]::Round($cols * $bmp.Height / $bmp.Width * 0.5))
  "--- $path ($($bmp.Width)x$($bmp.Height)) as $cols x $rows ---"
  $chars = ' .:-=+*#%@'
  for ($row = 0; $row -lt $rows; $row++) {
    $line = ''
    for ($col = 0; $col -lt $cols; $col++) {
      $x0 = [int]($col * $bmp.Width / $cols); $x1 = [int](($col+1) * $bmp.Width / $cols) - 1
      $y0 = [int]($row * $bmp.Height / $rows); $y1 = [int](($row+1) * $bmp.Height / $rows) - 1
      $sum = 0; $n = 0; $alpha = 0
      for ($y = $y0; $y -le $y1; $y += 2) { for ($x = $x0; $x -le $x1; $x += 2) {
        $c = $bmp.GetPixel($x, $y); $alpha += $c.A
        $lum = (0.299*$c.R + 0.587*$c.G + 0.114*$c.B)
        $sum += (255 - $lum) * ($c.A / 255.0); $n++
      } }
      $v = if ($n -gt 0) { $sum / $n } else { 0 }
      $avgA = if ($n -gt 0) { $alpha / $n } else { 0 }
      if ($avgA -lt 20) { $line += ' ' } else {
        $idx = [math]::Min($chars.Length - 1, [int]($v / 255 * ($chars.Length - 1) + 0.5))
        $line += $chars[$idx]
      }
    }
    $line
  }
  $bmp.Dispose()
}
Show-Art 'assets\easy-school-logo.png' 96
Show-Art 'assets\easy-school-app-icon.png' 48
