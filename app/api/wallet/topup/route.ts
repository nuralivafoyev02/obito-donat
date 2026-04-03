import { ok } from "@/lib/server/http";
import { resolveAppUrl } from "@/lib/server/env";

export async function POST() {
  return ok({
    status: "created",
    redirectUrl: resolveAppUrl("/success")
  });
}
