# Naveenkumar Adanapattu — AI Engineer Portfolio

Personal portfolio website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Your Personal Links & Assets

All personal information, URLs, skills, projects, experience, education, and certifications live in a single typed file:

- `src/data/portfolio.ts`

### 1. Social & Project Links
Replace `null` values in `SOCIAL_LINKS` and `PROJECTS` with your real URLs:
- LinkedIn, GitHub, and live portfolio domain
- GitHub repository and live demo URLs for **Nebuela GPT**, **DevPilot AI**, and **SightFrame**

### 2. Resume PDF
1. Place your PDF at `public/resume/Naveenkumar_Adanapattu_Resume.pdf`
2. Set `resumeAvailable: true` in `src/data/portfolio.ts`

### 3. Certificates
1. Place authentic PDF or image files in `public/certificates/`
2. Update `fileUrl` (e.g., `"/certificates/powerbi-internship.png"`) and `fileType` (`"pdf"` or `"image"`) in `CERTIFICATIONS` inside `src/data/portfolio.ts`

### 4. Project Screenshots
1. Place real project captures in `public/projects/`
2. Update `screenshotPath` on each entry in `PROJECTS` inside `src/data/portfolio.ts`

### 5. Contact Form Email Delivery
The contact form submits to `src/app/api/contact/route.ts` and uses [Resend](https://resend.com). It **never fakes success** when credentials are missing.

1. Copy `.env.example` to `.env.local`
2. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`
3. Add the same environment variables in your Vercel project settings

## Scripts

```bash
npm run typecheck   # TypeScript verification
npm run build       # Production build
npm run start       # Serve production build
```

## Deploy to GitHub & Vercel

### Push to GitHub
```bash
git init
git add .
git commit -m "Initial AI engineer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Deploy on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Add environment variables from `.env.example`.
3. Click **Deploy**.
4. Once deployed, attach your custom domain in **Settings → Domains** and update `NEXT_PUBLIC_SITE_URL`.

## Folder Structure

```text
src/
  app/
    api/contact/route.ts
    projects/[slug]/page.tsx
    globals.css
    icon.svg
    layout.tsx
    not-found.tsx
    page.tsx
  components/
    About.tsx
    Achievements.tsx
    ArchitectureDiagram.tsx
    Certifications.tsx
    Contact.tsx
    Education.tsx
    Experience.tsx
    Footer.tsx
    Hero.tsx
    MotionPrimitives.tsx
    Navbar.tsx
    Projects.tsx
    ScrollToTop.tsx
    Skills.tsx
    ThemeProvider.tsx
  data/portfolio.ts
  lib/utils.ts
public/
  certificates/
  images/
  projects/
  resume/
```
