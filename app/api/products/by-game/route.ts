import { getGameDetails } from "@/lib/server/catalog";
import { fail, ok } from "@/lib/server/http";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const gameSlug = searchParams.get("gameSlug");

  if (!gameSlug) {
    return fail("Missing gameSlug query parameter.");
  }

  const game = await getGameDetails(gameSlug);

  if (!game) {
    return fail("Game not found.", 404);
  }

  return ok({
    game: {
      slug: game.slug,
      name: game.name,
      fields: game.fields,
      products: game.products
    }
  });
}
