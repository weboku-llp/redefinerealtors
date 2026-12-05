$ErrorActionPreference = "Stop"
Set-Location "$env:USERPROFILE\Desktop\redefine-realtors-replica"

$component = ".\src\components\property-detail.tsx"
$css = ".\src\app\globals.css"
$backup = ".\backups\purvanchal-replica-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
New-Item -ItemType Directory -Force -Path $backup | Out-Null
Copy-Item -LiteralPath $component -Destination "$backup\property-detail.tsx"
Copy-Item -LiteralPath $css -Destination "$backup\globals.css"

# Install the dedicated Purvanchal-only renderer without changing other property pages.
$source = Get-Content -LiteralPath $component -Raw

if ($source -notmatch 'PurvanchalPropertyPage') {
  $importLine = 'import PurvanchalPropertyPage from "@/components/purvanchal-property-page";'
  $pattern = '(?m)^import type \{ PropertyData \} from "@\/data\/property-data";\s*'
  $source = [regex]::Replace(
    $source,
    $pattern,
    { param($match) $match.Value + $importLine + "`r`n" },
    1
  )

  $anchor = '  const isElite = property.slug === ELITE_SLUG;'
  if (-not $source.Contains($anchor)) {
    throw "Could not find the expected PropertyDetail insertion point. No source changes were written."
  }

  $source = $source.Replace(
    $anchor,
    $anchor + "`r`n`r`n  if (property.slug === `"purvanchal-royal-atlantis-phase-1-lucknow`") {`r`n    return <PurvanchalPropertyPage />;`r`n  }"
  )
  Set-Content -LiteralPath $component -Value $source -Encoding UTF8
}

Copy-Item -LiteralPath ".\PurvanchalPropertyPage.tsx" -Destination ".\src\components\purvanchal-property-page.tsx" -Force

$cssText = Get-Content -LiteralPath ".\purvanchal-replica.css" -Raw
$existingCss = Get-Content -LiteralPath $css -Raw
if ($existingCss -notmatch 'PURVANCHAL ROYAL ATLANTIS â€” SOURCE-PAGE REPLICA') {
  Add-Content -LiteralPath $css -Value "`r`n`r`n$cssText" -Encoding UTF8
}

Write-Host "Purvanchal replica patch installed." -ForegroundColor Green
Write-Host "Backup: $backup"
Write-Host "Next: pnpm build"

