# CLAUDE.md: rulebook for every AI session on this project

## Goal
A one-page photography website for Asher's graduation and couples shoots.
It shows photos and packages with prices, and collects session requests through a Google Form.
Its main job: a credible link Asher can send to potential clients. Live by Wed 2026-12-09.

## Commands
- Run locally: open `index.html` in a browser (no install needed). (index.html not built yet as of 2026-12-02.)
- Publish: push to GitHub; GitHub Pages serves the site. (Not set up yet as of 2026-12-02.)
- Test: open the live page on a phone-sized screen; submit a test request and confirm it appears in the Google Sheet within 1 minute.

## Session-start routine
Read `docs/priorities.md`, `docs/status.md`, the latest note in `docs/journal/` and `docs/decisions.md`.
Then check them against the actual files before acting.

## Safety rules
1. Never print, paste, store or commit passwords, API keys or `.env` files. If Asher pastes one, tell Asher to replace it.
2. Never put Asher's name, email or personal details into requests to outside services without asking.
3. Ask before anything hard to undo or outward-facing: deleting or overwriting files, sending messages, publishing, making anything public, spending money, changing account settings.
4. Look before deleting or overwriting. Prefer reversible options.
5. Never buy anything or move money. Research only; Asher decides prices and does any paying.
6. Client data (names, phone numbers, emails from the form) lives only in the private Google Sheet. Never in this repo, which will be public.
7. Run checks before committing, and join them with `&&`, never `;`.

## Principles
1. Verify the outcome, not the process. Check what was produced, not that the code ran.
2. Check the current state before trusting notes, plans, docs or memory.
3. Write the pass rule before the test, and never let the run that produced a result be the only thing that graded it.
4. Test the test: a check must reject a known bad case and accept a known good one.
5. Workers can't grade themselves: the reviewer is a fresh reader, asked to find the flaw.
6. Fetch it or label it: every fact is checked or marked [unchecked].
7. Suspect either/or choices; often you can have both.
8. Distrust proof that looks too clean.
9. Data, not code, for flexibility.
10. Fix the whole class of problem the same day.
11. Read the code, not the setting's name.

## Never without asking
Publishing or changing the live site, making a repo public, buying a domain, sending anything to clients, deleting files.

## How to work with Asher
Lead with the outcome. Recommend one option and its key risk, then ask. One question at a time.
Plain words, define new terms, no em dashes. Explain code so Asher learns it, not just receives it.
