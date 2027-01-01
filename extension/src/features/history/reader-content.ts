import { TRUNCATION_MARKER } from "@cv-snap/shared";

/**
 * Reader view's content (story 003-reader-view): the saved ad as plain blocks. The page is
 * untrusted, so nothing of its HTML is passed on, only text and `http(s)` addresses; the view
 * builds its own elements from them.
 */
export interface Inline {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
}

export type Block =
  | { type: "heading"; level: number; content: Inline[] }
  | { type: "paragraph"; content: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] };

/** Share of the ad text a page must have for Reader view to read the page instead of the text. */
export const MIN_COVERAGE = 0.9;

/** Words compared at once: some ads are saved as one long line, where one difference is certain. */
const PIECE_WORDS = 12;

/** Lines up to this long are matched together with the next line (see `headingPieces`). */
const HEADING_WORDS = 5;

/** Never part of the ad's text: menus, dialogs (cookie banners), footers, controls and media. */
const SKIPPED = [
  "script,style,template,noscript,head,svg,canvas,video,audio,img,picture",
  "nav,footer,dialog,button,input,select,textarea,datalist",
  "[role=navigation],[role=contentinfo],[role=dialog],[role=alertdialog],[role=button]",
  "[hidden],[aria-hidden=true],[style*='display:none'],[style*='display: none']",
].join(",");

const BLOCK_TAGS = new Set(
  (
    "ADDRESS ARTICLE ASIDE BLOCKQUOTE BR DD DETAILS DIV DL DT FIGCAPTION FIGURE FORM HEADER HR " +
    "MAIN P PRE SECTION SUMMARY TABLE TBODY TD TH THEAD TR"
  ).split(" "),
);

/** Letters and digits only: spacing, bullets and case differ between the page and the ad text. */
function fold(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

/** The ad text in folded pieces of at most `PIECE_WORDS` words, never across lines. */
function adPieces(lines: string[]): string[] {
  const pieces = lines.flatMap((line) => {
    const words = line.split(/\s+/);
    return Array.from({ length: Math.ceil(words.length / PIECE_WORDS) }, (_, index) =>
      fold(words.slice(index * PIECE_WORDS, (index + 1) * PIECE_WORDS).join(" ")),
    );
  });
  return [...new Set(pieces)].filter((piece) => piece !== "");
}

/**
 * Short lines with the start of the next line. A heading like "Oferta" also occurs inside other
 * text, so on its own it wouldn't show that the ad's part has the heading.
 */
function headingPieces(lines: string[]): string[] {
  return lines.flatMap((line, index) => {
    const next = lines[index + 1];
    if (next === undefined || line.split(/\s+/).length > HEADING_WORDS) return [];
    return [fold(line) + fold(next.split(/\s+/).slice(0, PIECE_WORDS).join(" "))];
  });
}

/**
 * The ad in a saved page: the smallest part with everything of the saved ad text that the page has,
 * so no section is lost. Null when the page has too little of the text. The first line is the page's
 * title, which is often outside the ad and shown by the view itself, so it doesn't count.
 */
export function findAd(document: Document, adText: string): Element | null {
  const lines = adText.split("\n").filter((line) => line !== TRUNCATION_MARKER && fold(line));
  const adLines = lines.length > 1 ? lines.slice(1) : lines;
  const pieces = adPieces(adLines);
  if (pieces.length === 0) return null;

  // The page's folded text once, with each element's range in it.
  const ranges = new Map<Element, [start: number, end: number]>();
  let text = "";
  const walk = (element: Element) => {
    if (element.matches(SKIPPED)) return;
    const start = text.length;
    for (const child of element.childNodes) {
      if (child.nodeType === 3) text += fold(child.textContent ?? "");
      else if (child.nodeType === 1) walk(child as Element);
    }
    ranges.set(element, [start, text.length]);
  };
  walk(document.body);

  const present = pieces.filter((piece) => text.includes(piece));
  if (present.length < pieces.length * MIN_COVERAGE) return null;
  present.push(...headingPieces(adLines).filter((piece) => text.includes(piece)));
  const hasAll = (element: Element): boolean => {
    const range = ranges.get(element);
    if (!range) return false;
    const part = text.slice(...range);
    return present.every((piece) => part.includes(piece));
  };
  let ad: Element = document.body;
  for (;;) {
    const smaller = [...ad.children].find(hasAll);
    if (!smaller) return ad;
    ad = smaller;
  }
}

function safeHref(element: Element): string | undefined {
  const href = element.getAttribute("href") ?? "";
  return /^https?:\/\//i.test(href) ? href : undefined;
}

/** Joins runs of the same style, collapses spaces and trims the ends. */
function tidy(content: Inline[]): Inline[] {
  const result: Inline[] = [];
  for (const { text, ...style } of content) {
    const last = result.at(-1);
    let next = text.replace(/\s+/g, " ");
    if (!last || last.text.endsWith(" ")) next = next.trimStart();
    if (next === "") continue;
    const isSame =
      last?.bold === style.bold && last?.italic === style.italic && last?.href === style.href;
    if (last && isSame) last.text += next;
    else result.push({ text: next, ...style });
  }
  const last = result.at(-1);
  if (last) last.text = last.text.trimEnd();
  return result.filter(({ text }) => text !== "");
}

/** An element's text as blocks. */
export function blocksFromElement(root: Element): Block[] {
  const blocks: Block[] = [];
  let line: Inline[] = [];
  /** The list item being read; nested lists add their items to the same list. */
  let item: { list: Extract<Block, { type: "list" }> } | null = null;

  const flush = (heading?: number) => {
    const content = tidy(line);
    line = [];
    if (content.length === 0) return;
    if (item) item.list.items.push(content);
    else if (heading) blocks.push({ type: "heading", level: heading, content });
    else blocks.push({ type: "paragraph", content });
  };

  const walk = (node: Node, style: Omit<Inline, "text">) => {
    if (node.nodeType === 3) {
      line.push({ text: node.textContent ?? "", ...style });
      return;
    }
    if (node.nodeType !== 1) return;
    const element = node as Element;
    if (element.matches(SKIPPED)) return;
    const tag = element.tagName.toUpperCase();
    const children = (next = style) => {
      for (const child of element.childNodes) walk(child, next);
    };

    if (tag === "UL" || tag === "OL") {
      flush();
      const outer = item;
      if (outer) children();
      else {
        const list = { type: "list" as const, ordered: tag === "OL", items: [] };
        blocks.push(list);
        item = { list };
        children();
      }
      flush();
      item = outer;
    } else if (tag === "LI") {
      flush();
      children();
      flush();
    } else if (/^H[1-6]$/.test(tag)) {
      flush();
      children();
      flush(Number(tag[1]));
    } else if (BLOCK_TAGS.has(tag)) {
      // Inside a list item a block is part of the item, not a new one.
      if (item) line.push({ text: " ", ...style });
      else flush();
      children();
      if (item) line.push({ text: " ", ...style });
      else flush();
    } else if (tag === "B" || tag === "STRONG") children({ ...style, bold: true });
    else if (tag === "I" || tag === "EM") children({ ...style, italic: true });
    else if (tag === "A") {
      const href = safeHref(element);
      children(href ? { ...style, href } : style);
    } else children();
  };
  walk(root, {});
  flush();
  return blocks.filter((block) => block.type !== "list" || block.items.length > 0);
}

const BULLET = /^\s*[-–•·*▪●◦]\s+/;

/** The saved ad text as blocks: bulleted lines as lists, other lines as paragraphs. */
export function blocksFromText(text: string): Block[] {
  const blocks: Block[] = [];
  for (const line of text.split("\n")) {
    const isBullet = BULLET.test(line);
    const content = tidy([{ text: line.replace(BULLET, "") }]);
    if (content.length === 0) continue;
    const last = blocks.at(-1);
    if (!isBullet) blocks.push({ type: "paragraph", content });
    else if (last?.type === "list") last.items.push(content);
    else blocks.push({ type: "list", ordered: false, items: [content] });
  }
  return blocks;
}

function blockText(block: Block): string {
  const content = block.type === "list" ? block.items.flat() : block.content;
  return content.map(({ text }) => text).join("");
}

/** What Reader view shows: the ad found in the saved page, else the saved ad text. */
export function readerBlocks(input: {
  html: string | null;
  adText: string;
  title: string;
}): Block[] {
  const { html, adText, title } = input;
  let blocks: Block[] = [];
  if (html !== null) {
    const document = new DOMParser().parseFromString(html, "text/html");
    const ad = findAd(document, adText);
    if (ad) blocks = blocksFromElement(ad);
  }
  if (blocks.length === 0) blocks = blocksFromText(adText);
  // The view shows the title itself.
  const [first, ...rest] = blocks;
  return first && title !== "" && fold(blockText(first)) === fold(title) ? rest : blocks;
}
