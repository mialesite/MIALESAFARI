import { NextResponse } from "next/server";
import { emailService } from "@/services/email/service";
import { contactSchema, readJson } from "@/lib/server/validation";

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return NextResponse.json({ error: "The enquiry could not be sent. Check the fields and try again." }, { status: 400 });
  }

  // The enquiry itself is stored by the browser in Firestore. This endpoint only
  // notifies the office, so a mail fault must never be reported as a lost enquiry.
  const signature = await emailService.getCompanySignature();
  const result = await emailService.trySendContactInquiry(parsed.data, signature);

  return NextResponse.json({ success: true, emailSent: result.sent });
}
