// Seed the PostgreSQL tables from the checked-in JSON seed files.
import "dotenv/config";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function seed<T>(file: string): Promise<T> {
  return JSON.parse(await readFile(`data/seed/${file}`, "utf8"));
}

type SeedMovie = { id: number; title: string; year: number; genre: string; minutes: number };
type SeedVote = { movieId: number; count: number };
type SeedReview = { movieId: number; author: string; rating: number; text: string };

async function main() {
  const movies = await seed<SeedMovie[]>("movies.json");
  const votes = await seed<SeedVote[]>("votes.json");
  const reviews = await seed<SeedReview[]>("reviews.json");

  await prisma.$executeRaw`TRUNCATE TABLE "Review", "Vote", "Movie" RESTART IDENTITY`;
  await prisma.movie.createMany({ data: movies });
  await prisma.$executeRaw`SELECT setval(pg_get_serial_sequence('"Movie"', 'id'), (SELECT MAX(id) FROM "Movie"))`;
  await prisma.vote.createMany({ data: votes });
  await prisma.review.createMany({ data: reviews });
  console.log(`Seeded ${movies.length} movies, ${votes.length} votes, ${reviews.length} reviews`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
