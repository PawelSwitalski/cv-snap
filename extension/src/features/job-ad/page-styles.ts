import { REMOVED_ELEMENTS } from "./removed-elements";

/**
 * Styles a page added with JavaScript (story 002-script-added-styles): they exist only in the
 * browser's style sheets, not in the page's HTML, so a snapshot of the HTML alone loses them.
 */
export interface PageStyles {
  /**
   * One item per `<style>` that a snapshot keeps, in document order: the rules in use when they
   * differ from the element's text, else null.
   */
  inline: (string | null)[];
  /** Style sheets added with `document.adoptedStyleSheets`. */
  adopted: { css: string; media: string }[];
}

/** The `<style>` elements that stay in a snapshot, in document order. */
export function keptStyleElements(document: Document): HTMLStyleElement[] {
  return [...document.querySelectorAll("style")].filter(
    (style) => style.closest(REMOVED_ELEMENTS) === null,
  );
}

function rulesText(sheet: CSSStyleSheet): string {
  return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
}

/** How many rules the browser makes from this text; `@import` isn't allowed there and is ignored. */
function ruleCount(css: string): number {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  return sheet.cssRules.length;
}

function changedRules(style: HTMLStyleElement): string | null {
  try {
    const sheet = style.sheet;
    if (!sheet || sheet.cssRules.length === 0) return null;
    if (style.textContent.trim() === "") return rulesText(sheet);
    // Only `@import` rules have a `styleSheet`.
    const own = [...sheet.cssRules].filter((rule) => !("styleSheet" in rule));
    return own.length === ruleCount(style.textContent) ? null : rulesText(sheet);
  } catch {
    // Not readable: the element's own text is kept.
    return null;
  }
}

/** Reads the live page's script-added styles. Never throws and never changes the page. */
export function readPageStyles(document: Document): PageStyles {
  const adopted: PageStyles["adopted"] = [];
  // Missing in some test environments, whatever the DOM types say.
  const sheets = (document as Partial<Document>).adoptedStyleSheets ?? [];
  for (const sheet of sheets) {
    try {
      if (sheet.disabled) continue;
      const css = rulesText(sheet);
      if (css !== "") adopted.push({ css, media: sheet.media.mediaText });
    } catch {
      // Not readable: the page is saved without it.
    }
  }
  return { inline: keptStyleElements(document).map(changedRules), adopted };
}
