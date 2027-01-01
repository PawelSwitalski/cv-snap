import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { historyEntry } from "../../../test/history-fixtures";
import { SNAPSHOT_CSP } from "@/features/job-ad/snapshot";
import { I18nProvider } from "@/lib/i18n/i18n";
import { formatMessage, type MessageKey } from "@/lib/i18n/messages";
import { createMemoryStore } from "@/lib/storage/local-store";
import { createMemoryHistoryRepository } from "./history-repository";
import { SAVED_PAGE_SANDBOX, SavedPage } from "./SavedPage";

const en = (key: MessageKey, ...subs: string[]) => formatMessage("en", key, subs);
const pdf = () => new Blob(["%PDF"], { type: "application/pdf" });
/** `historyEntry()` was last downloaded on 1 November 2026. */
const SAVED_ON = "November 1, 2026";

function show(history: ReturnType<typeof createMemoryHistoryRepository>, adKey: string) {
  render(
    <I18nProvider store={createMemoryStore()} browserLanguage="en-US">
      <SavedPage adKey={adKey} history={history} />
    </I18nProvider>,
  );
}

describe("SavedPage", () => {
  it("shows the saved page in a sandbox without scripts or the extension's origin", async () => {
    const history = createMemoryHistoryRepository();
    await history.put(historyEntry(), { pdf: pdf(), adText: "ad", snapshot: "<p>Saved ad</p>" });

    show(history, historyEntry().adKey);

    const frame = await screen.findByTitle<HTMLIFrameElement>(en("history_page_title"));
    expect(frame.getAttribute("sandbox")).toBe(SAVED_PAGE_SANDBOX);
    expect(SAVED_PAGE_SANDBOX).not.toContain("allow-scripts");
    expect(SAVED_PAGE_SANDBOX).not.toContain("allow-same-origin");
    expect(frame.getAttribute("srcdoc")).toContain("<body><p>Saved ad</p></body>");
    expect(
      screen.getByText(en("history_page_banner", SAVED_ON, "https://jobs.example.com/1")),
    ).toBeTruthy();
  });

  it("gives a page saved by 0.2.1 the current policy, and leaves the stored file alone", async () => {
    const history = createMemoryHistoryRepository();
    const old =
      '<!doctype html>\n<html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" ' +
      `content="default-src * data: blob:; script-src 'none'"><style>p { color: red }</style></head>` +
      "<body><p>Saved ad</p></body></html>";
    await history.put(historyEntry(), { pdf: pdf(), adText: "ad", snapshot: old });

    show(history, historyEntry().adKey);

    const frame = await screen.findByTitle<HTMLIFrameElement>(en("history_page_title"));
    const shown = new DOMParser().parseFromString(frame.getAttribute("srcdoc") ?? "", "text/html");
    const policies = [...shown.querySelectorAll("meta[http-equiv]")];
    expect(policies.map((meta) => meta.getAttribute("content"))).toEqual([SNAPSHOT_CSP]);
    expect(shown.querySelector("style")?.textContent).toBe("p { color: red }");
    expect(await history.getSnapshot(historyEntry().adKey)).toBe(old);
  });

  it("switches to Reader view and back with the keyboard, keeping the page loaded", async () => {
    const user = userEvent.setup();
    const history = createMemoryHistoryRepository();
    await history.put(historyEntry(), {
      pdf: pdf(),
      adText: "Senior Frontend Developer\nWymagania\n- React",
      snapshot:
        "<nav>Menu</nav><section><h3>Wymagania</h3><ul><li>React</li></ul></section>" +
        '<img src="https://jobs.example.com/a.png">',
    });
    show(history, historyEntry().adKey);
    const frame = await screen.findByTitle(en("history_page_title"));
    const reader = screen.getByRole("button", { name: en("history_page_view_reader") });
    expect(reader.getAttribute("aria-pressed")).toBe("false");

    reader.focus();
    await user.keyboard("{Enter}");

    expect(reader.getAttribute("aria-pressed")).toBe("true");
    const main = screen.getByRole("main");
    expect(within(main).getByRole("heading", { level: 1 }).textContent).toBe(historyEntry().title);
    expect(within(main).getByText("Acme")).toBeTruthy();
    expect(within(main).getByRole("heading", { level: 2, name: "Wymagania" })).toBeTruthy();
    expect(within(main).getByRole("listitem").textContent).toBe("React");
    expect(main.querySelector("img, iframe")).toBeNull();
    expect(main.textContent).not.toContain("Menu");

    await user.click(screen.getByRole("button", { name: en("history_page_view_original") }));
    expect(screen.queryByRole("main")).toBeNull();
    expect(screen.getByTitle(en("history_page_title"))).toBe(frame);
  });

  it.each([
    ["too-large", "history_page_too_large"],
    ["none", "history_page_text_only"],
  ] as const)("shows the ad text when the snapshot is %s", async (snapshot, note) => {
    const history = createMemoryHistoryRepository();
    await history.put(historyEntry({ snapshot }), { pdf: pdf(), adText: "Wymagania: React" });

    show(history, historyEntry().adKey);

    expect(await screen.findByText(en(note))).toBeTruthy();
    expect(screen.getByText("Wymagania: React")).toBeTruthy();
    expect(screen.queryByTitle(en("history_page_title"))).toBeNull();
    expect(screen.queryByRole("group", { name: en("history_page_view") })).toBeNull();
  });

  it("says so for a selection captured without an address", async () => {
    const history = createMemoryHistoryRepository();
    await history.put(historyEntry({ url: null, snapshot: "none" }), { pdf: pdf(), adText: "x" });

    show(history, historyEntry().adKey);

    expect(await screen.findByText(en("history_page_banner_no_url", SAVED_ON))).toBeTruthy();
  });

  it("says the entry was deleted when it's gone", async () => {
    show(createMemoryHistoryRepository(), "gone");

    expect(await screen.findByText(en("history_page_deleted"))).toBeTruthy();
  });
});
