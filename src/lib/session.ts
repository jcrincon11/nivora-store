import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/** The signed-in user's id, or null. */
export async function currentUserId(): Promise<string | null> {
  const session = await getServerSession(authOptions);
  return (session?.user as { id?: string } | undefined)?.id ?? null;
}

export const unauthorized = () => Response.json({ error: "Inicia sesión para continuar." }, { status: 401 });
