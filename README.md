# NEFFEX EDITZ — Video Editing & Creative Portfolio

**Tagline:** *Two Creators. One Creative Vision.*

A complete, multi-page, responsive video editing portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and **EmailJS** for **NEFFEX EDITZ** (Tushar and Ankit).

---

## Verified Brand Summary

* **Brand:** NEFFEX EDITZ
* **Team Members:** Tushar & Ankit (Video Editors and Creative Team Members)
* **Education:** B.Com, Delhi University School of Open Learning (DU SOL) — currently pursuing
* **Editing Experience:** 2 years each
* **Confirmed Software:** CapCut
* **Confirmed Skills:** Reels and Shorts Editing, YouTube Video Editing, Transitions and Effects, Text Animation, Sound Effects, Subtitles and Captions, Storytelling, Commercial Ads
* **Shared Email:** `neffexofficial001@gmail.com`
* **Phone / WhatsApp:**
  * Tushar: `9667150638` (`https://wa.me/919667150638`)
  * Ankit: `7011852711` (`https://wa.me/917011852711`)
* **Instagram:** `@tusharr04_` (`https://www.instagram.com/tusharr04_/`)

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Create local environment file
cp .env.local.example .env.local

# 3. Fill in your EmailJS values in .env.local, then start the dev server
# (Use npm.cmd on Windows PowerShell if npm.ps1 is blocked)
npm run dev
```

Open `http://localhost:3000`.

### Build & Typecheck

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Connecting Contact Form with EmailJS (Gmail — No Domain Required)

The contact form uses `@emailjs/browser` so enquiries go straight to `neffexofficial001@gmail.com` without needing a custom domain.

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. In **Email Services → Add New Service**, choose **Gmail**, connect `neffexofficial001@gmail.com`, and copy the **Service ID**.
3. In **Email Templates → Create New Template**:
   * **To Email:** `neffexofficial001@gmail.com` (fixed in the dashboard — never supplied by the browser)
   * **Reply To:** `{{email}}`
   * **Subject:** `[Portfolio Enquiry] {{subject}}`
   * **Content:** include `{{name}}`, `{{email}}`, `{{project_type}}`, `{{subject}}`, and `{{message}}`
   * Save and copy the **Template ID**.
4. In **Account → General**, copy your **Public Key**.
5. Put those three values into `.env.local` (for local testing) and into **Netlify → Site configuration → Environment variables** (for production):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

---

## Deploying to Netlify via GitHub

1. Initialize Git (if needed), verify `.env.local` and `.env` are ignored by `.gitignore`, and push to GitHub.
2. In Netlify, choose **Add new site → Import an existing project → GitHub** and select the repository.
3. Netlify reads `netlify.toml` automatically (`npm run build` with `@netlify/plugin-nextjs`).
4. Add `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` under **Site configuration → Environment variables**.
5. Trigger a deploy and test the `/contact` form on your live `.netlify.app` URL.
