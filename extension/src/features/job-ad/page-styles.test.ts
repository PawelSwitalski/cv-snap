import { afterEach, describe, expect, it, vi } from "vitest";
import { readPageStyles } from "./page-styles";

function page(html: string): Document {
  document.documentElement.innerHTML = html;
  return document;
}

afterEach(() => {
  document.adoptedStyleSheets = [];
  document.documentElement.innerHTML = "";
  vi.restoreAllMocks();
});

function styleSheet(index: number): CSSStyleSheet {
  const sheet = document.querySelectorAll("style")[index]?.sheet;
  if (!sheet) throw new Error(`no style sheet ${String(index)}`);
  return sheet;
}

describe("readPageStyles", () => {
  it("reads rules a script put into an empty <style>, in document order", () => {
    page("<head><style>h2 { color: green; }</style><style></style></head><body></body>");
    styleSheet(1).insertRule("h1 { color: red; }");

    const { inline } = readPageStyles(document);

    expect(inline).toHaveLength(2);
    expect(inline[0]).toBeNull();
    expect(inline[1]).toMatch(/h1\s*{\s*color: red;\s*}/);
  });

  it("reads all rules when a script added some to a <style> with text", () => {
    page("<head><style>h2 { color: green; }</style></head><body></body>");
    styleSheet(0).insertRule("h1 { color: red; }", 1);

    expect(readPageStyles(document).inline[0]).toMatch(/h2[\s\S]*green[\s\S]*h1[\s\S]*red/);
  });

  it("reads adopted style sheets, without the disabled ones", () => {
    page("<head></head><body></body>");
    const used = new CSSStyleSheet();
    used.replaceSync("p { color: blue; }");
    const disabled = new CSSStyleSheet();
    disabled.replaceSync("p { color: black; }");
    disabled.disabled = true;
    document.adoptedStyleSheets = [used, disabled];

    const { adopted } = readPageStyles(document);

    expect(adopted).toHaveLength(1);
    expect(adopted[0]?.css).toContain("blue");
  });

  it("skips styles in parts a snapshot removes, so the order still matches", () => {
    page("<head><noscript><style>a {}</style></noscript><style></style></head><body></body>");
    const styles = document.querySelectorAll("style");
    styles[styles.length - 1]?.sheet?.insertRule("h1 { color: red; }");

    expect(readPageStyles(document).inline).toHaveLength(1);
  });

  it("keeps going when a style sheet can't be read", () => {
    page("<head><style></style></head><body></body>");
    vi.spyOn(styleSheet(0), "cssRules", "get").mockImplementation(() => {
      throw new DOMException("not allowed", "SecurityError");
    });

    expect(readPageStyles(document)).toEqual({ inline: [null], adopted: [] });
  });

  it("doesn't change the page", () => {
    page("<head><style></style></head><body><p>Ad</p></body>");
    styleSheet(0).insertRule("h1 { color: red; }");
    const before = document.documentElement.outerHTML;

    readPageStyles(document);

    expect(document.documentElement.outerHTML).toBe(before);
  });
});
