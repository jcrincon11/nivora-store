import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { contactSchema, firstIssue } from "@/lib/validation";

/** Stores the message so the team can read it (Prisma Studio or Turso). No email is sent yet. */
export async function POST(req: NextRequest) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
  }
  try {
    await prisma.contactMessage.create({ data: parsed.data });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "No se pudo guardar el mensaje." }, { status: 500 });
  }
}
