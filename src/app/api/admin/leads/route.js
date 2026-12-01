import { NextResponse } from "next/server";
import crypto from "crypto";

function verifyPassword(input, expected) {
  const inputHash = crypto.createHash("sha256").update(String(input || "")).digest();
  const expectedHash = crypto.createHash("sha256").update(String(expected || "")).digest();
  return crypto.timingSafeEqual(inputHash, expectedHash);
}

/**
 * Server-authenticated Admin Leads Fetch API
 * Requires ADMIN_DASHBOARD_PASSWORD in environment variables.
 * Reads latest leads from Supabase using server-side secret key.
 */
export async function POST(request) {
  try {
    const adminPassword = process.env.ADMIN_DASHBOARD_PASSWORD?.trim();
    if (!adminPassword) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "ADMIN_DASHBOARD_PASSWORD is not configured on the server yet. Add it in Vercel Environment Variables (and .env.local).",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const submittedPassword = String(body?.password || "");

    if (!submittedPassword || !verifyPassword(submittedPassword, adminPassword)) {
      return NextResponse.json(
        { ok: false, error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { ok: false, error: "Supabase credentials are not configured on the server." },
        { status: 503 }
      );
    }

    const headers = {
      apikey: supabaseKey,
      "Content-Type": "application/json",
    };
    if (supabaseKey.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${supabaseKey}`;
    }

    const sbRes = await fetch(
      `${supabaseUrl}/rest/v1/leads?select=id,name,phone,service,requirements,source,page_path,submitted_at&order=submitted_at.desc&limit=200`,
      { headers, cache: "no-store" }
    );

    if (!sbRes.ok) {
      const errText = await sbRes.text();
      console.error("[ADMIN_LEADS_SUPABASE_ERROR]", sbRes.status, errText);
      return NextResponse.json(
        { ok: false, error: "Unable to load leads from Supabase." },
        { status: 502 }
      );
    }

    const leads = await sbRes.json();
    return NextResponse.json({ ok: true, leads });
  } catch (error) {
    console.error("[ADMIN_LEADS_API_ERROR]", error);
    return NextResponse.json(
      { ok: false, error: "Server error while loading leads." },
      { status: 500 }
    );
  }
}
