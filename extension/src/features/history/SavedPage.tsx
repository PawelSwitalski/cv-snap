import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cleanPageHtml } from "@/features/job-ad/snapshot";
import { useLanguage, useT } from "@/lib/i18n/i18n";
import { cn } from "@/lib/utils";
import type { HistoryEntry } from "./history-entry";
import type { HistoryRepository } from "./history-repository";
import { ReaderView } from "./ReaderView";

/**
 * Sandbox of the saved page (story 004-open-saved-files): no `allow-scripts`, no
 * `allow-same-origin`, so page code can't run and the frame has a unique origin without any
 * `chrome.*` access. Links may open in a new tab, outside the sandbox.
 */
export const SAVED_PAGE_SANDBOX = "allow-popups allow-popups-to-escape-sandbox";

type Loaded =
  | { kind: "loading" }
  | { kind: "deleted" }
  /** `html` is null when no copy of the page was kept. */
  | { kind: "entry"; entry: HistoryEntry; html: string | null; adText: string };

type View = "original" | "reader";

async function load(history: HistoryRepository, adKey: string): Promise<Loaded> {
  const entry = adKey === "" ? null : await history.get(adKey);
  if (!entry) return { kind: "deleted" };
  const stored = entry.snapshot === "saved" ? await history.getSnapshot(adKey) : null;
  // Snapshots of 0.2.0 and 0.2.1 (also from a backup) block their own styles: clean them again for
  // display. The stored file stays as it is.
  const html = stored === null ? null : cleanPageHtml(stored, entry.url ?? "");
  return { kind: "entry", entry, html, adText: (await history.getAdText(adKey)) ?? "" };
}

/**
 * A saved job-ad page: the original look, or Reader view. Without a copy of the page there is only
 * Reader view, from the saved ad text.
 */
export function SavedPage({ adKey, history }: { adKey: string; history: HistoryRepository }) {
  const t = useT();
  const { language } = useLanguage();
  const [loaded, setLoaded] = useState<Loaded>({ kind: "loading" });
  const [view, setView] = useState<View>("original");

  useEffect(() => {
    let isCurrent = true;
    load(history, adKey).then(
      (result) => {
        if (isCurrent) setLoaded(result);
      },
      () => {
        if (isCurrent) setLoaded({ kind: "deleted" });
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [history, adKey]);

  useEffect(() => {
    document.title = t("history_page_title");
  }, [t]);

  if (loaded.kind === "loading") return null;
  if (loaded.kind === "deleted") {
    return <p className="p-4 text-sm">{t("history_page_deleted")}</p>;
  }

  const { entry, html, adText } = loaded;
  const date = new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(
    new Date(entry.lastDownloadedAt),
  );
  return (
    <div className="flex h-screen flex-col">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted px-4 py-2 text-sm">
        <p className="min-w-0 break-words">
          {entry.url
            ? t("history_page_banner", date, entry.url)
            : t("history_page_banner_no_url", date)}
        </p>
        {html === null ? null : <ViewSwitch view={view} onChange={setView} />}
      </header>
      {html === null ? null : (
        // Kept while hidden, so switching back doesn't load the page again or lose the position.
        <iframe
          className={cn("w-full flex-1 border-0 bg-white", view !== "original" && "hidden")}
          sandbox={SAVED_PAGE_SANDBOX}
          srcDoc={html}
          title={t("history_page_title")}
        />
      )}
      {html === null || view === "reader" ? (
        <ReaderView
          entry={entry}
          html={html}
          adText={adText}
          note={
            html === null
              ? t(
                  entry.snapshot === "too-large"
                    ? "history_page_too_large"
                    : "history_page_text_only",
                )
              : undefined
          }
        />
      ) : null}
    </div>
  );
}

function ViewSwitch({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  const t = useT();
  return (
    <div role="group" aria-label={t("history_page_view")} className="flex gap-1">
      {(["original", "reader"] as const).map((option) => (
        <Button
          key={option}
          size="sm"
          variant={option === view ? "default" : "outline"}
          aria-pressed={option === view}
          onClick={() => {
            onChange(option);
          }}
        >
          {t(option === "original" ? "history_page_view_original" : "history_page_view_reader")}
        </Button>
      ))}
    </div>
  );
}
