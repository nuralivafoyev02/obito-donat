import { ok } from "@/lib/server/http";
import { getCatalogGames } from "@/lib/server/catalog";

export async function GET() {
  const games = await getCatalogGames();
  return ok({ games });
}
