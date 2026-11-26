
import type { NextRequest } from "next/server";
import { jsonError, serverError } from "@/lib/http";
import { getMovie, parseId } from "@/lib/movies";

// GET /api/movies/2
type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: NextRequest,
  ctx: RouteParams
) {
  const id = parseId((await ctx.params).id);

  // 400: invalid ID format
  if (id === null) {
    return jsonError(400, "The id must be a positive whole number");
  }

  try {
    const movie = await getMovie(id);

    // 404: valid ID, but movie does not exist
    if (!movie) {
      return jsonError(404, "Movie not found");
    }

    return Response.json(movie);
  } catch (err) {
    return serverError(err);
  }
}
