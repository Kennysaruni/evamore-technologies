"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";
import { persistLandingAttribution } from "@/lib/trackIntent";

const EMAIL_SETTLE_DELAY_MS = 500;
const EMAIL_DWELL_MS = 4000;
const ORGANIC_DWELL_MS = 2500;

const INTERACTION_EVENTS: Array<keyof WindowEventMap> = [
  "pointermove",
  "scroll",
  "touchstart",
  "keydown",
];

function isAutomatedBrowser(): boolean {
  if (typeof window === "undefined") return true;
  if (navigator.webdriver === true) return true;
  if (window.outerWidth === 0 && window.outerHeight === 0) return true;
  if (!navigator.languages || navigator.languages.length === 0) return true;
  return false;
}

export function HumanAnalytics() {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (isAutomatedBrowser()) return;

    persistLandingAttribution();

    const params = new URLSearchParams(window.location.search);
    const utmMedium = (params.get("utm_medium") ?? "").trim().toLowerCase();
    const utmSource = (params.get("utm_source") ?? "").trim().toLowerCase();
    const isEmailVisit =
      utmMedium === "email" || utmSource === "cold_email";
    const requiredDwellMs = isEmailVisit ? EMAIL_DWELL_MS : ORGANIC_DWELL_MS;

    let mounted = false;
    let visibleSince: number | null = null;
    let dwellTimer: number | null = null;

    const clearDwellTimer = () => {
      if (dwellTimer !== null) {
        window.clearTimeout(dwellTimer);
        dwellTimer = null;
      }
    };

    const cleanup = () => {
      clearDwellTimer();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      for (const evt of INTERACTION_EVENTS) {
        window.removeEventListener(evt, onInteraction);
      }
    };

    const mountAnalytics = () => {
      if (mounted) return;
      if (document.visibilityState !== "visible") return;
      mounted = true;
      cleanup();
      setShouldMount(true);
    };

    const startContinuousVisibleTimer = () => {
      if (mounted || document.visibilityState !== "visible") return;
      if (visibleSince === null) {
        visibleSince = Date.now();
      }
      clearDwellTimer();
      dwellTimer = window.setTimeout(() => {
        mountAnalytics();
      }, requiredDwellMs);
    };

    function onInteraction() {
      if (mounted) return;
      if (document.visibilityState !== "visible" || visibleSince === null) return;

      if (isEmailVisit) {
        if (Date.now() - visibleSince >= EMAIL_SETTLE_DELAY_MS) {
          mountAnalytics();
        }
        return;
      }

      mountAnalytics();
    }

    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        startContinuousVisibleTimer();
      } else {
        clearDwellTimer();
        visibleSince = null;
      }
    }

    document.addEventListener("visibilitychange", onVisibilityChange);
    for (const evt of INTERACTION_EVENTS) {
      window.addEventListener(evt, onInteraction, { passive: true });
    }

    if (document.visibilityState === "visible") {
      startContinuousVisibleTimer();
    }

    return cleanup;
  }, []);

  const beforeSend = useCallback(
    (event: BeforeSendEvent): BeforeSendEvent | null => {
      if (typeof document === "undefined") return null;
      if (document.visibilityState !== "visible") return null;
      if (typeof navigator !== "undefined" && navigator.webdriver === true) {
        return null;
      }

      try {
        const origin =
          typeof window !== "undefined"
            ? window.location.origin
            : "https://evamoretechnologies.com";
        const parsed = new URL(event.url, origin);
        const keptParams = new URLSearchParams();

        parsed.searchParams.forEach((value, key) => {
          if (key.toLowerCase().startsWith("utm_")) {
            keptParams.append(key, value);
          }
        });

        const search = keptParams.toString();
        const cleanedUrl = `${parsed.origin}${parsed.pathname}${
          search ? `?${search}` : ""
        }`;

        return {
          ...event,
          url: cleanedUrl,
        };
      } catch {
        return event;
      }
    },
    []
  );

  if (!shouldMount) return null;
  return <Analytics beforeSend={beforeSend} />;
}
