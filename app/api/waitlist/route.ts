import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function getSql() {
  const url = process.env.DATABASE_URL_POOLED;
  
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}

export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    // fall through to validation error
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    const sql = await getSql();
    await sql`CREATE TABLE IF NOT EXISTS waitlist (
      id serial PRIMARY KEY,
      email text UNIQUE NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )`;
    const inserted = await sql`
      INSERT INTO waitlist (email) VALUES (${email})
      ON CONFLICT (email) DO NOTHING
      RETURNING id`;
    const rows = await sql`SELECT count(*)::int AS n FROM waitlist`;
    const position = rows[0]?.n ?? 0;
    return NextResponse.json({
      ok: true,
      duplicate: inserted.length === 0,
      position,
    });
  } catch (error) {
    console.error("[waitlist] insert failed", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your email, please try again." },
      { status: 500 }
    );
  }
}
