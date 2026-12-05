# Git Pull Request Weekly Analytics Reporter

Automated Monday morning PR health digest for GitHub and Azure Repos teams — tracking merged volume, average time-to-merge, and stale PRs open longer than 7 days.

![Architecture & Pipeline Flow](./docs/architecture-pipeline-flow.svg)

## Run Locally
```powershell
node tests/test-pr-report.js
./scripts/Send-WeeklyPrDigest.ps1 -DryRun
```

- [High-Level Design (HLD)](./docs/HLD.md)
- [Low-Level Design (LLD)](./docs/LLD.md)
