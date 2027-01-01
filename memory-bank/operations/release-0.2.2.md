---
release: 0.2.2
intents: [006-readable-saved-page]
created: 2027-01-01T12:28:36Z
updated: 2027-01-01T16:05:43Z
status: released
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

- [x] **Checkpoint 1: Build** (approved by the user, 2027-01-01)
  - [x] `006-readable-saved-page` merged into `main` (fast-forward)
  - [x] Versions 0.2.2: `extension`, `native-host` (+ `HOST_VERSION`), `shared`
  - [x] Typecheck, lint, format, `pnpm test` (1442 tests) and `pnpm test:e2e` (3/3) green locally at `339c196`
  - [x] Push `main` (user), CI 53138745892 green on attempt 1 (check, e2e, install on Windows, macOS, Ubuntu)
  - [x] Copy the 0.2.1 files to `release-archive/0.2.1/` (`release:pack` clears `release/`)
  - [x] `pnpm release:pack` → `release/`; tag `v0.2.2` on `a08ee81` (local, user pushes)
- [x] **Dev + verify** (user, production build loaded unpacked from `extension/.output/chrome-mv3`):
  - [x] Saved ads from pracuj.pl, justjoin.it, stepstone.de and indeed.com: Original and Reader view
  - [x] An entry saved by 0.2.0 or 0.2.1 opens with its styles
  - [x] An entry without a saved page opens in Reader view
  - [x] Generate with the 0.2.1 helper installed: no version warning
- [x] **Checkpoint 2: Staging** (approved by the user, 2027-01-01): deferred publishing, because the item is public and moving it back to trusted testers means unpublishing it
  - [x] Upload `cv-snap-0.2.2-chrome-release.zip` and submit for review with automatic publishing **off** (user); 0.2.1 stays live
  - [x] Review passed; publish within 30 days, or the submission goes back to draft
- [x] **Checkpoint 3: Production**
  - [x] Store item public (user); Chrome's update service serves 0.2.2
  - [x] GitHub Release `v0.2.2` published as Latest with the store zip
  - [x] Verify the store version (user): it updates to 0.2.2, and a saved ad opens in Original and Reader view
- [x] **Checkpoint 4: Monitoring** (approved by the user): weekly check as in `monitoring.md`; also watch reports of saved ads that look wrong

## Log

| Date | Event |
|---|---|
| 2027-01-01 | Build approved (user); extension only, no npm publish. Merged into `main`, versions set to 0.2.2 |
| 2027-01-01 | `main` pushed (user); CI 53138745892 green on attempt 1 |
| 2027-01-01 | Packed: zip 0.2.2, no `key`; the manifest differs from 0.2.1 only in the version. 0.2.1 files copied to `release-archive/0.2.1/`, hashes match the 0.2.1 log |
| 2027-01-01 | All four dev checks passed (user); `main` and tag `v0.2.2` pushed (user); staging approved (user) |
| 2027-01-01 | Submitted to the store for review (user); release notes drafted in `release/release-notes-0.2.2.md` (local) |
| 2027-01-01 | Store update public (user), confirmed through Chrome's update service; GitHub Release `v0.2.2` published: https://github.com/PawelSwitalski/cv-snap/releases/tag/v0.2.2 |
| 2027-01-01 | Store version verified (user); monitoring approved (user); release closed |

## Artifacts (tag v0.2.2, commit a08ee81)

| File | Size | SHA-256 |
|---|---|---|
| `release/cv-snap-0.2.2-chrome-release.zip` | 1,847,008 B | `94e281cc77c1b350f428a8ae38afce1e5ff8b5d5f9328d4336717926ad66aad0` |
| `release/cv-snap-host-0.2.2.tgz` (not published) | 2,794,467 B | `1eabc3fa643bd0acbaf6cb772d9c92ea8e8e457c4e0b26cd93bd5b4891ce6f63` |
