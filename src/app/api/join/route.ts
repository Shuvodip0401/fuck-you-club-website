import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface JoinRequestBody {
  email?: unknown;
}

interface AppsScriptResponse {
  ok?: boolean;
  success?: boolean;
  duplicate?: boolean;
  status?: string;
  error?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: JoinRequestBody;
  try {
    body = (await request.json()) as JoinRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const rawEmail = typeof body.email === "string" ? body.email : "";
  const email = rawEmail.trim().toLowerCase();

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const webAppUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  const secret = process.env.GOOGLE_SHEETS_SECRET?.trim();

  if (!webAppUrl || !secret) {
    console.error(
      "[/api/join] Missing GOOGLE_SHEETS_WEB_APP_URL or GOOGLE_SHEETS_SECRET",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Invitation service is not configured. Set GOOGLE_SHEETS_SECRET on the server.",
      },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(webAppUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        token: secret,
        secret,
        source: "fuckyouclub.xyz",
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const rawText = await response.text();
    let data: AppsScriptResponse = {};
    try {
      data = JSON.parse(rawText) as AppsScriptResponse;
    } catch {
      // Apps Script may return plain text or HTML on auth/deployment errors
    }

    const combinedMessage = `${data.error ?? ""} ${data.message ?? ""} ${rawText}`;
    const isDuplicate =
      response.status === 409 ||
      data.duplicate === true ||
      data.status === "duplicate" ||
      /already|duplicate|exists/i.test(combinedMessage);

    if (isDuplicate) {
      return NextResponse.json(
        {
          ok: false,
          duplicate: true,
          error: "This email is already on the list.",
        },
        { status: 409 },
      );
    }

    const isExplicitFailure =
      !response.ok ||
      data.ok === false ||
      data.success === false ||
      data.status === "error" ||
      Boolean(data.error);

    if (isExplicitFailure) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data.error ||
            data.message ||
            "Unable to process your request right now. Please try again.",
        },
        { status: response.ok ? 502 : response.status },
      );
    }

    return NextResponse.json(
      { ok: true, message: "YOU'RE ON THE LIST." },
      { status: 200 },
    );
  } catch (error) {
    console.error("[/api/join] Failed to reach Apps Script:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to the invitation service. Please try again.",
      },
      { status: 502 },
    );
  }
}
