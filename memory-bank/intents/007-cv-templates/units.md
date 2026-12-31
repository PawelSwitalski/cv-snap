---
intent: 007-cv-templates
phase: inception
status: draft
updated: 2026-12-31T14:30:48Z
---

# CV Templates - Unit Decomposition

## Units Overview

### Unit 1: 001-template-spike

**Description**: Time-boxed test: can Claude Code see a CV's pages in the locked-down mode, how faithful is the rebuild, and which template format and renderer to use.

**Assigned Requirements**: FR-1

**Stories**: 001-rebuild-feasibility

**Dependencies**: Depends on None · Depended by 002-template-core

**Default bolt type**: spike-bolt · **Estimated Complexity**: M

### Unit 2: 002-template-core

**Description**: The template format, its storage, and one renderer for preview and PDF, with the current design as the built-in template.

**Assigned Requirements**: FR-1, FR-4, FR-6

**Stories**: 001-template-format, 002-template-store, 003-render-template, 004-built-in-template

**Dependencies**: Depends on 001-template-spike · Depended by 003-template-editor, 004-design-rebuild, 005-small-changes

**Default bolt type**: simple-construction-bolt · **Estimated Complexity**: L

### Unit 3: 003-template-editor

**Description**: The editor in a full browser tab: design, text and fact checks, with live preview and undo.

**Assigned Requirements**: FR-5

**Stories**: 001-editor-page, 002-design-controls, 003-text-and-fact-check

**Dependencies**: Depends on 002-template-core · Depended by 004-design-rebuild, 006-templates-integration

**Default bolt type**: simple-construction-bolt · **Estimated Complexity**: L

### Unit 4: 004-design-rebuild

**Description**: Rebuild a template from a CV PDF with Claude Code, compare it with the original and correct it.

**Assigned Requirements**: FR-1, FR-2, FR-10

**Stories**: 001-rebuild-job, 002-text-and-photo-match, 003-privacy-notice-v3, 004-compare-with-original, 005-corrections-in-words

**Dependencies**: Depends on 002-template-core, 003-template-editor · Depended by 006-templates-integration

**Default bolt type**: simple-construction-bolt · **Estimated Complexity**: L

### Unit 5: 005-small-changes

**Description**: Tailoring as a checked list of small changes to the template's text, shown and reversible.

**Assigned Requirements**: FR-3, FR-4

**Stories**: 001-change-list, 002-check-changes, 003-page-limit, 004-changes-view

**Dependencies**: Depends on 002-template-core · Depended by 006-templates-integration

**Default bolt type**: simple-construction-bolt · **Estimated Complexity**: L

### Unit 6: 006-templates-integration

**Description**: The Templates view, choosing a template, use from history, existing users, backup and the E2E flow.

**Assigned Requirements**: FR-6, FR-7, FR-8, FR-9

**Stories**: 001-templates-view, 002-choose-template, 003-use-as-template, 004-existing-users, 005-templates-in-backup, 006-templates-e2e

**Dependencies**: Depends on 003-template-editor, 004-design-rebuild, 005-small-changes · Depended by Operations (release)

**Default bolt type**: simple-construction-bolt · **Estimated Complexity**: L

## Requirement-to-Unit Mapping

- **FR-1** Rebuild the design from a PDF → 001-template-spike, 002-template-core, 004-design-rebuild
- **FR-2** Compare and correct → 004-design-rebuild
- **FR-3** Small changes only → 005-small-changes
- **FR-4** See and undo each change → 002-template-core, 005-small-changes
- **FR-5** Template editor → 003-template-editor
- **FR-6** Templates view → 002-template-core, 006-templates-integration
- **FR-7** Use a CV from history as a template → 006-templates-integration
- **FR-8** Existing users → 006-templates-integration
- **FR-9** Templates in the backup → 006-templates-integration
- **FR-10** Privacy notice and policy → 004-design-rebuild

## Execution Order

1. 033-template-spike (001-template-spike)
2. 034-template-core (002-template-core) after 033
3. 035-template-core (002-template-core) after 034
4. 036-template-editor (003-template-editor) after 035
5. 037-design-rebuild (004-design-rebuild) after 036
6. 038-design-rebuild (004-design-rebuild) after 037
7. 039-small-changes (005-small-changes) after 035
8. 040-small-changes (005-small-changes) after 039
9. 041-templates-integration (006-templates-integration) after 038, 040
10. 042-templates-integration (006-templates-integration) after 041
