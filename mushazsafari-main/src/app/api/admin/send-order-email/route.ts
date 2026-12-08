import { NextResponse } from "next/server";
import { emailService } from "@/services/email/service";
import { authenticateAdmin } from "@/lib/server/admin-auth";
import { orderSchema, readJson } from "@/lib/server/validation";

/**
 * Sends a ticket to the office and to the customer named in the order, so an
 * unguarded version of this route is an open relay with attacker-chosen
 * recipient and attacker-written content. Both are now refused unless the caller
 * holds a verified staff token, and the order is rebuilt from a schema before
 * anything reaches a template.
 */
export async function POST(request: Request) {
  const identity = await authenticateAdmin(request);
  if (!identity) {
    return NextResponse.json({ error: "Sign in as staff to send a ticket." }, { status: 401 });
  }

  const body = await readJson(request);
  const parsed = orderSchema.safeParse((body as any)?.order);
  if (!parsed.success) {
    return NextResponse.json({ error: "The order is missing fields or has values out of range." }, { status: 400 });
  }

  try {
    const signature = await emailService.getCompanySignature();
    await emailService.sendOrderNotification(parsed.data, signature);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[send-order-email] failed:", error?.code || error?.message);
    return NextResponse.json({ error: "The ticket could not be sent." }, { status: 502 });
  }
}
