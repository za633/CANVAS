# Example PowerShell script to batch-generate sandwich assets using an image-generation API
# Replace placeholders with your provider and API key. This is an example for Replicate/Stable Diffusion concepts.

$apiKey = "REPLACE_WITH_API_KEY"
$outputDir = "$PSScriptRoot"
$prompts = Get-Content -Raw "$PSScriptRoot\asset-prompts.json" | ConvertFrom-Json

function Save-Base64Image([string]$b64, [string]$path) {
    $bytes = [System.Convert]::FromBase64String($b64)
    [System.IO.File]::WriteAllBytes($path, $bytes)
}

# NOTE: This script is illustrative. Providers differ. You may need to adapt headers and JSON.
# Example: call a hypothetical endpoint that returns base64 PNG with alpha

# Iterate over categories
foreach ($category in @('breads','sauces','fillings','cheese','vegetables')) {
    $cat = $prompts.$category
    foreach ($file in $cat.PSObject.Properties) {
        $filename = $file.Name
        $prompt = $file.Value
        Write-Host "Generating $filename..."

        # Example POST payload (replace with real provider API)
        $payload = @{
            prompt = $prompt + "\n\nNegative prompt: " + $prompts.negative_prompt
            width = 2048
            height = 2048
            background = "transparent"
            steps = 28
            cfg_scale = 7.0
        } | ConvertTo-Json

        $response = Invoke-RestMethod -Uri "https://api.example.com/v1/generate" -Method Post -Headers @{ "Authorization" = "Bearer $apiKey"; "Content-Type" = "application/json" } -Body $payload

        # response.image_base64 assumed
        if ($response -and $response.image_base64) {
            $outPath = Join-Path $outputDir $category
            if (-not (Test-Path $outPath)) { New-Item -ItemType Directory -Path $outPath | Out-Null }
            $full = Join-Path $outPath $filename
            Save-Base64Image $response.image_base64 $full
            Write-Host "Saved $full"
        } else {
            Write-Host "Generation failed for $filename: $($response | ConvertTo-Json -Depth 3)"
        }
    }
}

Write-Host "Done. Review assets and run post-processing if needed (background removal, edge cleanup)."
