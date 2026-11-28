// Optional PostHog product analytics for the public demo (AIPH3 Q4.3).
// The project token is a browser ingestion token, read at build time from VITE_POSTHOG_PROJECT_TOKEN
// (kept in the git-ignored .env.local). Never use a personal API key here.
const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN as string | undefined;
const host =
  (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || "https://eu.i.posthog.com";

/** True when this build was made with a PostHog project token. */
export const analyticsConfigured = Boolean(token);

/** Analytics runs only with a token and never in automated browsers (tests, CI, scripted checks). */
export function analyticsAllowed(options: { token?: string; webdriver?: boolean }) {
  return Boolean(options.token) && !options.webdriver;
}

export async function initAnalytics(): Promise<boolean> {
  if (!analyticsAllowed({ token, webdriver: navigator.webdriver })) return false;
  const { default: posthog } = await import("posthog-js");
  posthog.init(token!, {
    api_host: host,
    defaults: "2026-08-30",
    autocapture: true,
    capture_pageview: "history_change",
    disable_session_recording: true,
    persistence: "localStorage",
  });
  return true;
}
