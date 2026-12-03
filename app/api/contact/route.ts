import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/db";
import { sendContactEmail } from "@/lib/email";

interface ContactRequestBody {
  name?: string;
  business?: string;
  email?: string;
  phone?: string;
  website?: string;
  plan?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = body.name?.trim() ?? "";
    const business = body.business?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() || null;
    const website = body.website?.trim() || null;
    const plan = body.plan?.trim() || null;
    const message = body.message?.trim() ?? "";

    if (!name || !business || !email || !message) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please complete all required fields: name, business name, email, and project details.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid email address.",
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
          email,
          phone,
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
      email,
      phone,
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
        error:
          "We could not send your request automatically right now. Please email kenny@evamoretechnologies.com directly.",
      },
      { status: 500 }
    );
  }
}
