export interface IntentAttribution {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
}

export type IntentMeta = Record<
  string,
  string | number | boolean | null | undefined
>;

const STORAGE_KEY = "evamore_utm_attribution";

function cleanParam(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 120) : null;
}

function readUtmsFromLocation(): Omit<IntentAttribution, "referrer"> {
  if (typeof window === "undefined") {
    return { utm_source: null, utm_medium: null, utm_campaign: null };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: cleanParam(params.get("utm_source")),
    utm_medium: cleanParam(params.get("utm_medium")),
    utm_campaign: cleanParam(params.get("utm_campaign")),
  };
}

/**
 * Persists landing UTM parameters and initial referrer into sessionStorage so
 * attribution survives multi-page navigation before a visitor clicks a CTA.
 */
export function persistLandingAttribution(): void {
  if (typeof window === "undefined") return;

  const currentUtms = readUtmsFromLocation();
  const hasCurrentUtm = Boolean(
    currentUtms.utm_source || currentUtms.utm_medium || currentUtms.utm_campaign
  );

  let existing: Partial<IntentAttribution> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      existing = JSON.parse(raw) as Partial<IntentAttribution>;
    }
  } catch {
    // sessionStorage unavailable (private browsing / restricted storage)
  }

  const merged: IntentAttribution = {
    utm_source: hasCurrentUtm
      ? currentUtms.utm_source
      : cleanParam(existing.utm_source ?? null),
    utm_medium: hasCurrentUtm
      ? currentUtms.utm_medium
      : cleanParam(existing.utm_medium ?? null),
    utm_campaign: hasCurrentUtm
      ? currentUtms.utm_campaign
      : cleanParam(existing.utm_campaign ?? null),
    referrer:
      cleanParam(existing.referrer ?? null) ??
      cleanParam(document.referrer || null),
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota / access errors
  }
}

/**
 * Retrieves persisted attribution from sessionStorage, falling back to
 * the current URL query string and document.referrer.
 */
export function getStoredAttribution(): IntentAttribution {
  if (typeof window === "undefined") {
    return {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      referrer: null,
    };
  }

  let stored: Partial<IntentAttribution> | null = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<IntentAttribution>;
    }
  } catch {
    stored = null;
  }

  const fallbackUtms = readUtmsFromLocation();
  return {
    utm_source: cleanParam(stored?.utm_source ?? fallbackUtms.utm_source),
    utm_medium: cleanParam(stored?.utm_medium ?? fallbackUtms.utm_medium),
    utm_campaign: cleanParam(stored?.utm_campaign ?? fallbackUtms.utm_campaign),
    referrer: cleanParam(stored?.referrer ?? (document.referrer || null)),
  };
}

/**
 * Fires a lightweight, non-blocking high-intent CTA conversion beacon to
 * `/api/track-intent` using navigator.sendBeacon with fetch keepalive fallback.
 */
export function trackIntent(action: string, meta?: IntentMeta): void {
  if (typeof window === "undefined") return;
  if (navigator.webdriver === true) return;

  const cleanAction = action.trim().slice(0, 80);
  if (!cleanAction) return;

  const attribution = getStoredAttribution();
  const payload = {
    action: cleanAction,
    pathname: window.location.pathname,
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    referrer: attribution.referrer,
    timestamp: new Date().toISOString(),
    ...(meta ? { meta } : {}),
  };

  const body = JSON.stringify(payload);

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/track-intent", blob)) {
        return;
      }
    }
  } catch {
    // Fall back to fetch keepalive below
  }

  try {
    void fetch("/api/track-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never throw or block UI navigation
  }
}
