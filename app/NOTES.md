Lab-1

1. In which file are the <html> and <body> tags?

They are defined in app/layout.tsx. This file is the main layout of the application and wraps all the pages.

2. Which file renders the page at /?

The homepage is rendered by app/page.tsx. In Next.js, this file represents the root URL (/).

3. Which folder is for images and other static files, and how do you reference them?

The public/ folder stores static files such as images, icons and SVGs. These files can be accessed directly from the root URL. For example, public/next.svg can be accessed using /next.svg.

4. What is tsconfig.json doing in your project?

The tsconfig.json file contains the TypeScript configuration. It defines how TypeScript checks the code and manages things like imports and compiler options.

5. What does @/* mean in tsconfig.json? Write an import that uses it.

@/* is an import alias that points to the project root. It allows us to import files without writing long relative paths.

Example:
import Header from "@/components/Header";

6. What does app/layout.tsx import from next/font/google, and what does Next.js do with it at build time?

It imports a Google Font using next/font/google. The exact font depends on the configuration in app/layout.tsx. Next.js downloads and optimizes the font during the build process so it can be served locally.

7. What's the difference between layout.tsx and page.tsx?

layout.tsx defines the structure shared between pages, while page.tsx contains the actual content displayed for a specific route.

8. Where would you put a navbar that appears on every page?

I would put the navbar inside app/layout.tsx because the root layout is shared across all pages. This avoids having to write the same navbar code multiple times.

9. What is globals.css for, and where is it imported?

globals.css contains the general styles used throughout the application. It also imports Tailwind CSS. It is imported inside app/layout.tsx, making the styles available across the website.

10. What is AGENTS.md, and does your app need it to run?

AGENTS.md contains instructions and guidelines for AI coding agents working on the project. It helps them understand the project structure and follow the correct coding practices. The application does not need this file to run.

Lab-2

1. In the page source, are the movie titles present for /movies? For /movies-client? Why?

For /movies, the movie titles are already in the HTML because Next.js renders the page on the server before sending it to the browser. For /movies-client, the titles are not in the initial HTML because the movies are fetched using useEffect after the page loads. The page source only shows "Loading movies...".

2. Without the force-dynamic line of Part E, you run npm run build again tomorrow, then npm start, without changing anything else. What does the "Rendered at" timestamp of /movies show, and why?

The timestamp will show the time of tomorrow's build. This is because Next.js generates the static page during npm run build. The timestamp stays the same when refreshing the page because it was generated at build time, not on every request.

3. Part E made every request to /movies about one second slower. Give one situation where force-dynamic is still the right choice, and explain why.

I would use force-dynamic for something like a live voting system where students vote for their favourite movie. The results need to be updated frequently, so rendering the page on every request makes sure users get the latest data, even if it takes a little longer to load.

4. A classmate sees [movies] rendered 6 movies in the browser console and says: "So this code runs in the browser." What do you answer, and how can you prove it?

I would explain that the code actually runs on the server because /movies is a Server Component. Next.js can display server logs in the browser console during development, but that doesn't mean the code runs there. We can prove it by checking the terminal, where the same message appears, or by disabling JavaScript and seeing that the movie list still works.

5. Which version would you choose for a public movie catalogue that changes once a week, and why?

I would choose the static version because the movie catalogue doesn't change very often. Next.js can generate the page during the build, which makes it faster for visitors because the server doesn't need to fetch the movies every time. We would just need to rebuild the website when the catalogue changes.

Lab-3

1. NavLink uses usePathname, a hook that only works in Client Components. Yet the page source of /movies/2 already contains aria-current="true" on the Movies link. How is this possible?

Even though NavLink is a Client Component, Next.js still renders its initial HTML on the server. It knows the current URL and can determine which link is active before sending the page to the browser. That's why aria-current="true" is already present in the page source.

2. Why does generateStaticParams return String(movie.id) and not movie.id? And why does /movies/42 give a 404 in Part C without running the code of the page?

The ID in the URL is treated as a string, so we convert movie.id using String() to match the expected format. In Part C, dynamicParams = false means that only the IDs returned by generateStaticParams are allowed. Since movie 42 does not exist in that list, Next.js returns a 404 without executing the page code.

3. In Part D, why is the note kept between /movies and /movies/2, and lost when you go through /about?

The note is kept because both /movies and /movies/2 share the same movies layout. Next.js keeps that layout mounted when navigating between pages in the same section, so its state is preserved. When navigating to /about, we leave the movies section, so the movies layout is removed. When we return, it is mounted again and the note is reset.

4. In Part E, step 4, where is the real message of the error, and why does Next.js not send it to the browser?

The original error message is available in the server terminal logs. Next.js hides the real error details in production to avoid exposing sensitive information about the application or server. Instead, it sends a generic error message to the browser.

5. Under npm run dev, "Loading the movies..." appears when you open /movies/2. Under npm start it does not, but it still appears on /movies. Why?

In development mode, Next.js renders pages on every request, so the loading component can appear while the movie data is being fetched. In production, the individual movie pages are already generated at build time using generateStaticParams, so they load immediately. The /movies page is still dynamic because it uses force-dynamic, so its loading component can appear while the data is being fetched.

Lab-4  part-1
1. After npm run build with the API running, the terminal of the API shows 7 calls. Which calls are they? Why does the API receive only one call for each movie even though generateMetadata and the movie page both call getMovie?

The seven calls are:
- One call to GET /api/movies from generateStaticParams.
- Six calls to GET /api/movies/[id], one for each movie.
Both generateMetadata and the movie detail page call getMovie for the same movie ID. However, Next.js automatically deduplicates identical fetch requests during the build. Therefore, the API receives only one request per movie instead of two.

2. In break 3, where did the value of MOVIES_API_KEY end up, who can read it, and where should the key be used instead?

The value of MOVIES_API_KEY ended up in the generated HTML of the movie pages inside .next/server/app/movies. Anyone who can access the website can inspect the HTML and read the key. It should be used only in server-side code, such as a server-only module or API route, and should never be displayed in a Client Component or sent to the browser.

3. Explain in your own words why Next.js refuses a function as a prop (break 1) and a server-only import in a Client Component (break 2).

Next.js refuses a function as a prop because Server Components pass data to Client Components through the React Server Component payload. Functions cannot be serialized and transferred as ordinary data.

Next.js refuses a server-only import in a Client Component because that module is designed to run only on the server. Client Components also run in the browser, so importing server-only code could expose server-side logic or sensitive information.

Lab 4 part-2

Part E

/movies -> ISR (Incremental Static Regeneration).

/movies/[id] -> SSG (Static Site Generation).

Part H

Page	   Expected result
/movies	    Still works
/movies/2	Still works
/	       Heading and fallback appear, but the movie list fails
/movies-client	Loading message followed by an error message

1. Complete the table: rendering strategy and why it fits
Page	Strategy	Build output	Why this strategy fits
/	SSR with streaming	ƒ	The homepage displays live votes, so it needs fresh data on every request. Suspense allows the page heading to appear before the slow data arrives.
/movies	ISR	○ with 10s	The movie list does not need to be updated on every request. It is regenerated in the background after the 10-second revalidation period.
/movies/[id]	SSG	●	Movie details are generated at build time and served as static pages. The movie information does not change frequently.
/movies-client	CSR	Usually ○	The page initially displays a loading message. The browser fetches the movie data after the page loads using useEffect.

Note: The build symbols above are the expected output. Check your actual npm run build output and record it in your notes.
2. After rm -rf .next/cache, the build makes 8 calls to the API. Which calls are they?
The eight API calls are:
1. One GET /api/movies request from generateStaticParams(), using cache: "force-cache".
2. One GET /api/movies request from the /movies page, using next: { revalidate: 10 }.
3. Six GET /api/movies/[id] requests, one for each individual movie.
The six movie detail requests are shared between generateMetadata() and the movie page because Next.js deduplicates identical fetch requests with the same URL and options.

Therefore, the total is:

2 movie-list requests + 6 movie-detail requests = 8 API calls.
3. What does each change improve: first byte, total time, or both?
Initially, the homepage made two API requests sequentially. The movie request took approximately 1 second, and the votes request took approximately 1.5 seconds. This resulted in a total loading time of around 2.5 seconds.

Without Suspense:

The page waited for both API requests before sending its content. Both the first-byte time and total time were approximately 2.5 seconds.

After adding Suspense:

Suspense allowed Next.js to send the page heading and fallback message (Counting the votes...) immediately, while the movie data was still loading. This improved the first-byte time, but the total time remained approximately 2.5 seconds.

After adding Promise.all:

Promise.all allowed both independent API requests to run simultaneously instead of sequentially. This reduced the total loading time from approximately 2.5 seconds to approximately 1.5 seconds.

In summary:
- Suspense improves the first-byte time.
- Promise.all improves the total loading time.
- Using both improves the overall user experience.
4. Complete the table: What happens when the API is down?
Page	What you see	Why, with the strategy of the page
/movies	The movie list still works.	It was generated during the build and the last good version is served from the cache.
/movies/2	The movie details still work.	It is a statically generated page, so it does not need to contact the API for each request.
/	The homepage heading and Counting the votes... appear, but the movie list fails.	The homepage uses SSR and fetches live data with no-store. The API is unavailable, so the request fails.
/movies-client	Loading movies... appears briefly, followed by an error message.	The browser fetches the movies directly from the API. Since the API is unavailable, the request fails and the error state is displayed.

Lab 5 – Part 1:

1.
- 400 Bad Request: The ID abc is invalid because a movie ID must be a positive whole number.
- 404 Not Found: The ID 99 is a valid number, but no movie with that ID exists.
The difference tells the client whether the request itself is incorrect (400) or whether the requested movie cannot be found (404). This helps the client decide whether to correct the ID or display a message that the movie does not exist.

2.
TopMovies is an Async Server Component, so it can directly call getVotes() from the data layer.

This is more efficient because the function reads the JSON file directly without making an unnecessary HTTP request to the application's own API.

The API endpoint is useful when the browser or an external application needs to access the votes. Since TopMovies already runs on the server, calling the function directly is simpler and avoids an extra network request.

3.
In Lab 4, the frontend and API were running on separate servers. Therefore, we needed NEXT_PUBLIC_MOVIES_API_URL to tell the browser where the API was located. We also needed CORS because the browser was making a request to a different origin.

In Lab 5, the frontend and API are part of the same Next.js application. The client page uses a relative URL:

## Lab 6

1. `addVote` uses a database upsert that increments the count in one statement. Reading and writing separately could let simultaneous requests read the same old count and overwrite one another, losing votes.

2. After cloning, copy `.env.example` to `.env`, then run `docker compose up -d` to create and start PostgreSQL. Run `npm install` to install dependencies and generate Prisma Client, then `npm run db:migrate` to create the tables and `npm run reset-data` to seed them.

Lab 5, part 2

1. The form only guides a normal visitor. Anyone can send an HTTP request directly to the API, so the API must validate the rating before saving it. For example, from a terminal:

```sh
curl -i -X POST -H "Content-Type: application/json" -d '{"author":"Sam","rating":7,"text":"This is a test review."}' http://localhost:3000/api/movies/2/reviews
```

2. Without `revalidatePath`, the review is saved in `data/reviews.json`, but the statically generated `/movies/2` keeps showing the page from its last build. `router.refresh()` asks Next.js for the current route again and updates the client page without a full reload; it does not clear or rebuild the server cache by itself. The API's `revalidatePath` marks that static page for regeneration, so the refreshed page can include the review.

3. In session 9, the data access and persistence layer changes: `lib/movies.ts` switches from reading and writing JSON files to Prisma. The UI, page routes, API route handlers, validation, and form/button components keep their responsibilities and should not need to change just because the storage implementation changes.
