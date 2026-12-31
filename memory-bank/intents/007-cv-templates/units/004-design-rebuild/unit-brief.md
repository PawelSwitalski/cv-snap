---
unit: 004-design-rebuild
intent: 007-cv-templates
phase: inception
status: stories-defined
unit_type: frontend
default_bolt_type: simple-construction-bolt
created: '2026-12-31T14:30:48Z'
updated: '2026-12-31T14:30:48Z'
---

# Unit Brief: 004-design-rebuild

## Purpose

Rebuild a template from a CV PDF with Claude Code, compare it with the original and correct it.

---

## Assigned Requirements

| FR | Requirement | Priority |
|---|---|---|
| FR-1 | Rebuild the design from a PDF | Must |
| FR-2 | Compare and correct | Must |
| FR-10 | Privacy notice and policy | Must |

---

## Story Summary

- **Total Stories**: 5
- **Must Have**: 5
- **Should Have**: 0
- **Could Have**: 0

### Stories

- [ ] **001-rebuild-job**: Rebuild job in the helper - Must - Planned
- [ ] **002-text-and-photo-match**: Complete text and the photo - Must - Planned
- [ ] **003-privacy-notice-v3**: Privacy notice, version 3 - Must - Planned
- [ ] **004-compare-with-original**: Compare with the original - Must - Planned
- [ ] **005-corrections-in-words**: Correct it in words - Must - Planned

---

## Dependencies

- **Depends on**: 002-template-core, 003-template-editor
- **Depended by**: 006-templates-integration

---

## Success Criteria

- [ ] All acceptance criteria met
- [ ] Tests passing (`pnpm test`; `pnpm test:e2e` where E2E applies)
- [ ] Reviewed and approved

---

## Bolt Suggestions

- **037-design-rebuild**: 001-rebuild-job, 002-text-and-photo-match, 003-privacy-notice-v3
- **038-design-rebuild**: 004-compare-with-original, 005-corrections-in-words
