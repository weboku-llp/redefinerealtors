$ErrorActionPreference = "Continue"

$root = (Get-Location).Path
$dest = Join-Path $root "public\images\properties\omaxe"
New-Item -ItemType Directory -Force -Path $dest | Out-Null

$assets = @(
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/02/6a329db10e926_omaxe-center-point-tower-image.jpg"; Name = "hero.jpg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/Lower-Ground-Floor.jpg"; Name = "lower-ground-floor.jpg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/03-Second-Floor_500_page-0001.jpg"; Name = "second-floor-plan.jpg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/04-Third-Floor_page-0001.jpg"; Name = "third-floor-plan.jpg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2025/09/redefine-logo.svg"; Name = "redefine-logo.svg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2025/10/redefine-logo-white.svg"; Name = "redefine-logo-white.svg" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/WhatsApp-Video-2026-08-17-at-17.41.22-1.mp4"; Name = "WhatsApp-Video-2026-08-17-at-17.41.22-1.mp4" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/WhatsApp-Video-2026-08-17-at-17.41.22-2.mp4"; Name = "WhatsApp-Video-2026-08-17-at-17.41.22-2.mp4" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/WhatsApp-Video-2026-08-17-at-17.41.22.mp4"; Name = "WhatsApp-Video-2026-08-17-at-17.41.22.mp4" },
    @{ Url = "https://redefinerealtors.com/wp-content/uploads/2026/08/WhatsApp-Video-2026-08-17-at-17.41.23.mp4"; Name = "WhatsApp-Video-2026-08-17-at-17.41.23.mp4" }
)

foreach ($asset in $assets) {
    $target = Join-Path $dest $asset.Name
    if (Test-Path $target) {
        Write-Host "Already exists: $($asset.Name)" -ForegroundColor Yellow
        continue
    }

    try {
        Write-Host "Downloading $($asset.Name) ..."
        Invoke-WebRequest -Uri $asset.Url -OutFile $target -UseBasicParsing
        Write-Host "Downloaded: $($asset.Name)" -ForegroundColor Green
    }
    catch {
        Write-Host "FAILED: $($asset.Name) — $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`nAsset download finished. Files are in: $dest" -ForegroundColor Cyan
