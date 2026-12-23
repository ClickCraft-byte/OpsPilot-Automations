import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    // Honeypot: silently accept bot submissions without forwarding them.
    if (clean(payload.website, 200)) return NextResponse.json({ success: true });

    const name = clean(payload.name, 100);
    const email = clean(payload.email, 254);
    const business = clean(payload.business, 140);
    const need = clean(payload.need, 3000);

    if (!name || !email || need.length < 10) {
      return NextResponse.json({ success: false, error: "Please complete the required fields." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json({ success: false, error: "The enquiry service is not configured yet." }, { status: 503 });
    }

    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New OpsPilot enquiry from ${name}`,
        from_name: "OpsPilot Automations Website",
        name,
        email,
        business: business || "Not provided",
        message: need,
        botcheck: "",
      }),
      cache: "no-store",
    });

    const result = await upstream.json();
    if (!upstream.ok || result.success !== true) {
      return NextResponse.json({ success: false, error: "The email service could not accept the enquiry." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: "Unable to process the enquiry." }, { status: 400 });
  }
}
