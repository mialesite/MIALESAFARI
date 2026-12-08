import { z } from "zod";

/**
 * One schema per public-facing endpoint. The browser is not the authority on
 * what arrives: nothing is forwarded to the mail transport, or into a subject
 * line, before it has been shaped and bounded here.
 */

const name = z.string().trim().min(1).max(120);
const email = z.string().trim().toLowerCase().email().max(254);
const shortText = (max: number) => z.string().trim().max(max).optional();

export const contactSchema = z.object({
  fullName: name,
  email,
  phone: shortText(32),
  travelWindow: shortText(80),
  partySize: shortText(32),
  message: z.string().trim().min(1).max(4000),
});

export const bookingSchema = z.object({
  fullName: name,
  email,
  startDate: shortText(40),
  endDate: shortText(40),
  adults: z.coerce.number().int().min(0).max(30).optional(),
  children: z.coerce.number().int().min(0).max(30).optional(),
  nationality: shortText(80),
  tier: shortText(40),
  budget: z.coerce.number().min(0).max(1_000_000).nullish(),
  requests: z.string().trim().max(2000).optional(),
});

export const recipientSchema = z.object({ email });

const money = z.coerce.number().min(0).max(100_000_000);

export const orderSchema = z.object({
  customerName: name,
  email,
  phone: shortText(32),
  address: shortText(300),
  currency: shortText(8),
  totalPrice: money.optional(),
  items: z
    .array(z.object({ name: z.string().trim().min(1).max(120), quantity: z.coerce.number().int().min(1).max(1000), price: money }))
    .min(1)
    .max(50),
});

/**
 * Reads a JSON body with a hard ceiling. The declared length is checked before
 * the body is touched so an oversized request never has to be buffered.
 */
export async function readJson(
  request: Request,
  maxBytes = 64 * 1024,
): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > maxBytes) return null;
  const text = await request.text().catch(() => "");
  if (text.length > maxBytes) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
