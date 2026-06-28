import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  console.info("New Szívből sütve partner enquiry", {
    recipient: "kecskes.aron@gmail.com",
    submittedAt: new Date().toISOString(),
    ...body,
  });

  return NextResponse.json({ ok: true });
}
