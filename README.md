# Sai Kiran Addula — Full-Stack Developer

Obsidian Noir portfolio rebuilt with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3 and a Node.js contact API.

## Requirements
- Node.js 20.9+ (Node.js 22 LTS recommended)
- npm

## Run locally
1. Clone the repository:
   `git clone https://github.com/addulasaikiran-ops/porttiij.git`
2. Enter the project and install dependencies:
   `cd porttiij`
   `npm install`
3. Copy `.env.example` to `.env.local` and configure Resend:
   `cp .env.example .env.local`
4. Start the development server:
   `npm run dev`
5. Open http://localhost:3000.

## Required personal assets
Place the following files in `public/`:
- `portrait.jpg` — a 720×900 (4:5) portrait photo. The page shows a designed fallback until it is added.
- `resume.pdf` — current PDF resume. The Resume link points to this file.

The supplied archive does contain the portrait photo at `assets/e4990d23cb3b861f-img-u7534729772670664492-1.png` (it is JPEG data despite the `.png` extension). Extract it, rename it to `portrait.jpg`, and place it in `public/`. The archive does not contain a resume PDF; add your current `resume.pdf` separately.

## Contact form setup
The API sends messages using Resend. Create an API key at https://resend.com, verify the sender domain or use a permitted test sender, then set:
- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL` (defaults to addulasrihari@gmail.com)

Set the same values in Vercel → Project → Settings → Environment Variables. Redeploy after changing environment variables. The API includes server-side validation, a basic in-memory limit of 5 requests per 10 minutes per IP, and in-memory idempotency. In-memory limits/idempotency are best-effort on serverless instances; use a shared store for strict global enforcement.

## Deploy to Vercel
1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import `addulasaikiran-ops/porttiij`.
3. Keep the detected Next.js build settings.
4. Add the Resend environment variables above.
5. Deploy. Add `portrait.jpg` and `resume.pdf` under `public/` and push a new commit if you have not already.

## Scripts
- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — Next.js lint command

## Project status
The site keeps SportsLink marked **In Progress** and describes the other portfolio projects using the supplied project brief. The design is responsive and includes project filters, case-study dialogs, deep links, a command palette, reduced-motion styles and the contact form.
