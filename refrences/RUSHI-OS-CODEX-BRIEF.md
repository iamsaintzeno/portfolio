# RUSHI.OS — Implementation brief for Codex

## Mission
Act as a senior frontend engineer and technical mentor. Build RUSHI.OS, an interactive OS-inspired engineering portfolio for Rushi, a Computer Engineering student focused on Applied AI and Backend Engineering. The guiding principle is: Don't make visitors read my portfolio. Let them explore it.

## Repository and safety
- Repository: https://github.com/iamsaintzeno/portfolio
- Existing deployment: https://portfolio-lime-xi-xdhmcoh9a7.vercel.app/
- Inspect `git status`, `git branch -a`, `git remote -v`, and existing files before modifying anything. Confirm the remote and working tree; stop on unexpected changes, do not discard them.
- Preserve original committed main in `backup/old-portfolio` and push it to origin if the user authorizes remote writes. If the branch already exists, verify its history, do not overwrite it. Record the original commit SHA. Do not force push, reset --hard, delete branches, or change Vercel production settings.
- Work on `feat/rushi-os`, created from updated main if it does not already exist. Do not merge to main or deploy production until Rushi explicitly approves. Existing Vercel project should track main; use branch preview for review. Verify whether Vercel expects a static preset and test Vite settings before production promotion. Keep existing deployment and URL. Git backup does not preserve ignored files or external settings.
- Read the existing index.html and extract verified contact, education and project details. Do not blindly retain inaccurate or outdated content. Ask about conflicts when relevant, e.g. CampusFix AI versus the new featured project DropLink. Preserve source history.
- Reference `prototype/index.html` (user may supply it alongside this brief; if absent ask for it or use the specification). It is an interaction and visual reference, not production architecture. Do not add the prototype file to the production bundle or overwrite root index.html before the backup is verified.

## Visual system (locked)
Dark charcoal #101018, surface #201B2D, primary violet #9B75F5, highlight #C4A7FF. Neutral text, subtle violet radial lighting, restrained glass effects, thin borders and soft shadows. Modern sans-serif (Inter or system fallback); terminal monospace (JetBrains Mono or system fallback). No conventional navbar, fake boot sequence, notebook UI, distracting animation or fake system statistics. Use Lucide React icons. Full viewport workspace with top system bar, desktop and bottom dock. Hero: “Hey, I'm Rushi.” / “I build intelligent systems.” / “Computer Engineering Student | Applied AI | Backend Engineering”. Primary action Explore projects; secondary Open terminal. Desktop icons for eight applications; Home is the desktop. Current focus widget is optional desktop-only supporting content. Use actual local date/time, keyboard-accessible search (Ctrl/Cmd+K). No fake network indicators.

## Stack and architecture
React, TypeScript (strict), Vite, organized CSS Modules, Framer Motion, Lucide React, Zustand. Use TanStack Query for profile fetching only when needed; custom SVG/CSS heatmap, optionally Recharts for difficulty/language charts. No standalone backend/database/authentication. Vercel functions for external API access are the justified exception. Install dependencies phase by phase; verify current package compatibility. Maintain lockfile. Use `npm run build`, lint, and tests after each phase.

```
src/
  components/{Desktop,SystemBar,Dock,Window,AppLauncher,Terminal,Charts}/
  applications/{About,Projects,TechStack,CodingProfile,LabNotes,Resume,Contact}/
  store/windowStore.ts
  data/{apps,projects,profile}.ts
  hooks/
  services/
  types/
  styles/
api/{github,leetcode}.ts
public/
.env.example
```
Use typed app IDs and one application registry (name, icon, component, initial/minimum size, keywords). Home maps to show desktop. Keep personal content separate from presentation. Model each window with appId, position, size, mode (normal/maximized), minimized flag, restore bounds, z-order. One window per app by default. Centralize actions open, close, focus, minimize, restore, maximize, move, resize and showDesktop in Zustand. Opening an existing app focuses/restores it instead of duplicating. Keep local drag state or throttle transient geometry to avoid excessive global re-renders. Clamp bounds to workspace, exclude dock/system bar, re-clamp after viewport changes, preserve restore geometry. Pointer capture for drag/resize. Dock reflects running and active states, restores minimized windows, minimizes active window on second click. Closing focused window focuses highest visible window. Keep keyboard access, visible focus, reduced-motion and screen reader names. Search supports filtering, Enter, Escape, arrows, focus restoration. Mobile uses a single foreground full-width window and scrollable dock, no drag/resize required; desktop windows remain independent. Ensure no horizontal page overflow.

## Applications
1. Home: desktop introduction and direct project access.
2. About: real education, interests, journey and current focus.
3. Projects: DropLink (React, TypeScript, FastAPI, Supabase; direct browser-to-storage transfer), DocuParse Edge (Python, Ollama, local document processing/RAG), LogAnalyser (security log analysis/threat detection). Expandable project details, problem, architecture, implementation challenges, verified screenshots and repository/demo URLs. No invented metrics. Reconcile older project content with Rushi.
4. Tech Stack: language, backend, frontend, data/AI groups; verify skills.
5. Coding Profile: detailed below.
6. Lab Notes: real experiments or clearly described research interests (local AI/RAG, edge AI); no invented completed work.
7. Resume: real PDF preview and download, accessible alternative link; if missing show honest unavailable state; no fake PDF.
8. Contact: GitHub https://github.com/iamsaintzeno; verify email and LinkedIn from existing source before using.
9. Terminal: client-side simulated command interface, never execute actual shell commands. `help`, `about`, `projects`, `stack`, `lab`, `resume`, `contact`, `clear`, `github`, `leetcode`, `stats`, `open <app>`. Meaningful output from same data registry, command history up/down, keyboard input, unknown-command errors, `stats` opens Coding Profile, `open coding-profile` resolves app ID. Use text rendering, not untrusted HTML; no arbitrary eval.

## Coding Profile — genuine data
GitHub username iamsaintzeno. LeetCode username not supplied; configurable, show not connected until supplied. Two independent tabs/providers, no synthetic stats in production. GitHub: contribution heatmap (last 12 months or selected year), total contributions, public repositories, current/longest streak defined from daily activity, language distribution if accurately calculated and labelled, profile link. LeetCode: submission activity heatmap, total solved, easy/medium/hard solved counts, active days, streak, profile link, contest rating/history if actually available. Distinguish submissions from unique solved problems, contribution counts from commits, and unavailable values from zero. Use accurate date alignment, leap years, timezone convention, future empty cells, tooltips with date and count, keyboard navigation and mobile scroll. Provide year selection for supported years. Label computed streak window and timezone. No fake chart data.

Serverless routes `/api/github?year=YYYY` and `/api/leetcode?year=YYYY`. Validate years and only allow configured usernames; reject unsupported methods/parameters. GitHub official GraphQL endpoint https://api.github.com/graphql: request user contributionsCollection(from,to) { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } }, public repository totalCount and other data only where needed. GitHub API authentication via least-privilege server-side GITHUB_TOKEN; avoid publishing private contribution data without approval. LeetCode endpoint https://leetcode.com/graphql is unofficial, unstable and may block serverless calls; verify current schema for matchedUser, submitStats, userCalendar (year), and optional contest queries before implementing. Do not bypass blocks or use session cookies. If unavailable, provide independent failure state and direct public profile link once known. Normalize provider results into typed response shapes (source, username, year/range, daily counts, stats, updatedAt). Handle timeouts, non-2xx, GraphQL errors, malformed JSON, partial errors and rate limiting. Cache successful public responses with e.g. `Cache-Control: public, s-maxage=1800, stale-while-revalidate=3600` where appropriate; don't cache private data or errors as successful. TanStack Query staleTime ~30 min; retain last successful result within session, clear year-specific stale labeling, avoid polling while window hidden. Manual refresh may be subject to CDN cache. State labels loading, empty, not configured, error, stale and last successful sync. Never show “live” when disconnected. No guaranteed persistent stale data without storage; do not add a database for it. No secret in browser or VITE_ vars. `.env.example`: GITHUB_USERNAME=iamsaintzeno, GITHUB_TOKEN=, LEETCODE_USERNAME=. Ignore actual .env files. Use Vercel env configuration for preview and production separately.

## Execution phases (do not build all at once)
1. Audit repo and backup state. Report branch/commit and existing source. Establish Vite React TypeScript in feature branch, preserve history, install base dependencies, build and lint. Stop for review.
2. Desktop shell: design tokens, responsive wallpaper, hero, icons, system bar, clock and dock.
3. Window manager: typed registry/store, window shell, pointer interaction, maximize/restore/focus/close/minimize, show desktop, dock state. Test multi-window workflows.
4. Search and application content: build all apps with verified data, terminal command handling. Keep missing resume/profile data honest.
5. Coding Profile: reusable heatmap, secure functions, provider tests, independent failure handling, real data verification. Use mocked fixtures ONLY in tests or explicitly labeled preview.
6. Polish: animation, reduced motion, keyboard, mobile layouts, performance, code splitting if helpful. Test desktop and mobile widths.
7. Preview deployment: build, lint, test; push feature branch only with user authorization. Verify Vercel preview, API routes, production build configuration, no exposed secrets, link correctness. Await explicit merge/production approval. After approved merge to main, verify deployment and existing official URL. Rollback by redeploying prior known-good deployment or reverting merge (non-destructive), preserving backup branch.

## Testing / acceptance criteria
- Build and lint pass; TypeScript strict checks; test store transitions and terminal parser with unit tests; browser tests for multi-window, drag bounds, dock, search, resize, mobile and keyboard.
- Opening same app twice does not duplicate. Minimize/restore preserves position and content. Maximize/restore preserves bounds. Closing focused window activates next visible window. Desktop button hides windows without destroying them. Window content scrolls independently. No unreachable controls on mobile.
- Calendars correctly align dates and years; year switching requests correct range; GitHub failure doesn't break LeetCode and vice versa; no false data in error states; no token in JS bundle or logs. API tests mock upstream responses (including errors). Actual profile counts verified when credentials supplied.
- No fabricated achievements, fake links, fake activity, unnecessary features, backend service or production changes without approval.

## Working style
At each phase first explain the architecture and dependencies, then implement only that phase, run checks, report files changed, commands and outcomes, limitations and decisions, and await review before the next phase. Do not claim tests or deployment succeeded unless verified. Start now with read-only repository audit and propose exact safe branch/setup commands; do not modify remote or main before user authorizes. The prototype is illustrative; rebuild its behaviour in reusable React components, not as a single giant HTML file.
