# High-Level Design — Weekly PR Reporter

![Architecture & Pipeline Flow](./architecture-pipeline-flow.svg)

```mermaid
flowchart LR
    API["GitHub / Azure Repos PR API"] --> AGG["generate-pr-report.js"]
    AGG --> MET["Merged Count, Stale >7d, Avg Merge Hours"]
    MET --> OUT["Send-WeeklyPrDigest.ps1 -> Teams / Email"]
```
