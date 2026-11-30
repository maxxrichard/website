"use server";
import { db, schema, ensureReady } from "@/db";

export type ContactValues = { fullname: string; email: string; message: string };
export type ContactState = { ok: boolean; message: string; field?: keyof ContactValues; values?: ContactValues } | null;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const fullName = String(formData.get("fullname") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("website") ?? "");
  const values = { fullname: fullName, email, message };
  if (honeypot) return { ok: true, message: "Thanks! Your message has been sent." };
  if (!fullName) return { ok: false, field: "fullname", message: "Please enter your name.", values };
  if (!email) return { ok: false, field: "email", message: "Please enter your email address.", values };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, field: "email", message: "This email address is missing a domain, like name@example.com.", values };
  if (!message) return { ok: false, field: "message", message: "Please write a message.", values };
  if (message.length > 5000) return { ok: false, field: "message", message: `The message is ${message.length} characters long. Please keep it under 5000.`, values };
  await ensureReady();
  await db.insert(schema.messages).values({ fullName, email, message, createdAt: new Date().toISOString() });
  return { ok: true, message: "Thanks! Your message has been sent." };
}
