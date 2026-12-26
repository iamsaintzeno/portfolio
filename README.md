# Rushikesh Surose · Engineering portfolio

[Production portfolio](https://portfolio-lime-xi-xdhmcoh9a7.vercel.app/)

A responsive Retro Editorial Bento portfolio built with React, TypeScript, Vite, React Router, CSS Modules, Lucide and locally served DM Sans. The homepage presents Rushikesh’s background, CampusCode experience, projects, technical toolkit, public coding activity, résumé and contact links. Project cards flip to show the problem and solution. Arrow keys change tabs and Escape closes the card. The full engineering write-ups also have direct URLs.

## Run locally

Use Node.js 24 and npm. Run these commands at the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. No API keys or environment variables are required. Vite runs the TakeUForward handler in development and preview. External profiles need internet access.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

There is no automated test script in package.json. Check the production preview in a browser at desktop and mobile widths. Open and refresh each route, flip all three cards, check keyboard focus, follow the profile links and verify both PDF actions. Test reduced motion and the activity fallback with the providers blocked.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html`, `src/main.tsx`, `src/App.tsx` | HTML shell, React entry, routes, metadata updates and focus handling |
| `src/pages/` | Home grid, project cards, technical toolkit, case studies and résumé |
| `src/components/` | Navigation, footer, portrait, social links, project images and coding cards |
| `src/data/` | Profile, skills, projects and route metadata |
| `src/styles/` | Global rules and shared colors, typography and dimensions |
| `src/assets/`, `public/` | Imported artwork and project assets, public icons and sharing image |
| `src/services/codingProfiles.ts` | Public GitHub and LeetCode data processing |
| `api/takeuforward.ts` | Vercel function for the public DSA count |
| `vite.config.ts`, `vercel.json` | Build, route HTML generation, local API and hosting configuration |

## Coding activity

- GitHub uses [ghchart](https://ghchart.rshah.org/iamsaintzeno) for the image and [GitHub Contributions API](https://github.com/grubersjoe/github-contributions-api) for the yearly total and dates. Their caches may differ.
- [LeetCard](https://github.com/JacobLinCool/LeetCode-Stats-Card) supplies the light card and solved counts. In parallel, the browser requests solved counts and the public submission calendar from [LeetCode User Stats](https://leetcode-api-faisalshohag.vercel.app/). Either provider can supply the initial counts. Only an empty heatmap uses the secondary calendar. If the card fails or times out after eight seconds, the UI keeps any verified counts and offers a retry and profile link. The SVG stays isolated as an image.
- TakeUForward reads public profile HTML through `/api/takeuforward`. The client refreshes on load, visibility changes and every five minutes while visible. Successful reads can be cached in memory for five minutes and over HTTP for one minute.

These are unofficial integrations. Provider downtime, rate limits, HTML changes and SVG changes can affect availability or date readouts. The loaded time is local to the browser. Missing live data falls back to a profile link. See [coding activity notes](CODING-ACTIVITY.md) for details.

## Update content

1. Edit `src/data/profile.ts` for personal details, social URLs and the verified production URL. Edit `src/data/skills.ts` for toolkit lists. Check the visible activity cards after changing usernames.
2. Update `src/data/projects.ts` for project descriptions, source links, image imports, alt text, captions and engineering claims. Keep the brief card solution accurate alongside the full case study. Use genuine screenshots or clearly labeled workflow illustrations in `src/assets/projects/`.
3. For a new project, match its ID to a path in `src/data/seo.ts`. Rebuild and check the raw HTML, canonical URL and sitemap. Production paths are `/`, `/resume`, `/projects/droplink`, `/projects/document-analyzer` and `/projects/campusfix-ai`.
4. Keep the portrait source in `src/assets/portrait.png` and update its optimized 800px WebP copy, the 64px favicon, 180px Apple icon and 1200 × 630 social preview when changing the artwork. The public images are static exports. The homepage preloads the WebP during production builds.
5. For a résumé revision, update the root PDF, the import in `src/pages/Resume.tsx`, and the filename and date in `profile.ts`. Confirm the downloaded file matches the approved PDF.

## Release through the existing Vercel project

1. Review the Git diff and run the checks above. Before pushing, check the existing Vercel project's Git connection, production branch, deployment triggers and domain. Keep the current project and domain. A push may start an automatic deployment.
2. Use the repository root, Vite preset, Node.js 24, `npm run build` and `dist` output. Keep the root `api/` directory with the repository so Vercel can build the function. No app secrets are needed.
3. After approval, push the feature branch and open a pull request into `main`. Review the Vercel preview and its function logs before merging. Verify all five direct URLs and refresh them. Check `/robots.txt`, `/sitemap.xml`, `/social-preview.png`, `/favicon.ico` and `/api/takeuforward`.
4. The production build emits a separate HTML entry for each published URL with the same React app and route-specific metadata. [Vercel clean URLs](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) serve these entries without the .html suffix. No catch-all rewrite is required. The sitemap and robots file are generated in `dist/`. Avoid publishing only that directory because the function also needs deployment.
5. Merge only after approval and successful preview checks. If Git production deployments are enabled, the merge to the configured production branch triggers release. Check the verified domain after deployment. If necessary, restore the previous production deployment in the existing Vercel dashboard and review a corrective pull request.

## Edit the portfolio locally

Run `npm run editor` and open http://127.0.0.1:4321/editor/. Select a section and edit the fields. The preview renders the portfolio in the same window and supports a mobile width. Save to source writes the edited values into the existing TypeScript and JSX files. Discard draft clears unsaved changes. If the source changed on disk, reload the editor before saving.

Use `git diff` to review saves before committing. The editor only runs on the loopback address via its separate Vite config. The production build omits the editor and its write endpoint. Use the file picker in Introduction for the portrait, Projects for each project image, or Resume for the PDF. Images accept PNG, JPEG or WebP and are resized for the site. Files have a 10 MB input limit. Preview changes stay in the browser until you save. The résumé replaces the existing PDF and keeps the configured download filename. Live statistics, social sharing imagery and icons are maintained separately.
