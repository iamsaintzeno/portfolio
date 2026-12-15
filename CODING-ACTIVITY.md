# Coding activity

Run `npm run dev` and open the local Vite URL. No account credentials, environment variables or Vercel runtime are needed. The profile URLs in `src/data/profile.ts` supply both usernames.

## GitHub

The browser embeds [ghchart](https://github.com/2016rshah/githubchart-api) in its default green palette. [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) supplies the annual total and day counts for the date readout. Its public endpoint is `https://github-contributions-api.jogruber.de/v4/{username}?y=last`. The two caches can refresh at different times. The image still works if the summary fails.

## LeetCode

The browser requests [LeetCard](https://github.com/JacobLinCool/LeetCode-Stats-Card) with the light theme, heatmap extension and animation disabled. The extension can return an all-empty grid when the upstream calendar field is unavailable. The browser requests solved counts and the public `submissionCalendar` in parallel with the SVG from [LeetCode User Stats](https://leetcode-api-faisalshohag.vercel.app/). Either provider can supply the initial counts. Only an empty heatmap uses the secondary calendar. If the card fails or times out after eight seconds, the UI keeps any verified counts and offers a retry and profile link. It uses the card’s UTC end date to match the existing 364 cells, newest first. The green bands correspond to 1–2, 3–5, 6–9 and 10+ submissions. The image retains LeetCard’s solved counts and difficulty breakdown.

The SVG is displayed as an image through a temporary blob URL, never as inline HTML. The providers are unofficial. Availability, caching, field names and SVG layouts can change. Calendar hover positions depend on provider dimensions. The displayed time records when the browser loaded the image. Providers do not supply a reliable last-sync time. LeetCard's rank is a global ranking, not a contest rating.

## TakeUForward

The link reads the DSA solved count from `/api/takeuforward` on load, every five minutes while visible and when the page becomes visible again. The Vercel function reads only the configured public profile. Vite serves the same handler during local development and preview. Deploy the repository with its `api` directory on Vercel. A static-only host cannot run the function.

The upstream HTML has no stable public contract. If the DSA progress markup changes or the request fails, the card links to the profile without showing a guessed count. The server caches a successful result for five minutes and HTTP responses for one minute. No credentials are needed.

## Checks

Hover the calendar or focus its link and use Up and Down for days and Left and Right for weeks. Enter opens the corresponding profile. Block the card domains in browser developer tools and reload to check the fallback links. Public requests use browser HTTP caching and no API tokens. Third parties receive the visitor’s network request and the public profile identifier.
