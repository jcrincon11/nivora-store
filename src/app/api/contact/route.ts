import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Todos los campos son requeridos." }, { status: 400 });
  }
  // In production, send email here
  console.log("Contact form:", { name, email, message });
  return NextResponse.json({ success: true });
}
