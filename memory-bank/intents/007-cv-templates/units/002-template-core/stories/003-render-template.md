---
id: 003-render-template
unit: 002-template-core
intent: 007-cv-templates
status: ready
priority: must
created: '2026-12-31T14:30:48Z'
assigned_bolt: 035-template-core
implemented: false
---

# Story: 003-render-template

## User Story

**As a** job seeker
**I want** the preview and the PDF to show the same CV
**So that** I can trust what I send

## Acceptance Criteria

- [ ] **Given** a one- or two-column template, **When** rendered, **Then** preview and PDF have the same text, line breaks and page breaks
- [ ] **Given** the PDF, **When** its text is extracted, **Then** it is complete, in reading order, with correct Polish letters
- [ ] **Given** a two-page CV, **When** something changes, **Then** the preview updates in under 500 ms
- [ ] **Given** a font name, **When** choosing a bundled font, **Then** the nearest match is used and its licence is in the notices

## Technical Notes

- Renderer decided by the spike
- Bundled fonts: licence allows redistribution; Latin Extended coverage
- Watch the package size; keep `refreshCvFonts` behaviour if react-pdf stays

## Edge Cases

| Scenario | Expected Behavior |
|---|---|
| Letter missing in a font | Falls back to Noto Sans for it |
| Section longer than a page | Breaks between entries or lines, never cuts text |
