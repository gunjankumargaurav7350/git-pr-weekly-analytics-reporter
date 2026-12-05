# Low-Level Design — Weekly PR Reporter

- `scripts/generate-pr-report.js`: Computes `total`, `merged`, `open`, `staleOver7Days`, and `avgTimeToMergeHours`.
- `scripts/Send-WeeklyPrDigest.ps1`: Formats summary and dispatches via `TEAMS_WEBHOOK_URL`.

```mermaid
sequenceDiagram
    autonumber
    participant CRON as Monday 08:00 UTC
    participant PS as Send-WeeklyPrDigest.ps1
    participant JS as generate-pr-report.js
    participant TM as Teams Webhook
    CRON->>PS: Execute weekly digest
    PS->>JS: Parse PR dataset
    JS-->>PS: JSON metrics summary
    PS->>TM: POST summary card
```
