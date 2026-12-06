# Weekly Git Pull Request Analytics Reporter

Generates weekly engineering throughput and stale-PR reports across repositories—tracking merged PR count, mean lead time to merge, active reviewers, and Pull Requests stalled longer than 7 days—and publishes a Markdown/Teams digest.

## Repository Layout

```text
.
├── .github/workflows/weekly-pr-report.yml
├── azure-pipelines.yml
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   └── architecture-pipeline-flow.svg
├── scripts/
│   ├── Send-WeeklyPrDigest.ps1
│   └── generate-pr-report.js
└── tests/
    ├── sample-prs.json
    └── test-pr-report.js
```

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Prerequisites

- **Node.js** `20+`
- **PowerShell** `7+` (or Windows PowerShell `5.1`)
- For live notifications: **Microsoft Teams** incoming webhook URL

## Step-by-Step Execution Guide

1. **Clone the repository**
   ```bash
   git clone https://github.com/gunjankumargaurav7350/git-pr-weekly-analytics-reporter.git
   cd git-pr-weekly-analytics-reporter
   ```

2. **Check script syntax**
   ```bash
   node --check scripts/generate-pr-report.js
   node --check tests/test-pr-report.js
   ```

3. **Run unit tests**
   ```bash
   node tests/test-pr-report.js
   ```

4. **Generate analytics directly from sample PR data**
   ```bash
   node scripts/generate-pr-report.js tests/sample-prs.json 2026-12-05T12:00:00Z
   ```
   To analyze your own export, replace `tests/sample-prs.json` with a JSON export from GitHub CLI (`gh pr list --state all --json ...`) or Azure DevOps REST API.

5. **Run the weekly digest wrapper in Dry-Run mode**
   ```powershell
   ./scripts/Send-WeeklyPrDigest.ps1 -ReportInput "./tests/sample-prs.json" -DryRun
   ```

6. **Send a Live weekly Teams digest**
   ```powershell
   $env:TEAMS_WEBHOOK_URL = "https://outlook.office.com/webhook/..."
   ./scripts/Send-WeeklyPrDigest.ps1 -ReportInput "./tests/sample-prs.json"
   ```

7. **Automate via CI/CD**
   - Add `TEAMS_WEBHOOK_URL` to GitHub Actions Secrets to let [weekly-pr-report.yml](./.github/workflows/weekly-pr-report.yml) run on weekly cron or manual `workflow_dispatch`, or run [azure-pipelines.yml](./azure-pipelines.yml) in Azure DevOps.

## Design Docs
- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
