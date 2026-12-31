---
stage: implement
bolt: 031-saved-page-view
created: 2026-12-31T14:51:15Z
---

## Implementation Walkthrough: 001-saved-page-view (bolt 031)

### Summary

Saved job-ad pages now show their styles. The page policy allows styles, stylesheet links load in
the sandboxed viewer, and entries saved by earlier versions are corrected when they are opened.

### Structure Overview

The snapshot cleaning stays the single place that decides what a saved page may contain. It runs at
capture, as before, and now also in the viewer on the stored page. The viewer's sandbox is unchanged.

### Completed Work

- [x] `extension/src/features/job-ad/snapshot.ts` - policy with styles allowed; links without `crossorigin`
- [x] `extension/src/features/history/SavedPage.tsx` - cleans the stored page again for display
- [x] `extension/src/features/history/SavedPage.test.tsx` - existing check adapted: the viewer gets the cleaned page

### Key Decisions

- **Clean again instead of replacing only the policy**: one code path, and pages from an imported
  backup are cleaned too.
- **Stored files are only read**: no migration, and nothing to undo.

### Deviations from Plan

One existing test assertion was updated in this stage, because it expected the stored page to reach
the viewer untouched. The new tests come in stage 3, as planned.

### Dependencies Added

None.

### Developer Notes

- The wrong policy passed the unit tests because happy-dom doesn't enforce it. Only a browser test
  can see this kind of bug.
