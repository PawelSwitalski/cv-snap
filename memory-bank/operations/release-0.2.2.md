---
release: 0.2.2
intents: [006-readable-saved-page]
created: 2027-01-01T12:28:36Z
updated: 2027-01-01T12:28:36Z
status: in-progress
---

# Release 0.2.2

Intent 006: saved job-ad pages keep their styles (also entries saved by 0.2.0 and 0.2.1), and a
**Reader view** shows only the ad's content. Environments, rollback and monitoring are as for
0.1.0: see `release-readiness.md` and `monitoring.md`.

**Extension only** (user, 2027-01-01): the helper's code is unchanged since 0.2.1. Its version is
0.2.2 only because `release:pack` requires matching versions; it is **not published to npm**, where
`latest` stays at 0.2.1. The health check compares major.minor, so a 0.2.1 helper works with the
0.2.2 extension.

**Compatibility**: the history entry schema stays at version 1, with no migration. Old entries are
repaired when opened; their stored files are not rewritten.

## Progress

- [ ] **Checkpoint 1: Build** (approved by the user, 2027-01-01)
  - [x] `006-readable-saved-page` merged into `main` (fast-forward)
  - [x] Versions 0.2.2: `extension`, `native-host` (+ `HOST_VERSION`), `shared`
  - [x] Typecheck, lint, format, `pnpm test` (1442 tests) and `pnpm test:e2e` (3/3) green locally at `339c196`
  - [ ] Push `main` (user), CI green
  - [ ] Copy the 0.2.1 files to `release-archive/0.2.1/` (`release:pack` clears `release/`)
  - [ ] `pnpm release:pack` → `release/`; local tag `v0.2.2`
- [ ] **Dev + verify** (user, unpacked release build):
  - [ ] Saved ads from pracuj.pl, justjoin.it, stepstone.de and indeed.com: Original and Reader view
  - [ ] An entry saved by 0.2.0 or 0.2.1 opens with its styles
  - [ ] An entry without a saved page opens in Reader view
  - [ ] Generate with the 0.2.1 helper installed: no version warning
- [ ] **Checkpoint 2: Staging**: upload `cv-snap-0.2.2-chrome-release.zip` (trusted testers; review)
- [ ] **Checkpoint 3: Production**: publish the store item (public); GitHub Release `v0.2.2` as Latest
- [ ] **Checkpoint 4: Monitoring**: as in `monitoring.md`

## Log

| Date | Event |
|---|---|
| 2027-01-01 | Build approved (user); extension only, no npm publish. Merged into `main`, versions set to 0.2.2 |
