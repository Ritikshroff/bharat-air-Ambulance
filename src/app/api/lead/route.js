import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

let cachedClient = globalThis.__bharatMongoClient || null;

async function getMongoClient(uri) {
  if (cachedClient) return cachedClient;
  const client = new MongoClient(uri);
  await client.connect();
  globalThis.__bharatMongoClient = client;
  cachedClient = client;
  return client;
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatIstTime(isoString) {
  try {
    return new Date(isoString).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return isoString;
  }
}

async function sendTelegramAlert(leadRecord) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatIdsRaw = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!botToken || !chatIdsRaw) return false;

  const chatIds = chatIdsRaw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (chatIds.length === 0) return false;

  const messageText = [
    "🚨 <b>NEW EMERGENCY LEAD</b>",
    "",
    `📞 <b>Phone:</b> <code>${escapeHtml(leadRecord.phone)}</code>`,
    `👤 <b>Name:</b> ${escapeHtml(leadRecord.name)}`,
    `🚑 <b>Service:</b> ${escapeHtml(leadRecord.service)}`,
    leadRecord.requirements
      ? `📝 <b>Details:</b> ${escapeHtml(leadRecord.requirements)}`
      : null,
    `📍 <b>Page:</b> https://bhartiyanairambulanceservices.in${escapeHtml(leadRecord.pagePath)}`,
    `⏰ <b>Time (IST):</b> ${escapeHtml(formatIstTime(leadRecord.submittedAt))}`,
  ]
    .filter(Boolean)
    .join("\n");

  const results = await Promise.allSettled(
    chatIds.map(async (chatId) => {
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      });
      if (!res.ok) {
        console.error("[BHARAT_LEAD_TELEGRAM_ERROR]", res.status, await res.text());
        return false;
      }
      return true;
    })
  );

  return results.some((r) => r.status === "fulfilled" && r.value === true);
}

/**
 * First-party Lead Capture API (/api/lead)
 * Frictionless emergency intake: only phone number is strictly required.
 * Saves to Supabase, optionally MongoDB/Webhook, and dispatches instant Telegram alerts.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const phone = String(body?.phone || "").trim();
    const digitsOnly = phone.replace(/\D/g, "");

    if (!phone || digitsOnly.length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid phone number so we can call you back immediately." },
        { status: 400 }
      );
    }

    const name = String(body?.name || "").trim() || "Emergency Caller";
    const service = String(body?.service || "").trim() || "General Emergency";
    const requirements = String(body?.requirements || "").trim();
    const source = String(body?.source || "Website Form").trim();
    const pagePath = String(body?.pagePath || "/").trim();

    const leadRecord = {
      name,
      phone,
      service,
      requirements,
      source,
      pagePath,
      submittedAt: new Date().toISOString(),
    };

    console.info("[BHARAT_EMERGENCY_LEAD]", JSON.stringify(leadRecord));

    const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

    const saveSupabaseTask = async () => {
      if (!supabaseUrl || !supabaseKey) return false;
      const sbHeaders = {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Prefer: "return=minimal",
      };
      if (supabaseKey.startsWith("eyJ")) {
        sbHeaders.Authorization = `Bearer ${supabaseKey}`;
      }
      const sbRes = await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: "POST",
        headers: sbHeaders,
        body: JSON.stringify({
          name: leadRecord.name,
          phone: leadRecord.phone,
          service: leadRecord.service,
          requirements: leadRecord.requirements,
          source: leadRecord.source,
          page_path: leadRecord.pagePath,
          submitted_at: leadRecord.submittedAt,
        }),
      });
      if (!sbRes.ok) {
        console.error("[BHARAT_LEAD_SUPABASE_ERROR]", sbRes.status, await sbRes.text());
        return false;
      }
      return true;
    };

    const saveMongoTask = async () => {
      if (!process.env.MONGODB_URI) return false;
      const client = await getMongoClient(process.env.MONGODB_URI);
      const db = client.db(process.env.MONGODB_DB || "bharat_ambulance");
      await db.collection("leads").insertOne(leadRecord);
      return true;
    };

    const webhookTask = async () => {
      if (!process.env.LEAD_WEBHOOK_URL) return false;
      const webhookRes = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      });
      return webhookRes.ok;
    };

    const [sbResult, telegramResult, mongoResult, webhookResult] = await Promise.allSettled([
      saveSupabaseTask(),
      sendTelegramAlert(leadRecord),
      saveMongoTask(),
      webhookTask(),
    ]);

    return NextResponse.json({
      ok: true,
      savedToSupabase: sbResult.status === "fulfilled" && sbResult.value,
      telegramSent: telegramResult.status === "fulfilled" && telegramResult.value,
      savedToDb: mongoResult.status === "fulfilled" && mongoResult.value,
      webhookDelivered: webhookResult.status === "fulfilled" && webhookResult.value,
      message: "Emergency request received. Our dispatch team will call you shortly.",
    });
  } catch (error) {
    console.error("[BHARAT_LEAD_API_ERROR]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process request right now. Please call +91 95553 25902 immediately.",
      },
      { status: 500 }
    );
  }
}
