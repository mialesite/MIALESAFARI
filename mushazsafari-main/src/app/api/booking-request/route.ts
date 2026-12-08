import { NextResponse } from "next/server";
import { emailService } from "@/services/email/service";
import { bookingSchema, readJson } from "@/lib/server/validation";

export async function POST(request: Request) {
  const parsed = bookingSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "The request could not be sent. Check the fields and try again." }, { status: 400 });
  }

  // The booking record is written by the browser, so a transport fault here is
  // reported as "not emailed" rather than as a failure the visitor would retry.
  try {
    const signature = await emailService.getCompanySignature();
    const result = await emailService.trySendBookingRequest(parsed.data, signature);
    return NextResponse.json({ success: true, emailSent: result.sent });
  } catch (error) {
    console.error("[booking-request] unhandled failure:", (error as any)?.code || (error as any)?.message);
    return NextResponse.json({ error: "The request could not be processed." }, { status: 500 });
  }
}
