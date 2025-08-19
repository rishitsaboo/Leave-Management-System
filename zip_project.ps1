# PowerShell script to zip project while preserving folder structure
$projectName = "leave-management-system"
$destination = "$projectName.zip"

# Remove old zip if exists
if (Test-Path $destination) {
    Remove-Item $destination
}

# Define excluded folders/files
$exclude = @("venv", "node_modules", "__pycache__", ".env")

# Get everything except excluded
$items = Get-ChildItem -Recurse | Where-Object {
    ($exclude -notcontains $_.Name) -and
    ($exclude -notcontains $_.Directory.Name)
}

# Compress into zip (preserving structure)
$items | ForEach-Object { $_.FullName } | Compress-Archive -DestinationPath $destination -Force

Write-Host "✅ Project zipped successfully: $destination (with folder structure preserved)"
