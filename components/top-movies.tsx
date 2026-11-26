
import { getMovies, getVotes } from "@/lib/movies";

// Async Server Component: it calls the data layer directly, not /api/votes.
// The two reads do not depend on each other: start them together.
export async function TopMovies() {
  const [movies, { votes, countedAt }] = await Promise.all([getMovies(), getVotes()]);

  const topMovies = [...movies]
    .map((movie) => ({
      ...movie,
      votes: votes.find((vote) => vote.movieId === movie.id)?.count ?? 0,
    }))
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  return (
    <section>
      <h2 className="text-2xl font-bold">Top Movies</h2>
      <p className="mt-1 text-sm text-gray-500">
        Vote count updated at {new Date(countedAt).toLocaleTimeString()}
      </p>

      <div className="mt-4 space-y-3">
        {topMovies.map((movie) => (
          <div
            key={movie.id}
            className="flex items-center justify-between rounded-lg border p-4"
          >
            <div>
              <h3 className="font-semibold">{movie.title}</h3>
              <p className="text-sm text-gray-500">
                {movie.year} · {movie.genre}
              </p>
            </div>
            <span className="font-semibold">
              {movie.votes} votes
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
