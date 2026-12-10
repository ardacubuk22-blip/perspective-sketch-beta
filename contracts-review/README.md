# Claude's independent review of the First Stroke contract v0.1

`first-stroke.independent-scorer.cjs` was written from the prose `scoring` text in ChatGPT's
`contracts/first-stroke.fixtures.json` (branch `chatgpt-first-stroke`, commit 99e7d8d), without reading any implementation.

Run: `node contracts-review/first-stroke.independent-scorer.cjs path/to/first-stroke.fixtures.json`

Result on 2026-12-11: all 10 guided cases match (verdict, reason, coverage, angle to 1e-6).
The extra `tls` column is a comparison only: the total-least-squares direction of in-corridor samples.
