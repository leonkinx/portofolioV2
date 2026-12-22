import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
export async function POST(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await request.formData(); const file = form.get("file");
  if (!(file instanceof File) || file.size > 5 * 1024 * 1024 || !file.type.startsWith("image/")) return NextResponse.json({ error: "Pilih gambar maksimal 5 MB." }, { status: 400 });
  const db = getSupabase(); if (!db) return NextResponse.json({ error: "Konfigurasi Supabase belum diisi." }, { status: 503 });
  const ext = file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "jpg"; const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from("portfolio").upload(path, file, { contentType: file.type, upsert: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ url: db.storage.from("portfolio").getPublicUrl(path).data.publicUrl });
}
