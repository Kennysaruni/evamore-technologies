import { NextResponse } from "next/server";

const BOT_OR_SCANNER_UA_PATTERN =
  /bot|crawl|spider|slurp|headless|phantom|playwright|puppeteer|selenium|webdriver|curl|wget|python-requests|python-urllib|httpx|aiohttp|axios|node-fetch|undici|go-http-client|java\/|ruby|perl|php|postman|insomnia|safelinks|atp|proofpoint|mimecast|barracuda|fortiguard|symantec|sophos|spamhaus|linkchecker|urlscan|virustotal|censys|shodan|uptime|pingdom|statuscake|datadog|newrelic|facebookexternalhit|twitterbot|slackbot|discordbot|linkedinbot|whatsapp|telegrambot|preview/i;

interface TrackIntentRequestBody {
  action?: unknown;
  pathname?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  referrer?: unknown;
  timestamp?: unknown;
  meta?: unknown;
}

function cleanString(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLen) : null;
}

function sanitizeMeta(
  raw: unknown
): Record<string, string | number | boolean | null> | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 12);
  const result: Record<string, string | number | boolean | null> = {};

  for (const [key, value] of entries) {
    const cleanKey = key.trim().slice(0, 40);
    if (!cleanKey) continue;

    if (typeof value === "string") {
      result[cleanKey] = value.trim().slice(0, 120);
    } else if (
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      result[cleanKey] = value;
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

function isAutomatedRequest(request: Request): boolean {
  const ua = request.headers.get("user-agent")?.trim() ?? "";
  if (!ua || BOT_OR_SCANNER_UA_PATTERN.test(ua)) {
    return true;
  }

  const secPurpose = (request.headers.get("sec-purpose") ?? "").toLowerCase();
  const purpose = (request.headers.get("purpose") ?? "").toLowerCase();
  if (
    secPurpose.includes("prefetch") ||
    secPurpose.includes("preview") ||
    purpose.includes("prefetch") ||
    purpose.includes("preview")
  ) {
    return true;
  }

  return false;
}

export async function POST(request: Request) {
  const noStoreHeaders = { "Cache-Control": "no-store" };

  if (isAutomatedRequest(request)) {
    return NextResponse.json(
      { ok: true, filtered: true },
      { status: 200, headers: noStoreHeaders }
    );
  }

  let body: TrackIntentRequestBody;
  try {
    body = (await request.json()) as TrackIntentRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const action = cleanString(body.action, 80);
  if (!action) {
    return NextResponse.json(
      { ok: false, error: "Missing action" },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const pathname = cleanString(body.pathname, 200) ?? "/";
  const utmSource = cleanString(body.utm_source, 120);
  const utmMedium = cleanString(body.utm_medium, 120);
  const utmCampaign = cleanString(body.utm_campaign, 120);
  const referrer = cleanString(body.referrer, 250);
  const meta = sanitizeMeta(body.meta);

  console.info(
    JSON.stringify({
      event: "human_intent",
      timestamp: new Date().toISOString(),
      action,
      pathname,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      referrer,
      ...(meta ? { meta } : {}),
    })
  );

  return NextResponse.json(
    { ok: true },
    { status: 200, headers: noStoreHeaders }
  );
}
