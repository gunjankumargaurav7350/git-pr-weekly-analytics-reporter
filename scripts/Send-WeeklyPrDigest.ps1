[CmdletBinding()]
param(
    [string]$ReportInput = "./tests/sample-prs.json",
    [string]$TeamsWebhookUrl = $env:TEAMS_WEBHOOK_URL,
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$summary = node "$PSScriptRoot/generate-pr-report.js" "$ReportInput" "2026-12-05T12:00:00Z" | ConvertFrom-Json
$md = "Weekly PR Summary: Total=$($summary.total) | Merged=$($summary.merged) | Open=$($summary.open) | Stale(>7d)=$($summary.staleOver7Days) | Avg Merge=$($summary.avgTimeToMergeHours)h"
Write-Host $md
if (-not $DryRun -and $TeamsWebhookUrl) {
    Invoke-RestMethod -Uri $TeamsWebhookUrl -Method Post -Body (@{ text = $md } | ConvertTo-Json) -ContentType "application/json" | Out-Null
}
