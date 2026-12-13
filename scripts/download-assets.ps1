$ErrorActionPreference = 'Stop'
$assetDirectory = Join-Path $PSScriptRoot '../public/images'
New-Item -ItemType Directory -Force -Path $assetDirectory | Out-Null
$appIds = '2246340','1086940','1245620','2358720','2669320','1091500','1174180','990080','292030','949230','1145360'
foreach ($appId in $appIds) {
 foreach ($kind in 'library_600x900_2x','library_hero') {
  $target = Join-Path $assetDirectory "$appId-$kind.jpg"
  Invoke-WebRequest -Uri "https://cdn.akamai.steamstatic.com/steam/apps/$appId/$kind.jpg" -OutFile $target
 }
}
$fontDirectory = Join-Path $PSScriptRoot '../public/fonts'
New-Item -ItemType Directory -Force -Path $fontDirectory | Out-Null
$fontCss = (Invoke-WebRequest -Uri 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800&display=swap' -UserAgent 'Mozilla/5.0').Content
$fontUrls = [regex]::Matches($fontCss,'https://[^)\s]+') | ForEach-Object { $_.Value } | Select-Object -Unique
$fontIndex = 0
foreach ($fontUrl in $fontUrls) {
 $name = "noto-thai-$fontIndex.woff2"
 Invoke-WebRequest -Uri $fontUrl -OutFile (Join-Path $fontDirectory $name)
 $fontCss = $fontCss.Replace($fontUrl,"/fonts/$name")
 $fontIndex++
}
Set-Content -LiteralPath (Join-Path $fontDirectory 'fonts.css') -Value $fontCss
Write-Output 'Downloaded game artwork and fonts.'
