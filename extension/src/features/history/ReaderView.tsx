import { useMemo } from "react";
import { useT } from "@/lib/i18n/i18n";
import { cn } from "@/lib/utils";
import type { HistoryEntry } from "./history-entry";
import { readerBlocks, type Block, type Inline } from "./reader-content";

const HEADING_CLASS = {
  2: "mt-8 text-xl font-semibold",
  3: "mt-6 text-lg font-semibold",
  4: "mt-4 font-semibold",
} as const;

/** Page headings start at h2: the h1 is the ad's title above them. */
function headingLevel(level: number, top: number): keyof typeof HEADING_CLASS {
  const relative = level - top;
  return relative <= 0 ? 2 : relative === 1 ? 3 : 4;
}

const LINK_CLASS = "text-primary underline underline-offset-4";

function InlineText({ content }: { content: Inline[] }) {
  return content.map(({ text, bold, italic, href }, index) => {
    const className = cn(bold && "font-semibold", italic && "italic", href && LINK_CLASS);
    return href ? (
      <a key={index} className={className} href={href} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    ) : (
      <span key={index} className={className || undefined}>
        {text}
      </span>
    );
  });
}

function BlockView({ block, topLevel }: { block: Block; topLevel: number }) {
  if (block.type === "paragraph") {
    return (
      <p className="mt-3">
        <InlineText content={block.content} />
      </p>
    );
  }
  if (block.type === "heading") {
    const level = headingLevel(block.level, topLevel);
    const Heading = ({ 2: "h2", 3: "h3", 4: "h4" } as const)[level];
    return (
      <Heading className={HEADING_CLASS[level]}>
        <InlineText content={block.content} />
      </Heading>
    );
  }
  const List = block.ordered ? "ol" : "ul";
  return (
    <List className={cn("mt-3 space-y-1 pl-6", block.ordered ? "list-decimal" : "list-disc")}>
      {block.items.map((item, index) => (
        <li key={index}>
          <InlineText content={item} />
        </li>
      ))}
    </List>
  );
}

interface ReaderViewProps {
  entry: HistoryEntry;
  /** The saved page, or null when only the ad text was kept. */
  html: string | null;
  adText: string;
  /** Why there is only the ad text. */
  note?: string;
}

/** The saved ad in cv-snap's own typography (story 003-reader-view). Loads nothing. */
export function ReaderView({ entry, html, adText, note }: ReaderViewProps) {
  const t = useT();
  const blocks = useMemo(
    () => readerBlocks({ html, adText, title: entry.title }),
    [html, adText, entry.title],
  );
  const topLevel = Math.min(
    6,
    ...blocks.map((block) => (block.type === "heading" ? block.level : 6)),
  );
  const url = entry.url && /^https?:\/\//i.test(entry.url) ? entry.url : null;
  return (
    <main className="flex-1 overflow-auto">
      <article className="mx-auto max-w-[62ch] px-4 py-8 text-base leading-relaxed break-words">
        {note ? <p className="mb-6 text-muted-foreground">{note}</p> : null}
        <h1 className="text-2xl font-semibold">{entry.title || t("history_page_title")}</h1>
        {entry.company ? <p className="mt-1 text-muted-foreground">{entry.company}</p> : null}
        {url ? (
          <p className="mt-1">
            <a className={LINK_CLASS} href={url} target="_blank" rel="noopener noreferrer">
              {t("history_open_ad")}
            </a>
          </p>
        ) : null}
        {blocks.map((block, index) => (
          <BlockView key={index} block={block} topLevel={topLevel} />
        ))}
      </article>
    </main>
  );
}
