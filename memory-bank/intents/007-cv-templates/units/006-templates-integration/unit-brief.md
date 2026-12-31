---
unit: 006-templates-integration
intent: 007-cv-templates
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 006-templates-integration

## Purpose

The Templates view, choosing a template, use from history, existing users, backup and the E2E flow.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-6 | Templates view | Must |
| FR-7 | Use a CV from history as a template | Must |
| FR-8 | Existing users | Must |
| FR-9 | Templates in the backup | Must |

---

## Story Summary

- **Total Stories**: 6
- **Must Have**: 6
- **Should Have**: 0
- **Could Have**: 0

### Stories

- [ ] **001-templates-view**: Templates view - Must - Planned
- [ ] **002-choose-template**: Choose the template for an ad - Must - Planned
- [ ] **003-use-as-template**: Use as template in History - Must - Planned
- [ ] **004-existing-users**: Update from 0.2.x - Must - Planned
- [ ] **005-templates-in-backup**: Templates in the backup - Must - Planned
- [ ] **006-templates-e2e**: E2E: the template flow - Must - Planned

---

## Dependencies

- **Depends on**: 003-template-editor, 004-design-rebuild, 005-small-changes
- **Depended by**: Operations (release)

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **041-templates-integration**: 001-templates-view, 002-choose-template, 003-use-as-template
- **042-templates-integration**: 004-existing-users, 005-templates-in-backup, 006-templates-e2e
