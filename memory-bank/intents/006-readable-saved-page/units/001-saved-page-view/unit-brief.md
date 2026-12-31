---
unit: 001-saved-page-view
intent: 006-readable-saved-page
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 001-saved-page-view

## Purpose

Fix the saved page policy for new and existing entries, keep script-added styles, and add Reader view.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-1 | Saved pages keep their styles | Must |
| FR-2 | Existing entries are repaired | Must |
| FR-3 | Styles added by page scripts are saved | Should |
| FR-4 | Reader view | Must |

---

## Story Summary

- **Total Stories**: 4
- **Must Have**: 3
- **Should Have**: 1
- **Could Have**: 0

### Stories

- [x] **001-styles-in-saved-page**: Styles in saved pages, new and old - Must - Complete
- [ ] **002-script-added-styles**: Keep styles added by page scripts - Should - Planned
- [ ] **003-reader-view**: Reader view - Must - Planned
- [x] **004-saved-page-e2e**: E2E: saved page has styles - Must - Complete

---

## Dependencies

- **Depends on**: None
- **Depended by**: Operations (release)

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **031-saved-page-view**: 001-styles-in-saved-page, 004-saved-page-e2e
- **032-saved-page-view**: 002-script-added-styles, 003-reader-view
