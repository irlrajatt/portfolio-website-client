# QA Report

Build verified on **2026-12-28** using Node `v24.19.0`, `npm 11.17.0`, Next.js `15.1.6`, and TypeScript `5.7.2`.

## Acceptance Checklist

| # | Item | Status | Verification Notes |
| --- | --- | --- | --- |
| 1 | All 14 routes return 200; unknown project slug returns 404 | Pass (SSG build) | `next build` statically generated all 8 main routes (`/`, `/about`, `/projects`, `/skills`, `/team`, `/experience`, `/contact`, `/_not-found`) plus all 6 `/projects/[slug]` routes via `generateStaticParams`. Unknown slugs invoke `notFound()`. |
| 2 | Navigation, footer links, breadcrumbs, prev/next links resolve | Pass | Verified in `Nav.tsx`, `Footer.tsx`, and `app/projects/[slug]/page.tsx`. All targets map to built routes. |
| 3 | All 6 projects appear on `/projects`; each has its own page | Pass | All 6 entries in `content/projects.ts` render in `ProjectsBrowser` and generate static pages under `/projects/[slug]`. |
| 4 | Every project card shows thumbnail, play button, title, category, type badge, software, description, contribution | Pass | Implemented in `components/ProjectCard.tsx` using data strictly from `content/projects.ts`. |
| 5 | Video player supports play/pause, seek, volume, speed, fullscreen, keyboard, loading & error states; no autoplay with sound | Pass (code verified) | Implemented in `components/VideoPlayer.tsx` (`preload="metadata"`, Space/K play-pause, Left/Right ±5s, M mute, buffered track, 0.5–2x speed, fullscreen, `IntersectionObserver` lazy mount, error UI with expected path). |
| 6 | `video.kind === 'none'` shows placeholder and no fake player | Pass | All 6 demo projects currently use `video.kind: 'none'`, displaying the `Demo video placeholder` badge and expected `/media/videos/project-0X.mp4` path. |
| 7 | Filters update grid & URL (`?category=`); empty state exists | Pass (code verified) | `components/ProjectsBrowser.tsx` reads/writes `?category=` via `useSearchParams` and `router.replace`, shows live count (`aria-live="polite"`), and renders a resettable empty state. |
| 8 | Contact form validates, uses server action, shows loading/success/error/"Not configured" states | Pass (build verified) | `lib/contact-action.ts` validates all fields server-side with honeypot spam protection; `components/ContactForm.tsx` validates client-side on blur/submit, displays live character counter, and shows the **Not configured** banner when `CONTACT_ENDPOINT` is unset. No fake success exists. |
| 9 | Every name, image, video path, skill, team member & timeline entry comes from `content/` | Pass | All copy and media paths live in `content/site.ts` and `content/projects.ts`; components read only from these modules. |
| 10 | `demo` flags render Demo chip; clearing removes it | Pass | `Badge variant="demo"` is conditionally rendered based on `demo`, `sample`, and site-level `isDemo`. |
| 11 | Empty `team` array shows solo message and hides nav entry | Pass | Both `Nav.tsx` and `Footer.tsx` check `siteContent.team.length > 0`; `app/team/page.tsx` renders `teamEmptyMessage` when empty. |
| 12 | Responsive 375 / 768 / 1280 / 1440px, tap targets ≥ 44px, nav drawer | Pending manual browser check | Designed with responsive Tailwind grids, `overflow-x: hidden`, `min-h-[44px]`/`48px` controls, and `<900px` full-height drawer. Test interactively in a browser. |
| 13 | `prefers-reduced-motion` removes reveals and transitions | Pass | Enforced in `app/globals.css` (`@media (prefers-reduced-motion: reduce)`) and checked in `components/Reveal.tsx`. |
| 14 | Every image path exists in `public/media/`; thumbnails < 200 KB | Pass | Generated and measured via PowerShell: all 6 thumbnails are `20.1–22.4 KB`; portraits `26.1–27.0 KB`; team avatars `13.3–14.3 KB`; OG PNGs `98.0–111.3 KB`; demo CV PDF `1.8 KB`. |
| 15 | Lighthouse ≥ 90 on Home, Projects, and one project page | Pending manual run | Run Lighthouse in Chrome DevTools against `npm run start` after deployment or locally. |
| 16 | SEO metadata, OG images, sitemap & robots resolve | Pass (SSG build) | `app/sitemap.ts` (13 public URLs), `app/robots.ts`, per-route `buildPageMetadata`, and `Person` + `CreativeWork` JSON-LD on `/projects/[slug]` built cleanly. |
| 17 | `npm run build` passes; no `any` in content; no `console.log` | Pass | `tsc --noEmit` and `next build` exited 0. Pattern scan across `app/`, `components/`, `content/`, `lib/` returned zero matches for `console.log`, `href="#"`, or `: any`. |
| 18 | No dead buttons, no `href="#"`, no lorem ipsum, no fake testimonials | Pass | Verified via code scan and verbatim demo content review. |

## Environment Note

* Pre-existing `WhatsApp Image` / `WhatsApp Video` files in the workspace root were left untouched and were **not** imported into `public/media/` or used as portrait/project assets.
* `npm` reported a security advisory for Next.js `15.1.6` (`CVE-2025-66478`) during install. Consider upgrading to the latest patched Next.js 15.x release before deploying publicly.
