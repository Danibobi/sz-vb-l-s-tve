import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
import { hashConsentSubject, isValidConsentPayload } from "../../../lib/consent/server";

export const runtime = "nodejs";

export async function POST(request) {
  const requestOrigin = request.headers.get("origin");
  if (!requestOrigin || requestOrigin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ error: "JSON required" }, { status: 415 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!isValidConsentPayload(body)) {
    return NextResponse.json({ error: "Invalid consent receipt" }, { status: 400 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  const logSecret = process.env.CONSENT_LOG_SECRET;
  if (!databaseUrl || !logSecret || logSecret.length < 32) {
    return NextResponse.json({ error: "Consent logging is not configured" }, { status: 503 });
  }

  const subjectHash = hashConsentSubject(body.subjectToken, logSecret);
  const sql = neon(databaseUrl);

  try {
    await sql`
      INSERT INTO consent_events (
        event_id,
        subject_hash,
        consent_version,
        action,
        analytics,
        marketing,
        functional
      ) VALUES (
        ${body.eventId}::uuid,
        ${subjectHash},
        ${body.consentVersion},
        ${body.action},
        ${body.choices.analytics},
        ${body.choices.marketing},
        ${body.choices.functional}
      )
      ON CONFLICT (event_id) DO NOTHING
    `;
    await sql`DELETE FROM consent_events WHERE recorded_at < NOW() - INTERVAL '3 years'`;
  } catch {
    return NextResponse.json({ error: "Consent receipt could not be stored" }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
