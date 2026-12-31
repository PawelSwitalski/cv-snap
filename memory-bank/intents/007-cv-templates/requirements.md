---
intent: 007-cv-templates
phase: inception
status: units-defined
created: '2026-12-31T14:06:29Z'
updated: '2026-12-31T14:30:48Z'
---

# Requirements: CV Templates

## Intent Overview

Requested by the user (2026-12-31): the generated CV should look like the CV they uploaded, with
only small changes; the user can choose or modify a template; each CV in the history can become a
template draft with a button; templates may get their own tab.

Today the upload keeps only the text of the CV, and every PDF uses one cv-snap design with content
selected and ranked by the AI. This intent replaces that process:

- Claude sees the pages of the uploaded CV and **rebuilds the design** as an editable template;
- the user compares it with the original and corrects it;
- tailoring keeps the CV as it is and makes **small, visible, reversible changes**;
- a **Templates** view and a full-tab editor manage the templates.

It replaces the exclusion in intent 001 ("multiple templates, or templates that imitate the user's
original design"). Planned release: 0.3.0, extension and host together.

**Template** = design (page, columns, colours, fonts, spacing, section order and headings,
decorations) plus the CV text shown in it. The CV profile stays the only source of facts.

## Business Goals

| Goal | Success Metric | Priority |
|------|----------------|----------|
| The CV looks like the user's own | The user accepts the rebuilt template of their real CV as "the same CV" | Must |
| Only small changes per ad | Sections, jobs and their order are unchanged by tailoring | Must |
| The user controls the design | Choose, edit and duplicate templates without Claude | Must |
| A sent CV is a starting point | Any history entry becomes a template draft from one button | Must |

---

## Functional Requirements

### FR-1: Rebuild the design from a PDF

- **Description**: From a PDF with selectable text (onboarding, Templates → New from PDF, or
  history), Claude Code gets the appearance of the pages and the text, and returns a template as
  validated data, never as code that runs.
- **Acceptance Criteria**:
  - The template has the original's page size, column structure, section order, heading texts,
    main colours, relative text sizes, and simple decorations (lines, coloured areas, bullets).
  - Every line of the CV text is in the template or in a list of missing text shown to the user.
  - The original's photo is placed as in the PDF; the user can replace or remove it.
  - Fonts come from a set bundled with cv-snap, nearest match, covering Polish letters.
  - PDFs without selectable text are refused with today's message.
  - Progress is shown and the run can be cancelled; on failure the user can retry or continue with
    the built-in template.
- **Priority**: Must

### FR-2: Compare and correct

- **Description**: Before first use, the rebuilt template opens as a draft next to the original.
- **Acceptance Criteria**:
  - Original and rebuilt pages are side by side at the same scale, with an overlay option.
  - The user can correct it in the editor (FR-5) or describe a correction in words for Claude to
    apply; each Claude correction can be undone.
  - The draft is used for CVs only after **Use this template**.
- **Priority**: Must

### FR-3: Small changes only

- **Description**: Tailoring starts from the template's text and returns a list of changes to it.
  Allowed: reword summary lines and bullets; reorder bullets within one job or project; reorder
  skills within their group. Everything else stays.
- **Acceptance Criteria**:
  - Names, companies, job titles, dates, education, contact details, sections and their order are
    the same before and after (checked by code, not by the AI).
  - A removal is only a suggestion, applied after the user accepts it.
  - Every reworded line passes today's validator against the profile; a line that fails keeps the
    original wording.
  - An ad with nothing to improve gives the unchanged CV.
  - When the output language differs from the template's, the text is translated as today; the
    design and the rules above still apply.
- **Priority**: Must

### FR-4: See and undo each change

- **Description**: The Generate result shows the CV in its template with the changes highlighted.
- **Acceptance Criteria**:
  - Each change shows the text before and after and can be undone, edited or restored; **Undo
    all** gives the template's text.
  - Highlights are never in the PDF.
  - The preview and the PDF have the same text, line breaks and page breaks.
  - The CV has no more pages than the template. If it would, the user sees which changes make it
    longer; nothing is cut silently.
  - The GDPR clause works as today; a clause already in the template is not added twice.
- **Priority**: Must

### FR-5: Template editor

- **Description**: Editing opens in a full browser tab with a live preview.
- **Acceptance Criteria**:
  - Editable: colours, fonts and sizes, spacing and margins, column widths, section order,
    headings and visibility, photo, and all text.
  - Undo and redo; changes are saved as a draft and survive closing the tab.
  - Works without the helper and without Claude, except corrections in words (FR-2).
  - Text that states a fact not in the profile is flagged: **Add to profile** or **Change text**.
    A template with open flags can't be used for tailoring.
  - Usable by keyboard; English and Polish.
- **Priority**: Must

### FR-6: Templates view

- **Description**: A **Templates** view in the side panel, next to Generate, History and Settings.
- **Acceptance Criteria**:
  - Lists templates and drafts with a thumbnail, name and last-changed date.
  - Actions: Edit, Set as default, Duplicate, Rename, Delete (with confirmation), New from PDF.
  - The current cv-snap design is a built-in template: it can be duplicated, not deleted.
  - The Generate view shows the template in use and lets the user choose another for this ad;
    changing it after generating keeps the accepted changes where the texts match.
  - Deleting the default makes the built-in template the default. History is not affected.
- **Priority**: Must

### FR-7: Use a CV from history as a template

- **Description**: Each history entry has **Use as template**.
- **Acceptance Criteria**:
  - A CV tailored from this release on opens as a draft at once, with exactly its design and text,
    without Claude.
  - An own-CV entry, or a tailored one from an older version, is rebuilt from its PDF (FR-1, FR-2).
  - The draft is a copy: the entry and the original template don't change.
  - Deleting the entry doesn't delete the template made from it.
  - Without the helper, entries that need rebuilding explain that it's required.
- **Priority**: Must

### FR-8: Existing users

- **Description**: Updating from 0.2.x keeps the user's data and working flow.
- **Acceptance Criteria**:
  - The profile, history and settings are unchanged; the built-in template is the default.
  - If the original CV is stored, the panel offers once to **Rebuild my CV's design**.
  - With an older helper, the panel asks for the helper update before a rebuild or generation;
    the history keeps working.
- **Priority**: Must

### FR-9: Templates in the backup

- **Description**: Export and import include templates and drafts.
- **Acceptance Criteria**:
  - A backup imported on a clean Chrome profile restores every template, the default, and photos
    if the user chose to include the photo.
  - Backups from 0.1.x and 0.2.x still import.
  - On import, a template that already exists keeps the later version.
- **Priority**: Must

### FR-10: Privacy notice and policy

- **Description**: The in-app notice and the policy (EN and PL) say that the appearance of the CV,
  including any photo on it, is sent to Anthropic through the user's own Claude Code when a design
  is rebuilt, and that templates are stored on this computer.
- **Acceptance Criteria**:
  - `PRIVACY_NOTICE_VERSION` becomes 3; nothing new is sent before it is acknowledged.
- **Priority**: Must

---

## Non-Functional Requirements

| Requirement | Metric | Target |
|-------------|--------|--------|
| Fidelity | The 17 sample CVs in `exampleCV/` with selectable text | All text kept or listed as missing, same column and section order in 17 of 17; visual target set from the spike and approved by the user |
| PDF text | Text in the PDF | Selectable, in reading order, Polish letters correct (ATS-readable) |
| Performance | Editor change to updated preview, two-page CV | < 500 ms on the reference laptop |
| Performance | Rebuild and tailoring time | Measured in the spike, then a target is set |
| Security | Claude Code lockdown | No tools, no MCP and no settings, as today; CV text and images are treated as data |
| Security | Template data | Validated with zod on receipt; no scripts, HTML or remote addresses |
| Privacy | Logs | No CV text, images or template content |
| Testing | E2E with the fake provider | Rebuild → correct → generate → undo a change → download → use as template |

## Constraints

- **Spike first.** Page appearance as input to Claude Code in the locked-down mode is untested.
  The first bolt tests it on the sample CVs, along with the rebuilt fidelity, and decides the
  template format and renderer. If it fails, the CV method goes back to the user.
- Rebuilt designs are very similar, not pixel-identical (accepted by the user).
- Host messages to the extension are limited to 1 MB, so images don't come back in them.
- Bundled fonts need a licence that allows redistribution; font files inside the user's PDF are
  not reused.

## Out of Scope

- Scanned or image-only PDFs, DOCX input or output, sharing templates between users, and complex
  graphics (charts, illustrations), which are left out or approximated.

## Assumptions

| Assumption | Risk if Invalid | Mitigation |
|------------|-----------------|------------|
| Claude can describe a CV's design well enough from its pages | Poor rebuilds | Spike; compare and correct (FR-2) |
| The user's real CV has selectable text (28 of 45 samples don't) | It can't be used | Clear message; ask for a text PDF export |
| One template format covers one- and two-column CVs | Some designs don't fit | The spike lists the unsupported ones |

## Open Questions

| Question | Owner | Due Date | Resolution |
|----------|-------|----------|------------|
| How is the look preserved? | user | 2026-12-31 | Rebuild the design as an editable template |
| What may the AI change? | user | 2026-12-31 | Wording of summary and bullets, order of bullets and skills (accepted) |
| Where are templates edited? | user | 2026-12-31 | Templates view in the panel, editor in a full tab (accepted) |
| How are pages passed to Claude Code, and which format and renderer? | spike | first bolt | Pending |
