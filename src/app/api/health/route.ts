import { connection } from "next/server";
import { getMissingEnvVars } from "@/lib/env";

export async function GET() {
  await connection();
  const missing = getMissingEnvVars();
  return Response.json(
    { status: missing.length === 0 ? "ready" : "setup-required", missing },
    { status: missing.length === 0 ? 200 : 503 },
  );
}
