const assert = require('assert');
const fs = require('fs');
const { summarizePullRequests } = require('../scripts/generate-pr-report');

const prs = JSON.parse(fs.readFileSync('tests/sample-prs.json', 'utf8'));
const res = summarizePullRequests(prs, '2026-12-05T12:00:00Z');
assert.strictEqual(res.merged, 2);
assert.strictEqual(res.open, 1);
assert.strictEqual(res.staleOver7Days, 1);
assert.strictEqual(res.avgTimeToMergeHours, 4.0);
console.log('[PASS] Weekly PR analytics calculation verified.');
