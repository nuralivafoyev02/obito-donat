import { isOctoConfigured, isSupabaseConfigured, isUzumConfigured } from "@/lib/server/env";
import { ok } from "@/lib/server/http";

export async function GET() {
  return ok({
    status: "ok",
    integrations: {
      supabase: isSupabaseConfigured(),
      octo: isOctoConfigured(),
      uzum: isUzumConfigured()
    }
  });
}
