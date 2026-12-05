#!/usr/bin/env node
const fs = require('fs');

function summarizePullRequests(prs, nowIso = new Date().toISOString()) {
  const nowMs = new Date(nowIso).getTime();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  let merged = 0;
  let open = 0;
  let stale = 0;
  let totalLeadHours = 0;

  for (const pr of prs) {
    if (pr.state === 'merged') {
      merged++;
      totalLeadHours += (new Date(pr.mergedAt).getTime() - new Date(pr.createdAt).getTime()) / 3600000;
    } else if (pr.state === 'open') {
      open++;
      if (nowMs - new Date(pr.createdAt).getTime() > sevenDaysMs) stale++;
    }
  }

  return {
    total: prs.length,
    merged,
    open,
    staleOver7Days: stale,
    avgTimeToMergeHours: merged > 0 ? Number((totalLeadHours / merged).toFixed(1)) : 0
  };
}

if (require.main === module) {
  const file = process.argv[2] || 'tests/sample-prs.json';
  const nowArg = process.argv[3] || '2026-12-05T12:00:00Z';
  const prs = JSON.parse(fs.readFileSync(file, 'utf8'));
  const stats = summarizePullRequests(prs, nowArg);
  console.log(JSON.stringify(stats, null, 2));
}

module.exports = { summarizePullRequests };
