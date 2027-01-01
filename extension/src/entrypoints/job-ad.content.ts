import { captureAd } from "@/features/job-ad/capture";
import {
  CaptureJobAdRequestSchema,
  MAX_PAGE_TITLE_CHARS,
  type CaptureResult,
} from "@/features/job-ad/messages";
import { readPageStyles } from "@/features/job-ad/page-styles";
import { startPageWatcher } from "@/features/job-ad/page-watcher";
import { snapshotPage } from "@/features/job-ad/snapshot";
import { logger } from "@/lib/logger";

declare global {
  interface Window {
    /** Set once per page so a re-injection (after a grant) doesn't run the script twice. */
    __cvSnapJobAdLoaded?: boolean;
  }
}

/**
 * cv-snap content script, registered at runtime only for granted sites (story
 * 002-dynamic-content-scripts). It reports whether the page is a job ad (story 003) and captures
 * the ad or the user's selection on request (stories 004 and 005). Page text is never logged.
 */
export default defineContentScript({
  // Not in the manifest; `matches` stays empty so WXT adds no host permissions.
  registration: "runtime",
  matches: [],
  main(ctx) {
    if (window.__cvSnapJobAdLoaded) return;
    window.__cvSnapJobAdLoaded = true;
    // Visible marker for the manual check (story 002); `debug` is hidden by Chrome's default level.
    if (import.meta.env.DEV) logger.info("job-ad content script ready");

    const watcher = startPageWatcher({
      document,
      getUrl: () => location.href,
      send: (message) => {
        browser.runtime.sendMessage(message).catch(() => {
          // Background asleep or extension reloaded: the next change resends.
        });
      },
      setTimeout: (callback, ms) => ctx.setTimeout(callback, ms),
      clearTimeout: (id) => {
        clearTimeout(id);
      },
      setInterval: (callback, ms) => ctx.setInterval(callback, ms),
      addWindowListener: (type, callback) => {
        ctx.addEventListener(window, type, callback);
      },
      observeMutations: (callback) => {
        const observer = new MutationObserver(callback);
        observer.observe(document.documentElement, { childList: true, subtree: true });
        return () => {
          observer.disconnect();
        };
      },
    });
    ctx.onInvalidated(() => {
      watcher.stop();
    });

    browser.runtime.onMessage.addListener(
      (message: unknown, _sender, sendResponse: (response: CaptureResult) => void) => {
        const request = CaptureJobAdRequestSchema.safeParse(message);
        if (!request.success) return false;
        const result = captureAd({
          document,
          url: location.href,
          selectionText: window.getSelection()?.toString() ?? null,
        });
        // The whole page, also for a manual selection: the history keeps what the ad looked like.
        sendResponse(
          result.ok && request.data.withSnapshot !== false
            ? {
                ...result,
                snapshot: snapshotPage(
                  document.documentElement.outerHTML,
                  location.href,
                  readPageStyles(document),
                ),
                pageTitle: document.title.slice(0, MAX_PAGE_TITLE_CHARS),
              }
            : result,
        );
        return false;
      },
    );
  },
});
