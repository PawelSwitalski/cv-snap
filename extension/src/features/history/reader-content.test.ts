import { TRUNCATION_MARKER } from "@cv-snap/shared";
import { describe, expect, it } from "vitest";
import {
  blocksFromElement,
  blocksFromText,
  findAd,
  readerBlocks,
  type Block,
} from "./reader-content";

const AD_TEXT = [
  "Frontend Developer – Jobs",
  "Wymagania",
  "- React i TypeScript",
  "- Testy (Jest)",
  "Oferujemy",
  "- Praca zdalna",
].join("\n");

const AD = `
  <h1>Frontend Developer</h1>
  <h2>Wymagania</h2>
  <ul><li>React i <b>TypeScript</b></li><li>Testy (Jest)</li></ul>
  <h2>Oferujemy</h2>
  <ul><li>Praca zdalna</li></ul>`;

function parse(body: string): Document {
  return new DOMParser().parseFromString(`<html><body>${body}</body></html>`, "text/html");
}

function blocksOf(body: string): Block[] {
  return blocksFromElement(parse(body).body);
}

function allText(blocks: Block[]): string {
  return blocks
    .flatMap((block) => (block.type === "list" ? block.items.flat() : block.content))
    .map(({ text }) => text)
    .join(" ");
}

describe("findAd", () => {
  it("finds the smallest part with the ad, without the page around it", () => {
    const doc = parse(`<div>Other jobs</div><div><section id="ad">${AD}</section></div>`);

    expect(findAd(doc, AD_TEXT)?.id).toBe("ad");
  });

  it("takes a larger part when a section of the ad is outside the main one", () => {
    const doc = parse(`<div id="both">
      <section><h2>Wymagania</h2><p>${"React i TypeScript, testy. ".repeat(40)}</p></section>
      <section><h2>Oferujemy</h2></section></div><div>Other jobs</div>`);
    const text = `Title\nWymagania\n${"React i TypeScript, testy. ".repeat(40)}\nOferujemy`;

    expect(findAd(doc, text)?.id).toBe("both");
  });

  it("keeps a heading whose text also occurs inside the ad's list", () => {
    const doc = parse('<section id="ad"><h2>Test</h2><ul><li>Testy Jest</li></ul></section>');

    expect(findAd(doc, "Title\nTest\n- Testy Jest")?.id).toBe("ad");
  });

  it("finds an ad saved as one long line, even with a small difference", () => {
    const words = Array.from({ length: 200 }, (_, index) => `word${String(index)}`);
    const doc = parse(`<div id="ad"><p>${words.join(" ")}</p></div>`);
    const changed = words.with(50, "other").join(" ");

    expect(findAd(doc, `Title\n${changed}`)?.closest("#ad")).toBeTruthy();
  });

  it("gives up when the page doesn't have the ad text", () => {
    expect(findAd(parse("<p>The offer has expired.</p>"), AD_TEXT)).toBeNull();
    expect(findAd(parse(AD), "")).toBeNull();
  });

  it("ignores the marker of a shortened ad text", () => {
    const doc = parse(`<section id="ad">${AD}</section>`);

    expect(findAd(doc, `${AD_TEXT}\n${TRUNCATION_MARKER}`)?.id).toBe("ad");
  });
});

describe("blocksFromElement", () => {
  it("keeps headings, paragraphs, lists, bold, italic and links", () => {
    expect(
      blocksOf(
        '<h2>Role</h2><p>Work <b>with</b> <i>us</i>, <a href="https://a.example/x">more</a></p>' +
          "<ol><li>One</li><li><p>Two</p><p>parts</p></li></ol>",
      ),
    ).toEqual([
      { type: "heading", level: 2, content: [{ text: "Role" }] },
      {
        type: "paragraph",
        content: [
          { text: "Work " },
          { text: "with", bold: true },
          { text: " " },
          { text: "us", italic: true },
          { text: ", " },
          { text: "more", href: "https://a.example/x" },
        ],
      },
      { type: "list", ordered: true, items: [[{ text: "One" }], [{ text: "Two parts" }]] },
    ]);
  });

  it("reads nested lists as one list, without losing an item", () => {
    expect(blocksOf("<ul><li>A<ul><li>B</li></ul></li><li>C</li></ul>")).toEqual([
      { type: "list", ordered: false, items: [[{ text: "A" }], [{ text: "B" }], [{ text: "C" }]] },
    ]);
  });

  it("leaves out menus, cookie banners, footers, controls, hidden and active content", () => {
    const blocks = blocksOf(
      `<nav>Menu</nav><div role="dialog">Cookies</div><footer>Footer</footer>
       <form><input value="Mail"><button>Apply</button><p>The ad</p></form>
       <p hidden>Hidden</p><p style="display:none">Invisible</p>
       <script>alert(1)</script><style>p {}</style>`,
    );

    expect(allText(blocks)).toBe("The ad");
  });

  it("keeps only http(s) links; other addresses become plain text", () => {
    const blocks = blocksOf(
      '<p><a href="javascript:alert(1)">a</a> <a href="data:text/html,x">b</a> <a href="/c">c</a></p>',
    );

    expect(blocks).toEqual([{ type: "paragraph", content: [{ text: "a b c" }] }]);
  });
});

describe("blocksFromText", () => {
  it("keeps line breaks and turns bulleted lines into lists", () => {
    expect(blocksFromText("Wymagania:\n- React\n• Testy\n\nOferujemy\n– Zdalnie")).toEqual([
      { type: "paragraph", content: [{ text: "Wymagania:" }] },
      { type: "list", ordered: false, items: [[{ text: "React" }], [{ text: "Testy" }]] },
      { type: "paragraph", content: [{ text: "Oferujemy" }] },
      { type: "list", ordered: false, items: [[{ text: "Zdalnie" }]] },
    ]);
  });
});

describe("readerBlocks", () => {
  const html = `<html><body><nav>Menu</nav><section>${AD}</section></body></html>`;

  it("reads the page, without repeating the title the view shows", () => {
    const blocks = readerBlocks({ html, adText: AD_TEXT, title: "Frontend Developer" });

    expect(blocks[0]).toEqual({ type: "heading", level: 2, content: [{ text: "Wymagania" }] });
    expect(blocks).toHaveLength(4);
  });

  it.each([null, "<p>The offer has expired.</p>"])("uses the saved ad text for %s", (page) => {
    const blocks = readerBlocks({ html: page, adText: AD_TEXT, title: "" });

    expect(blocks).toEqual(blocksFromText(AD_TEXT));
  });
});
