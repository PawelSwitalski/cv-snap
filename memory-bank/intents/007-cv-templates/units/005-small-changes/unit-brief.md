---
unit: 005-small-changes
intent: 007-cv-templates
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 005-small-changes

## Purpose

Tailoring as a checked list of small changes to the template's text, shown and reversible.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-3 | Small changes only | Must |
| FR-4 | See and undo each change | Must |

---

## Story Summary

- **Total Stories**: 4
- **Must Have**: 4
- **Should Have**: 0
- **Could Have**: 0

### Stories

- [ ] **001-change-list**: Ask for changes, not a new CV - Must - Planned
- [ ] **002-check-changes**: Check every change by code - Must - Planned
- [ ] **003-page-limit**: Never longer than my template - Must - Planned
- [ ] **004-changes-view**: See and undo changes - Must - Planned

---

## Dependencies

- **Depends on**: 002-template-core
- **Depended by**: 006-templates-integration

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **039-small-changes**: 001-change-list, 002-check-changes
- **040-small-changes**: 003-page-limit, 004-changes-view
