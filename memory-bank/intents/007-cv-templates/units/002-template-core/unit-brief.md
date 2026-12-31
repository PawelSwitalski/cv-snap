---
unit: 002-template-core
intent: 007-cv-templates
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 002-template-core

## Purpose

The template format, its storage, and one renderer for preview and PDF, with the current design as the built-in template.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-1 | Rebuild the design from a PDF | Must |
| FR-4 | See and undo each change | Must |
| FR-6 | Templates view | Must |

---

## Story Summary

- **Total Stories**: 4
- **Must Have**: 4
- **Should Have**: 0
- **Could Have**: 0

### Stories

- [ ] **001-template-format**: Template format - Must - Planned
- [ ] **002-template-store**: Store templates and drafts - Must - Planned
- [ ] **003-render-template**: Render a template to preview and PDF - Must - Planned
- [ ] **004-built-in-template**: The current design as a built-in template - Must - Planned

---

## Dependencies

- **Depends on**: 001-template-spike
- **Depended by**: 003-template-editor, 004-design-rebuild, 005-small-changes

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **034-template-core**: 001-template-format, 002-template-store
- **035-template-core**: 003-render-template, 004-built-in-template
