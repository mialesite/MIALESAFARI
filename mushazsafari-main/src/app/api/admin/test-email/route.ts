import { NextResponse } from "next/server";
import { emailService } from "@/services/email/service";
import { authenticateAdmin } from "@/lib/server/admin-auth";
import { recipientSchema, readJson } from "@/lib/server/validation";

/**
 * Diagnostics and a test message are useful to staff and dangerous to anyone
 * else: this endpoint sends real mail from the company domain. The caller has to
 * present a verified, mailbox-confirmed staff ID token before any of it runs.
 */
export async function POST(request: Request) {
  const identity = await authenticateAdmin(request);
  if (!identity) {
    return NextResponse.json({ error: "Sign in as staff to run the mail diagnostic." }, { status: 401 });
  }

  const parsed = recipientSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter the address the diagnostic should be sent to." }, { status: 400 });
  }

  try {
    const diagnostic = await emailService.verifyConnection();

    if (!diagnostic.success) {
      return NextResponse.json(diagnostic, { status: 503 });
    }

    try {
      await emailService.sendDiagnostic(parsed.data.email);
      return NextResponse.json({
        ...diagnostic,
        message: `${diagnostic.message} Test email dispatched.`,
      });
    } catch (sendError: any) {
      console.error("[test-email] dispatch failed:", sendError?.code || sendError?.message);
      return NextResponse.json({
        ...diagnostic,
        success: false,
        message: "Connection verified, but dispatch failed.",
        errorDetail: String(sendError?.code || "unknown transport error"),
      }, { status: 500 });
    }
  } catch (error: any) {
    console.error("[test-email] diagnostic failed:", error?.code || error?.message);
    return NextResponse.json({
      success: false,
      message: "The diagnostic could not run.",
      errorDetail: String(error?.code || "unknown error"),
    }, { status: 500 });
  }
}
