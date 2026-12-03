type PendoTrackProperties = Record<string, string | number | boolean>;

type PendoAgent = {
  track: (event: string, properties?: PendoTrackProperties) => void;
};

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

const DAY_IN_MS = 24 * 60 * 60 * 1000;

/**
 * Sends a Pendo Track Event when the Pendo agent is loaded in the browser.
 * Tracking failures are swallowed so they never break the app flow.
 */
export function trackPendoEvent(
  event: string,
  properties: PendoTrackProperties = {}
) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.pendo?.track(event, properties);
  } catch (trackError) {
    console.warn("Pendo track event failed", trackError);
  }
}

/** Whole days elapsed since the given date, or -1 when it can't be parsed. */
export function getAgeInDays(value: string | Date) {
  const timestamp = new Date(value).getTime();

  if (Number.isNaN(timestamp)) {
    return -1;
  }

  return Math.max(0, Math.floor((Date.now() - timestamp) / DAY_IN_MS));
}

/** Counts whitespace-separated words without sending the text itself. */
export function countWords(text: string) {
  const trimmed = text.trim();

  return trimmed ? trimmed.split(/\s+/).length : 0;
}
