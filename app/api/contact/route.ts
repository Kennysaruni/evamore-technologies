import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { sendContactEmail } from "@/lib/email";
import { SITE } from "@/src/config/site";

interface ContactRequestBody {
  name?: string;
  business?: string;
  contact?: string;
  email?: string;
  phone?: string;
  website?: string;
  plan?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_INQUIRY_PLACEHOLDER_EMAIL =
  "phone-inquiry@evamoretechnologies.com";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = body.name?.trim() ?? "";
    const business = body.business?.trim() ?? "";
    const combinedContact = body.contact?.trim() ?? "";
    const rawEmail = body.email?.trim() ?? "";
    const rawPhone = body.phone?.trim() || null;
    const website = body.website?.trim() || null;
    const plan = body.plan?.trim() || null;
    const message = body.message?.trim() ?? "";

    let resolvedEmail = "";
    let resolvedPhone: string | null = rawPhone;

    if (combinedContact) {
      if (EMAIL_REGEX.test(combinedContact)) {
        resolvedEmail = combinedContact;
      } else {
        const digitsOnly = combinedContact.replace(/\D/g, "");
        if (digitsOnly.length < 7) {
          return NextResponse.json(
            {
              ok: false,
              error:
                "Please enter a valid email address or phone number (at least 7 digits).",
            },
            { status: 400 }
          );
        }
        resolvedPhone = combinedContact;
        resolvedEmail = PHONE_INQUIRY_PLACEHOLDER_EMAIL;
      }
    } else {
      if (!EMAIL_REGEX.test(rawEmail)) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please enter a valid email address.",
          },
          { status: 400 }
        );
      }
      resolvedEmail = rawEmail;
    }

    if (!name || !business || !resolvedEmail || !message) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please complete all required fields: name, business name, email or phone, and what you need.",
        },
        { status: 400 }
      );
    }

    // Save to Neon Postgres on a best-effort basis without blocking email delivery
    try {
      const prisma = getPrisma();
      const storedMessage = plan ? `[Plan/Service: ${plan}]\n${message}` : message;
      await prisma.quoteRequest.create({
        data: {
          name,
          businessName: business,
          email: resolvedEmail,
          phone: resolvedPhone,
          website,
          message: storedMessage,
        },
        select: { id: true },
      });
    } catch (dbError) {
      console.error("Optional database save in POST /api/contact failed:", dbError);
    }

    const emailResult = await sendContactEmail({
      name,
      business,
      email: resolvedEmail,
      phone: resolvedPhone,
      website,
      plan,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        id: emailResult.id ?? null,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not send your request automatically right now. Please email ${SITE.email} directly.`,
      },
      { status: 500 }
    );
  }
}
