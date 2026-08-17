# Génère les déclinaisons du logo DMC à partir du fichier source.
# Usage : powershell -ExecutionPolicy Bypass -File brand-assets.ps1
Add-Type -AssemblyName System.Drawing

$src    = "C:\Users\zenbook\Downloads\Black and White Minimalist Monogram Personal Logo.png"
$outDir = "c:\Users\zenbook\Desktop\Dougaz\brand"
New-Item -ItemType Directory -Force $outDir | Out-Null
New-Item -ItemType Directory -Force "$outDir\source" | Out-Null
Copy-Item $src "$outDir\source\logo-dmc-original-4000.png" -Force
$srcV2 = "C:\Users\zenbook\Downloads\Black and White Minimalist Monogram Personal Logo (1).png"
if(Test-Path $srcV2){ Copy-Item $srcV2 "$outDir\source\logo-dmc-variante-degrade-4000.png" -Force }

$bmp  = [System.Drawing.Bitmap]::FromFile($src)
$W = $bmp.Width; $H = $bmp.Height
$rect = New-Object System.Drawing.Rectangle 0,0,$W,$H
$data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bytes = New-Object byte[] ($data.Stride * $H)
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)
$stride = $data.Stride
$bmp.UnlockBits($data)

# --- Bounding box (encre = alpha > 24) ---
$colHas = New-Object bool[] $W
$rowHas = New-Object bool[] $H
for($y=0; $y -lt $H; $y++){
  $row = $y * $stride
  for($x=0; $x -lt $W; $x++){
    if($bytes[$row + $x*4 + 3] -gt 24){ $colHas[$x] = $true; $rowHas[$y] = $true }
  }
}
$minX = 0; while(-not $colHas[$minX]){ $minX++ }
$maxX = $W-1; while(-not $colHas[$maxX]){ $maxX-- }
$minY = 0; while(-not $rowHas[$minY]){ $minY++ }
$maxY = $H-1; while(-not $rowHas[$maxY]){ $maxY-- }
Write-Output "Bloc visuel : $minX..$maxX x $minY..$maxY  ($($maxX-$minX+1) x $($maxY-$minY+1))"

# --- Isolation du monogramme (le cercle) ---
# Detection geometrique : le sommet du cercle donne son centre, sa hauteur donne son diametre.
# Une detection par "espace vide entre les lettres" ne marche pas ici : le cercle touche le "m",
# et le premier vrai espace se trouve avant le point final.
$xa = $W; $xb = 0
for($y=$minY; $y -lt [Math]::Min($minY+8, $H); $y++){
  $r = $y * $stride
  for($x=0; $x -lt $W; $x++){
    if($bytes[$r + $x*4 + 3] -gt 24){ if($x -lt $xa){$xa=$x}; if($x -gt $xb){$xb=$x} }
  }
}
$centerX  = [int](($xa + $xb) / 2)
$markMaxX = $centerX + [int](($maxY - $minY + 1) / 2)
Write-Output "Monogramme (cercle) : $minX..$markMaxX  (centre x=$centerX)"

# --- Version "knockout" : le blanc opaque devient transparent ---
# Necessaire car la contreforme du D est blanche : sans ca, le logo ne fonctionne que sur fond blanc.
$knock = New-Object System.Drawing.Bitmap $W, $H, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$kd = $knock.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$kb = New-Object byte[] ($kd.Stride * $H)
for($i=0; $i -lt $bytes.Length; $i+=4){
  $b=$bytes[$i]; $g=$bytes[$i+1]; $r=$bytes[$i+2]; $a=$bytes[$i+3]
  if($a -gt 0 -and $r -gt 238 -and $g -gt 238 -and $b -gt 238){ $a = 0 }
  $kb[$i]=$b; $kb[$i+1]=$g; $kb[$i+2]=$r; $kb[$i+3]=$a
}
[System.Runtime.InteropServices.Marshal]::Copy($kb, 0, $kd.Scan0, $kb.Length)
$knock.UnlockBits($kd)

function Save-Crop {
  param($srcBmp, $x, $y, $w, $h, $targetW, $path, $tint, $padRatio, $square)
  $crop = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($crop)
  $g.DrawImage($srcBmp, (New-Object System.Drawing.Rectangle 0,0,$w,$h), $x, $y, $w, $h, [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()

  if($tint){
    $r2 = New-Object System.Drawing.Rectangle 0,0,$w,$h
    $d2 = $crop.LockBits($r2, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $b2 = New-Object byte[] ($d2.Stride * $h)
    [System.Runtime.InteropServices.Marshal]::Copy($d2.Scan0, $b2, 0, $b2.Length)
    $tr = [Convert]::ToInt32($tint.Substring(1,2),16)
    $tg = [Convert]::ToInt32($tint.Substring(3,2),16)
    $tb = [Convert]::ToInt32($tint.Substring(5,2),16)
    for($i=0; $i -lt $b2.Length; $i+=4){
      if($b2[$i+3] -gt 0){ $b2[$i]=$tb; $b2[$i+1]=$tg; $b2[$i+2]=$tr }
    }
    [System.Runtime.InteropServices.Marshal]::Copy($b2, 0, $d2.Scan0, $b2.Length)
    $crop.UnlockBits($d2)
  }

  $pad = [int]($targetW * $padRatio)
  $inner = $targetW - 2*$pad
  $scale = $inner / $w
  $newH  = [int]($h * $scale)
  $canvasH = if($square){ $targetW } else { $newH + 2*$pad }
  $out = New-Object System.Drawing.Bitmap $targetW, $canvasH, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $go = [System.Drawing.Graphics]::FromImage($out)
  $go.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $go.SmoothingMode     = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $go.PixelOffsetMode   = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $offY = [int](($canvasH - $newH)/2)
  $go.DrawImage($crop, $pad, $offY, $inner, $newH)
  $go.Dispose()
  $out.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Output ("  -> " + (Split-Path $path -Leaf) + "  ($targetW x $canvasH)")
  $out.Dispose(); $crop.Dispose()
}

$fw = $maxX - $minX + 1
$fh = $maxY - $minY + 1
$mw = $markMaxX - $minX + 1

Write-Output "`nLockup complet (contreforme blanche - a poser sur fond blanc) :"
Save-Crop $bmp   $minX $minY $fw $fh 1600 "$outDir\logo-dmc.png"          $null     0.02 $false
Save-Crop $bmp   $minX $minY $fw $fh  800 "$outDir\logo-dmc@1x.png"       $null     0.02 $false
Write-Output "`nLockup knockout (contreforme transparente - tout fond) :"
Save-Crop $knock $minX $minY $fw $fh 1600 "$outDir\logo-dmc-knockout.png" $null     0.02 $false
Save-Crop $knock $minX $minY $fw $fh 1600 "$outDir\logo-dmc-blanc.png"    "#FFFFFF" 0.02 $false
Save-Crop $knock $minX $minY $fw $fh 1600 "$outDir\logo-dmc-ink.png"      "#0B2239" 0.02 $false

Write-Output "`nMonogramme seul (favicon / avatar) :"
Save-Crop $bmp   $minX $minY $mw $fh 512 "$outDir\mark-dmc-512.png"    $null     0.06 $true
Save-Crop $bmp   $minX $minY $mw $fh 180 "$outDir\favicon-180.png"     $null     0.06 $true
Save-Crop $bmp   $minX $minY $mw $fh  32 "$outDir\favicon-32.png"      $null     0.04 $true
Save-Crop $bmp   $minX $minY $mw $fh  16 "$outDir\favicon-16.png"      $null     0.00 $true
Save-Crop $knock $minX $minY $mw $fh 512 "$outDir\mark-dmc-blanc.png"  "#FFFFFF" 0.06 $true

$bmp.Dispose(); $knock.Dispose()
Write-Output "`nTermine."
