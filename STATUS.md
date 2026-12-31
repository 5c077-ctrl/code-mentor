# Code Mentor PRO — Project Audit & Status

Last audited: 2026-12-31
Last phase completed: Chatbot (Local Ollama `qwen2.5:1.5b` backend proxy + section-level offline guide search fallback in `src/lib/guideSearch.ts` + global floating `ChatbotWidget` + mode badge)

## Verification Status
- `npx next build --webpack`: **PASS (0 errors, 29/29 pages generated offline)**
- `npm run build` (Turbopack): **BLOCKED** by Windows junction point error on `.next/node_modules/@prisma/client` (`os error 80`). Use `next build --webpack`.

## Stack
- **Frontend:** Next.js 16.2.9 (App Router, `output: 'standalone'`), React 19.2.4, TypeScript 5, CSS Modules + custom properties, Framer Motion 12, Lucide React, Recharts, React Markdown + rehype-highlight, `@monaco-editor/react` 4.7.
- **State:** Zustand 5 (`useAuthStore`, `useLanguageStore`, `useLearnStore`).
- **Backend / API:** Next.js Route Handlers (`src/app/api/**`), Prisma 6.19 + SQLite (`prisma/dev.db`), `jose` JWT cookies, `bcryptjs`, `zod`, `pdf-lib`.
- **Desktop:** Electron 35 + electron-builder 25 (`electron/main.js` spawns/loads Next server on port 3000/3001).
- **AI & Code Execution:** `@anthropic-ai/sdk` (optional, env `ANTHROPIC_API_KEY`, falls back to hardcoded template engine), Judge0 (`https://ce.judge0.com`).
- **Secrets check:** No API keys or secrets hardcoded in `src/`.

## Pages & Routes

### Existing pages (15)
- `/` (`src/app/page.tsx`) — Home
- `/login` (`src/app/(auth)/login/page.tsx`)
- `/register` (`src/app/(auth)/register/page.tsx`)
- `/about` (`src/app/about/page.tsx`)
- `/career` (`src/app/career/page.tsx`)
- `/compilers` (`src/app/compilers/page.tsx`)
- `/courses` (`src/app/courses/page.tsx` + `CoursesClientView.tsx`)
- `/courses/[slug]` (`src/app/courses/[slug]/page.tsx` + `CourseDetailClientView.tsx`)
- `/dashboard` (`src/app/dashboard/page.tsx`) — protected by middleware
- `/faq` (`src/app/faq/page.tsx`)
- `/leaderboard` (`src/app/leaderboard/page.tsx`)
- `/learn/[slug]/[lessonId]` (`src/app/learn/[slug]/[lessonId]/page.tsx` + `LessonClientView.tsx`) — protected by middleware
- `/profile` (`src/app/profile/page.tsx` + `ProfileClientView.tsx`) — protected by middleware
- `/resources` (`src/app/resources/page.tsx`) — orphan page (not linked from nav/sidebar/footer)
- `/settings` (`src/app/settings/page.tsx`)
- Error boundaries: `src/app/error.tsx`, `src/app/not-found.tsx`

### API routes (13)
- `/api/ai/chat`, `/api/ai/hint` (unused by UI)
- `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`, `/api/auth/register`
- `/api/certificate`
- `/api/courses`, `/api/courses/[slug]`, `/api/lessons/[id]` (unused by client)
- `/api/notes`, `/api/progress`, `/api/run-code`

### Missing / Broken / Dead links
- **Missing routes (dead links):**
  - `/privacy` — linked in `src/components/layout/Footer.tsx` (404)
  - `/terms` — linked in `src/components/layout/Footer.tsx` (404)
- **Broken category filter link:**
  - `/courses?category=devops` in `src/components/layout/Sidebar.tsx` — slug `devops` does not exist in `src/data/categories.json` (actual slugs: `basics`, `programming`, `web-development`, `frontend-frameworks`, `backend-frameworks`, `ethical-hacking`, `good-to-know`, `ai-ml`, `databases`, `mobile-dev`, `cloud`). Sidebar also omits `basics`, `frontend-frameworks`, `backend-frameworks`, `good-to-know`.
- **Stub / mock / dead controls:**
  - `src/app/resources/page.tsx`: 4 hardcoded items with `url: '#'`.
  - `src/components/layout/Navbar.tsx`: Search input, Notifications button, and Profile button have no handlers or links.
  - `src/app/dashboard/page.tsx`: Hardcoded stats (`2` courses in progress, `14.5` hours learned) and hardcoded "Python for Beginners" card.
  - `src/app/api/ai/hint/route.ts`: Exists but not wired to any UI; returns mock string without key.
  - `src/middleware.ts`: Throws fatal error in production if `JWT_SECRET` is unset.

## Languages Taught & Content Inventory
- **11 categories:** Basics, Main Programming Languages, Web Development Essentials, Main Front-End Frameworks, Main Back-End Frameworks, Ethical Hacking, Good to Know Tools, AI & Machine Learning, Databases, Learn Mobile Apps Development, Cloud Computing.
- **61 courses** (`src/data/courses.json` 53 KB, `src/data/courseDetails.json` 435 KB):
  `aspnet-core`, `aws-cloud-practitioner`, `angular`, `basic-computer-programming`, `basic-computer-science`, `bootstrap`, `c-language`, `cpp`, `ctf-challenge-lab`, `computer-basics`, `cybersecurity-foundations`, `deep-learning-pytorch`, `django`, `docker`, `elixir`, `express-js`, `firebase-firestore`, `flask`, `flutter`, `gcp-cloud-engineer`, `git-github`, `golang`, `html5-css3`, `ionic-capacitor`, `java`, `javascript-es6`, `kotlin`, `kubernetes-orchestration`, `laravel`, `linux-command-line`, `machine-learning-basics`, `mongodb`, `mysql`, `nativescript`, `network-penetration-testing`, `next-js`, `php`, `perl-shell`, `postgresql`, `prompt-engineering-llms`, `python`, `python-data-science`, `react`, `react-native`, `redis`, `ruby`, `ruby-on-rails`, `rust`, `sqlite`, `serverless-architecture`, `spring-boot`, `svelte`, `swift`, `tailwind-css`, `typescript`, `vue-js`, `web-application-security`, `webpack-vite`, `npm-package-managers`, `arduino`, `robotics`.
- **454 lessons** (`src/data/lessons.json` 3,023 KB): 0 empty/short markdown, 454 with quizzes, 319 with starter code, **0** with `videoUrl` or external `resources` fields.
- **Compiler languages (`/api/run-code`):** python, javascript, typescript, java, cpp, c, php, kotlin, go/golang, ruby, rust, sql, swift, elixir, bash/shell.

## i18n State
- **UI locales:** 5 (`en`, `fr`, `es`, `de`, `pt`) in `src/store/useLanguageStore.ts` (persisted via Zustand `localStorage`).
- **Translation dictionary:** `src/lib/translations.ts` (628 lines, 31 KB) — **121 keys each** across all 5 languages.
- **Adoption:** 18 files use i18n (`Navbar`, `Sidebar`, `Footer`, `LanguageSelector`, `CodeEditor`, `QuizEngine`, `home`, `compilers`, `courses`, `course detail`, `dashboard`, `faq`, `leaderboard`, `learn`, `settings`).
- **Gaps:**
  - Pages/views **not** using i18n: `about`, `career`, `resources`, `login`, `register`, `profile` (`ProfileClientView`), `error.tsx`, `not-found.tsx`, `AiChatPanel`, `NotesPanel`, `CourseNotesPanel`, `CertificateModal`.
  - Hardcoded English strings remain inside translated components (e.g., `CodeEditor` syntax messages, `Footer` copyright line, `Navbar` button `title`s, `Dashboard` level/card labels).
  - Course content is **English-only** in a single 3 MB `src/data/lessons.json`. `src/lib/contentTranslator.ts` only does dictionary `replaceAll` for ~35 headings/phrases instead of per-course/per-language data files.

## Phase Task Lists

### 1. Pages
- [x] Add `/privacy` and `/terms` pages (fix dead links in `Footer.tsx`).
- [x] Fix `Sidebar.tsx` category link (`devops` -> valid slugs) and expose missing categories (`basics`, `frontend-frameworks`, `backend-frameworks`, `good-to-know`).
- [x] Link `/resources` from navigation (still need to replace `#` URLs with real curated entries).
- [x] Replace `#` placeholder URLs in `/resources` with real curated entries (marked "online only") — now hosts the **Projects & Resources** hub (`src/data/projectsAndResources.json` + `src/components/learn/ProjectsResourcesSection.tsx`): 14 tracks (13 languages + AI & ML) × 6 guided projects (beginner to advanced) + official docs & free resources.
- [ ] Wire `Navbar.tsx` search input and Notifications button (Profile button now links to `/profile`).
- [ ] Replace hardcoded stats/card in `src/app/dashboard/page.tsx` with real user progress from store/API.

### 2. i18n
- [x] Add i18n keys and `useTranslation` to `about`, `career` (hero/tabs), `resources`, `login`, `register`, `profile`, `error`, `not-found`, `AiChatPanel`, `NotesPanel`, `CourseNotesPanel`, `CertificateModal`.
- [x] Remove remaining hardcoded English strings in `CodeEditor`, `Footer`, `Navbar`, and `Dashboard` level badge.
- [x] Sync `<html lang>` dynamically when language changes (`src/components/layout/LanguageSync.tsx`).
- [x] Persist language choice (`useLanguageStore` via Zustand `persist` in `localStorage`).
- [x] Localize `/api/ai/chat` (system prompt language + localized offline intro/outro).
- [ ] Replace `contentTranslator.ts` phrase substitution with per-course/per-language data files loaded on demand.
- **Untranslated strings remaining:**
  - Deep English markdown prose in `src/data/lessons.json` (454 lessons, 3 MB) beyond dictionary headings/phrases in `contentTranslator.ts`.
  - Course titles/descriptions in `courses.json` / `courseDetails.json` beyond `contentTranslator.ts` dictionary.
  - Technical FAANG quiz bank inside `LessonClientView.tsx`.
  - DSA problem descriptions, system design patterns, and checklist bodies inside `src/app/career/page.tsx`.
  - `CodeEditor.tsx` detailed syntax issue messages/suggestions and `AuthorBanner` / `CourseUpdatesBanner` body copy.
  - Body text of offline fallback templates in `src/app/api/ai/chat/route.ts` (intro/outro are localized; technical bullets remain English).

### 3. Offline
- [x] Installable PWA: `public/manifest.json`, `public/icon.svg`, `public/icon-maskable.svg`, `public/offline.html`, linked in `src/app/layout.tsx`.
- [x] Versioned Service Worker (`public/sw.js`): caches app shell, static assets, and `/api/courses*` + `/api/lessons*` GET responses; leaves external origins untouched; safe update via `SKIP_WAITING` message.
- [x] Offline indicator & safe update banner (`src/components/layout/OfflineBanner.tsx`) with localized messages and pending-sync count.
- [x] Local-first progress persistence (`src/store/useLearnStore.ts` via Zustand `persist` in `localStorage`) with `pendingSync` queue flushed automatically on reconnect, wired into `LessonClientView.tsx`.
- [x] Replaced `next/font/google` with offline-safe system font variables in `src/app/globals.css` (`next build --webpack` passes offline).
- [x] Added localized "online only" message in `CodeEditor.tsx` when offline.
- [ ] Bundle/self-host Monaco Editor assets (currently `@monaco-editor/react` loads from CDN unless configured locally).
- [ ] Guard `src/middleware.ts` so Electron/offline production runs don't crash on missing `JWT_SECRET`.
- [ ] Add local-first notes queue fallback in `NotesPanel.tsx` when offline.

### 4. Content
- [x] Generated 305 independent, self-contained course guides (`public/guides/{en,fr,es,de,pt}/<slug>.md` — 61 courses × 5 languages) without modifying existing `lessons.json`.
- [x] Every guide covers: objectives, beginner-to-advanced concepts + module/lesson map, commented runnable examples, common mistakes, exercises with solutions, and summary.
- [x] OOP languages (plus frameworks/aliases) include all 9 OOP pillars (classes, objects, constructors, encapsulation, inheritance, polymorphism, abstraction, interfaces, composition) and native limitation/difference notes (C, Go, Rust, Elixir, JS, TS, Python, Java, C++, Kotlin, Swift, Ruby, PHP).
- [x] All 5 AI/ML courses (`machine-learning-basics`, `deep-learning-pytorch`, `prompt-engineering-llms`, `python-data-science`, `robotics`) include complete notes on ML basics, neural networks, LLMs, prompting, RAG, and ethics.
- [x] Created on-demand `src/components/learn/CourseGuidePanel.tsx` mounted in `CourseDetailClientView.tsx` (cached automatically by `/sw.js`).
- [x] Marked external Reference Resources in `CourseDetailClientView.tsx` as `online only`.
- [ ] Optionally split monolithic `src/data/lessons.json` (3 MB) into per-course JSON files for individual sublessons.
- [ ] Audit and complete starter/solution code for the 135 lessons missing starter code where applicable.

### 5. Chatbot
- [x] Localize `AiChatPanel.tsx` UI, greeting, placeholder, error messages, and active engine badge (`X-Chat-Mode`).
- [x] Added `src/lib/guideSearch.ts` to return **only** top 2–3 relevant Markdown sections (~1,800 chars max) from `public/guides/<lang>/<slug>.md` plus localized app navigation links — never whole courses.
- [x] Updated `src/app/api/ai/chat/route.ts`: tries local Ollama (`OLLAMA_BASE_URL` / `OLLAMA_MODEL`, default `qwen2.5:1.5b`) → optional Anthropic API → offline section-level guide search fallback, strictly in the selected language.
- [x] Added global floating `src/components/layout/ChatbotWidget.tsx` in `src/app/layout.tsx` so users can get app navigation & course help from any page.
- [ ] Wire or remove unused `/api/ai/hint/route.ts`.

### 6. Cleanup
- [ ] Remove or archive unused scripts in `scratch/` and legacy code in `_legacy/` once confirmed unneeded.
- [ ] Remove or wire unused API routes (`/api/courses`, `/api/courses/[slug]`, `/api/lessons/[id]`).
- [ ] Fix any TypeScript/ESLint errors and ensure `npm run build` passes cleanly.
- [ ] Update `electron/main.js` packaging/startup checks and remove redundant docs drift (`CLAUDE.md` / `WIKI.md` vs `AGENTS.md`).
