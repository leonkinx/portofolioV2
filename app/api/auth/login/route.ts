import { NextResponse } from "next/server";
import { adminCookieName, createSession, validCredentials } from "@/lib/auth";
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (!validCredentials(String(body.email || ""), String(body.password || ""))) return NextResponse.json({ error: "Email atau password salah." }, { status: 401 });
  const response = NextResponse.json({ ok: true }); response.cookies.set(adminCookieName, createSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 }); return response;
}
