import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { initialPortfolio } from "@/data/portfolio";
const tables = ["projects", "experiences", "certificates", "awards", "profile"] as const;
type Table = typeof tables[number];
export async function GET(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = getSupabase(); if (!db) return NextResponse.json({ data: initialPortfolio, demo: true });
  const entries = await Promise.all(tables.map(table => (table === "profile" ? db.from(table).select("*") : db.from(table).select("*").order("created_at", { ascending: false })).then(r => [table, r] as const)));
  const data: Record<string, unknown> = {}; for (const [table, result] of entries) data[table] = table === "profile" ? result.data?.[0] || initialPortfolio.profile : result.data || [];
  return NextResponse.json({ data });
}
export async function POST(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { table, record } = await request.json().catch(() => ({})) as { table?: string; record?: Record<string, unknown> };
  if (!tables.includes(table as Table) || !record) return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  const db = getSupabase(); if (!db) return NextResponse.json({ error: "Konfigurasi Supabase belum diisi." }, { status: 503 });
  const result = table === "profile" ? await db.from("profile").upsert({ ...record, id: "main" }).select().single() : await db.from(table as Table).insert(record).select().single();
  if (result.error) return NextResponse.json({ error: result.error.message }, { status: 400 });
  revalidatePath("/");
  return NextResponse.json({ data: result.data });
}
export async function PUT(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { table, id, record } = await request.json().catch(() => ({})) as { table?: string; id?: string; record?: Record<string, unknown> };
  if (!tables.includes(table as Table) || !record) return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  const db = getSupabase(); if (!db) return NextResponse.json({ error: "Konfigurasi Supabase belum diisi." }, { status: 503 });
  const result = table === "profile" ? await db.from("profile").upsert({ ...record, id: "main" }).select().single() : await db.from(table as Table).update(record).eq("id", id).select().single();
  if (result.error) return NextResponse.json({ error: result.error.message }, { status: 400 });
  revalidatePath("/");
  return NextResponse.json({ data: result.data });
}
export async function DELETE(request: Request) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { table, id } = await request.json().catch(() => ({})) as { table?: string; id?: string };
  if (!tables.includes(table as Table) || !id) return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  if (table === "profile") return NextResponse.json({ error: "Profil utama tidak dapat dihapus." }, { status: 400 });
  const db = getSupabase(); if (!db) return NextResponse.json({ error: "Konfigurasi Supabase belum diisi." }, { status: 503 });
  const result = await db.from(table as Table).delete().eq("id", id); if (result.error) return NextResponse.json({ error: result.error.message }, { status: 400 });
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
