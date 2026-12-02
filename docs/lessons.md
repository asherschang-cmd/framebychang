# Lessons (newest first)

## Standing rules
(none yet; a lesson that happens twice moves here and into CLAUDE.md)

## Lessons

### 2026-12-02: Cloudflare records default to proxied
- We believed: saying "set gray cloud" in the plan was enough. How sure: medium.
- What happened: all 9 records were saved orange; DNS showed Cloudflare IPs, not GitHub's.
- Warning sign we missed: the step was a note under the table, not a column in it.
- Rule from now on: after any DNS change, check the live records against expected values from two public resolvers before the next step.
