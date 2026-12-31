---
unit: 003-template-editor
intent: 007-cv-templates
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 003-template-editor

## Purpose

The editor in a full browser tab: design, text and fact checks, with live preview and undo.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-5 | Template editor | Must |

---

## Story Summary

- **Total Stories**: 3
- **Must Have**: 3
- **Should Have**: 0
- **Could Have**: 0

### Stories

- [ ] **001-editor-page**: Editor tab with live preview - Must - Planned
- [ ] **002-design-controls**: Edit the design - Must - Planned
- [ ] **003-text-and-fact-check**: Edit text, with facts checked - Must - Planned

---

## Dependencies

- **Depends on**: 002-template-core
- **Depended by**: 004-design-rebuild, 006-templates-integration

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **036-template-editor**: 001-editor-page, 002-design-controls, 003-text-and-fact-check
