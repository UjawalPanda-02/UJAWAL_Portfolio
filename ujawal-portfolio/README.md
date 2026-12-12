# Ujawal Panda — Four Dimensions Portfolio

A responsive, multi-page portfolio built with React, Vite and React Router. The design is a chapter-based visual system with four coordinated aesthetics, a global light/dark toggle and scroll-led interactions.

## Four visual chapters

1. **Midnight Quantum** — AI/ML hero, electric cyan and hyper-blue orbital graphics.
2. **Titanium Aurora** — About, profile portrait, mint/violet styling and interactive toolkit.
3. **Solar Amber & Carbon** — project showcase, filters and project case studies.
4. **Stealth Titanium** — pinned journey timeline, recognition and contact styling.

The top navigation theme toggle switches the site-wide surfaces between light and dark mode and remembers the visitor's choice in local storage. Chapter accent colours stay distinct in both modes.

## Pages

- `/` — split hero with timed rotating identity/headline, orbital labels, large photo introduction, sticky project storytelling, live GitHub repositories and interactive toolkit.
- `/about` — profile, interests and skills.
- `/projects` — filterable project index and live GitHub repository browser.
- `/projects/:slug` — project case studies with challenge, approach, highlights and navigation anchors.
- `/experience` — scroll-pinned horizontal milestone timeline on desktop; readable vertical timeline on mobile.
- `/contact` — contact details and an email-draft form.

## Motion and interaction

- Hero identity and headline rotate every five seconds. Hover/focus pauses the cycle; reduced-motion preferences disable automatic rotation.
- `PROJECT THINKING` and `{ idea → impact }` travel around the 3D-inspired hero object.
- The About portrait uses pointer-driven 3D tilt and layered depth.
- Toolkit features a technology constellation, category filters and 3D hover cards. No arbitrary skill percentages are shown.
- Desktop journey timeline pins while scrolling, drawing a horizontal line before revealing one milestone at a time. Mobile uses a vertical timeline.
- Global scroll progress, a homepage chapter indicator, subtle magnetic controls and route transitions are included.
- Scroll reveals never hide content if the observer is unsupported or delayed.
- Motion respects `prefers-reduced-motion` where applicable.

## Timeline date accuracy

The education period is shown as **2025–2029**. The supplied resume/profile did not provide calendar years for most competition, award and leadership milestones, so those cards are marked **DATE NOT LISTED** rather than assigned guessed years. Update `timelineEvents` in `src/data/siteData.js` when exact dates are confirmed.

## Run locally

Use Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Personalise before publishing

1. Replace `public/images/profile-placeholder.svg` with your own portrait. Prefer a well-lit vertical image. Save it as `profile.jpg`, then update the two portrait `src` values in `src/pages/Home.jsx` and `src/pages/About.jsx` to `/images/profile.jpg`.
2. Replace `public/resume/Ujawal_Panda_Resume.docx` with your latest resume.
3. Review `src/data/siteData.js`. Confirm project descriptions, statuses, tools and timeline information before publishing.
4. Add verified repository and live-demo URLs to each project. Leave a URL as `null` until it exists.
5. The contact form opens the visitor's email app with a pre-filled message. It does not send or store messages. Connect a form service or backend before relying on server-side submissions.

## Deploy

This project includes `vercel.json` for client-side route rewrites. Import the repository into Vercel and use:

- Build command: `npm run build`
- Output directory: `dist`

## Content integrity

Project statuses are intentionally labelled (concept, prototype, academic project or in development). The portfolio avoids invented performance metrics, unverified project links and unconfirmed timeline dates.
