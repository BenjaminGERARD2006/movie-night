
import { serverError } from "@/lib/http";
import { getVotes } from "@/lib/movies";

// GET /api/votes
export async function GET() {
  try {
    const result = await getVotes();
    return Response.json(result);
  } catch (err) {
    return serverError(err);
  }
}
