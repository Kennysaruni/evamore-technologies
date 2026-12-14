import { SITE } from "@/src/config/site";

export interface ContactEmailPayload {
  name: string;
  business: string;
  email: string;
  phone?: string | null;
  website?: string | null;
  plan?: string | null;
  message: string;
}

const DESTINATION_EMAIL = SITE.email;
const DEFAULT_APEX_FROM =
  "Evamore Technologies <noreply@evamoretechnologies.com>";
const PHONE_PLACEHOLDER_EMAIL = "phone-inquiry@evamoretechnologies.com";

interface ResendDomainRecord {
  name?: string;
  status?: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function postToResend(
  apiKey: string,
  from: string,
  payload: ContactEmailPayload
): Promise<Response> {
  const hasRealVisitorEmail =
    Boolean(payload.email) && payload.email !== PHONE_PLACEHOLDER_EMAIL;

  const safeName = escapeHtml(payload.name);
  const safeBusiness = escapeHtml(payload.business);
  const safeEmail = hasRealVisitorEmail
    ? escapeHtml(payload.email)
    : "Not provided (phone inquiry)";
  const safePhone = escapeHtml(payload.phone || "Not provided");
  const safeWebsite = escapeHtml(payload.website || "Not provided");
  const safePlan = escapeHtml(
    payload.plan || "Free Quote / Live Site Preview"
  );
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, "<br />");

  const textBody = [
    "New Evamore Technologies Website Inquiry",
    "========================================",
    `Name: ${payload.name}`,
    `Business Name: ${payload.business}`,
    hasRealVisitorEmail
      ? `Email: ${payload.email}`
      : `Phone / Direct Contact: ${payload.phone || "Not provided"}`,
    `Phone: ${payload.phone || "Not provided"}`,
    `Website URL: ${payload.website || "Not provided"}`,
    `Selected Plan / Service: ${payload.plan || "Free Quote / Live Site Preview"}`,
    "",
    "What They Need:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #121214; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #FF6B00;">New Website &amp; Quote Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: 600; width: 170px;">Name:</td><td>${safeName}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Business Name:</td><td>${safeBusiness}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">${hasRealVisitorEmail ? "Email:" : "Phone / Contact:"}</td><td>${hasRealVisitorEmail ? `<a href="mailto:${safeEmail}">${safeEmail}</a>` : safePhone}</td></tr>
        ${hasRealVisitorEmail ? `<tr><td style="padding: 6px 0; font-weight: 600;">Phone:</td><td>${safePhone}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; font-weight: 600;">Current Website:</td><td>${safeWebsite}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Selected Plan/Service:</td><td>${safePlan}</td></tr>
      </table>
      <div style="padding: 14px 16px; background: #FDF3EE; border-radius: 12px; border: 1px solid #E4E4E7;">
        <p style="margin: 0 0 6px; font-weight: 600;">What They Need:</p>
        <p style="margin: 0;">${safeMessage}</p>
      </div>
    </div>
  `;

  const requestBody: Record<string, unknown> = {
    from,
    to: [DESTINATION_EMAIL],
    subject: `New Quote Request: ${payload.business} (${payload.name})`,
    html: htmlBody,
    text: textBody,
  };

  if (hasRealVisitorEmail) {
    requestBody.reply_to = payload.email;
  }

  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });
}

export async function sendContactEmail(
  payload: ContactEmailPayload
): Promise<{ id?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY environment variable is not configured.");
  }

  const configuredFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const initialFrom = configuredFrom || DEFAULT_APEX_FROM;

  const response = await postToResend(apiKey, initialFrom, payload);

  if (!response.ok) {
    const firstStatus = response.status;
    const firstError = await response.text();

    if (!configuredFrom && (firstStatus === 403 || firstStatus === 422)) {
      try {
        const domainsResponse = await fetch("https://api.resend.com/domains", {
          headers: { Authorization: `Bearer ${apiKey}` },
        });
        if (domainsResponse.ok) {
          const domainsJson = (await domainsResponse.json()) as {
            data?: ResendDomainRecord[];
          };
          const verifiedDomains = (domainsJson.data ?? []).filter(
            (d): d is { name: string; status: string } =>
              Boolean(d.name) && d.status === "verified"
          );
          const verifiedSubdomain =
            verifiedDomains.find(
              (d) =>
                d.name.endsWith("evamoretechnologies.com") &&
                d.name !== "evamoretechnologies.com"
            ) ??
            verifiedDomains.find(
              (d) => d.name !== "evamoretechnologies.com"
            );

          if (verifiedSubdomain) {
            const retryFrom = `Evamore Technologies <noreply@${verifiedSubdomain.name}>`;
            const retryResponse = await postToResend(
              apiKey,
              retryFrom,
              payload
            );
            if (retryResponse.ok) {
              const retryData = (await retryResponse.json()) as { id?: string };
              return { id: retryData.id };
            }
          }
        }
      } catch {
        // Fall through to surface the real initial error below.
      }
    }

    throw new Error(
      `Resend API error (${firstStatus}) using from="${initialFrom}": ${firstError}`
    );
  }

  const data = (await response.json()) as { id?: string };
  return { id: data.id };
}
