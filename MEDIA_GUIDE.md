# Media Guide

Every visual asset lives under `public/media/`. Run `npm run generate:media` at any time to regenerate placeholder graphics (dark-violet abstract cards, monogram avatars, OG images, and a demo CV PDF).

## Asset Replacement Table

| File Path | Used On | Required Dimensions / Ratio | Max Size | Replacement Notes |
| --- | --- | --- | --- | --- |
| `public/media/videos/project-01.mp4` … `project-06.mp4` | `/projects/[slug]` (`VideoPlayer`) | 16:9 (1920×1080 recommended) | 25 MB (or use embed) | H.264 MP4 + AAC audio. Set `video.kind: 'file'` in `content/projects.ts`. |
| `public/media/thumbnails/project-01.webp` … `project-06.webp` | `/`, `/projects`, `/projects/[slug]` | 1600×900 (16:9) | < 200 KB | Export WebP (quality 78–85). Keep same filenames or update `thumbnail` in `content/projects.ts`. |
| `public/media/images/profile.webp` | `/`, `/about` | 1200×1500 (4:5) | < 250 KB | Replace monogram placeholder with portrait photograph and update `profileImageAlt` in `content/site.ts`. |
| `public/media/images/about.webp` | `/` (About preview) | 1200×1500 (4:5) | < 250 KB | Workspace / editing bay shot or detail image. Update `aboutImageAlt` in `content/site.ts`. |
| `public/media/images/team/priya-sharma.webp` | `/team` | 800×800 (1:1) | < 150 KB | Square headshot or remove member from `team` in `content/site.ts`. |
| `public/media/images/team/daniel-okafor.webp` | `/team` | 800×800 (1:1) | < 150 KB | Square headshot. |
| `public/media/images/team/sofia-marchetti.webp` | `/team` | 800×800 (1:1) | < 150 KB | Square headshot. |
| `public/media/og/<route>.png` | Open Graph & Twitter metadata | 1200×630 | < 300 KB | Routes: `home`, `about`, `projects`, `skills`, `team`, `experience`, `contact`, plus each project slug. |
| `public/media/cv/alex-morgan-cv.pdf` | `/` (View demo CV link) | A4 / Letter PDF | < 2 MB | Replace with your real CV PDF, or update `personal.cvPath` in `content/site.ts`. |

---

## Switching a Project to a Local Video File

1. Copy your encoded MP4 into `public/media/videos/project-01.mp4`.
2. Open `content/projects.ts` and update that project's `video` object:

```ts
video: {
  kind: 'file',
  src: '/media/videos/project-01.mp4',
  expectedPath: '/media/videos/project-01.mp4',
  captionsSrc: '/media/videos/project-01.vtt', // optional WebVTT captions
},
```

---

## Switching a Project to a YouTube or Vimeo Embed

`VideoPlayer` automatically converts standard YouTube (`youtube.com/watch?v=...`, `youtu.be/...`) into privacy-enhanced `youtube-nocookie.com/embed/...` URLs and Vimeo links into `player.vimeo.com/video/...` URLs. The iframe only mounts after the visitor clicks play (click-to-load facade).

### Step-by-step:

1. Upload your video to YouTube (Unlisted or Public) or Vimeo.
2. Copy the share URL, for example:
   * YouTube: `https://www.youtube.com/watch?v=VIDEO_ID` or `https://youtu.be/VIDEO_ID`
   * Vimeo: `https://vimeo.com/123456789`
3. Open `content/projects.ts` and update the project's `video` object:

```ts
video: {
  kind: 'embed',
  src: 'https://youtu.be/VIDEO_ID',
},
```

4. Rebuild (`npm run build`) and verify the click-to-load play facade on `/projects/<slug>`.

---

## Keeping Assets Placeholder / Honest

If a video is not ready yet, keep `kind: 'none'`:

```ts
video: {
  kind: 'none',
  src: '/media/videos/project-01.mp4',
  expectedPath: '/media/videos/project-01.mp4',
},
```

This displays the poster with a clear **Demo video placeholder** badge and the expected file path instead of faking playback.
