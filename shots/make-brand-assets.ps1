Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System;
using System.Drawing;
public class ImgTools {
  public static Rectangle AlphaBounds(string path, int fromY, int toY) {
    using (var bmp = new Bitmap(path)) {
      int minX = bmp.Width, minY = bmp.Height, maxX = -1, maxY = -1;
      for (int y = Math.Max(0, fromY); y < Math.Min(toY, bmp.Height); y++) {
        for (int x = 0; x < bmp.Width; x++) {
          if (bmp.GetPixel(x, y).A > 16) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0) return Rectangle.Empty;
      return Rectangle.FromLTRB(minX, minY, maxX + 1, maxY + 1);
    }
  }
  public static void Crop(string src, string dest, Rectangle r) {
    using (var bmp = new Bitmap(src)) {
      using (var crop = bmp.Clone(r, bmp.PixelFormat)) {
        crop.Save(dest, System.Drawing.Imaging.ImageFormat.Png);
      }
    }
  }
}
"@

$src = (Resolve-Path 'assets\easy-school-logo.png').Path
$mark = [ImgTools]::AlphaBounds($src, 0, 500)
$word = [ImgTools]::AlphaBounds($src, 500, 748)
"mark: $($mark.X),$($mark.Y) $($mark.Width)x$($mark.Height)"
"word: $($word.X),$($word.Y) $($word.Width)x$($word.Height)"
New-Item -ItemType Directory -Path public\brand -Force | Out-Null
[ImgTools]::Crop($src, (Join-Path (Get-Location) 'public\brand\easy-school-mark.png'), $mark)
[ImgTools]::Crop($src, (Join-Path (Get-Location) 'public\brand\easy-school-wordmark.png'), $word)
Copy-Item 'assets\easy-school-logo.png' 'public\brand\easy-school-logo.png' -Force
Copy-Item 'assets\easy-school-app-icon.png' 'public\brand\easy-school-app-icon.png' -Force
Copy-Item 'assets\icon.png' 'public\brand\easy-school-icon-1024.png' -Force
Copy-Item 'assets\easy-school-app-icon.png' 'app\icon.png' -Force
Copy-Item 'assets\icon.png' 'app\apple-icon.png' -Force
Remove-Item 'app\icon.svg' -Force
Get-ChildItem public\brand, app\icon.png, app\apple-icon.png | Select-Object FullName, Length
