import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "leo_admin_session";
function signature(value: string) { return createHmac("sha256", process.env.SESSION_SECRET || "local-development-secret-change-me").update(value).digest("hex"); }
export function validCredentials(email: string, password: string) { return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && (process.env.SESSION_SECRET || "").length >= 32 && email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD); }
export function createSession() { const value = `${process.env.ADMIN_EMAIL}:${Date.now()}`; return `${value}.${signature(value)}`; }
export function validSession(token?: string) {
  if (!token || (process.env.SESSION_SECRET || "").length < 32 || !process.env.ADMIN_EMAIL) return false;
  const dot = token.lastIndexOf("."); if (dot < 0) return false;
  const value = token.slice(0, dot), sig = token.slice(dot + 1);
  const expected = signature(value);
  if (sig.length !== expected.length) return false;
  try { return timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) && value.startsWith(`${process.env.ADMIN_EMAIL}:`) && Date.now() - Number(value.split(":").pop()) < 7 * 24 * 60 * 60 * 1000; } catch { return false; }
}
export async function isAdmin() { const c = await cookies(); return validSession(c.get(cookieName)?.value); }
export const adminCookieName = cookieName;
