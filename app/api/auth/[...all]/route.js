import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { ensureMongo } from "@/lib/mongodb";

const handler = toNextJsHandler(auth);

// Connect (or reconnect) the database first, so a failed earlier connection can't
// leave sign-in stuck on "Topology is closed".
export async function GET(request) {
  await ensureMongo();
  return handler.GET(request);
}

export async function POST(request) {
  await ensureMongo();
  return handler.POST(request);
}
