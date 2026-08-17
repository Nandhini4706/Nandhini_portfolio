# Nandhini M — Developer Portfolio

Built with React, Vite, Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, GitHub Pages, or any static host.

## Before you deploy — two things to replace

1. **Profile photo**
   Replace `public/images/nandhini-profile.jpg` with your real professional photo.
   Keep the same filename, or update the path in `src/data/profile.js` (`profile.photo`).
   *(A placeholder image is currently in place — the real photo you uploaded in chat
   wasn't accessible to the file system in this session, so it couldn't be copied in
   automatically.)*

2. **Resume PDF**
   Add your resume PDF at `public/resume/Nandhini-M-Resume.pdf` (exact filename).
   The Navbar and Hero "Download Resume" buttons already point to this path —
   no code changes needed once the file is there.
   Delete `public/resume/PLACE_RESUME_HERE.txt` once you've added the real file.

## Editing content

Everything text-based — name, skills, projects, achievements, education,
certifications, contact links — lives in one file:

```
src/data/profile.js
```

Edit values there and the whole site updates. No need to touch component files
unless you're changing layout or design.

## Structure

```
src/
  components/   UI sections (Navbar, Hero, Skills, Projects, etc.)
  data/         profile.js — single source of truth for content
  hooks/        useTheme.js — light/dark mode logic
public/
  images/       profile photo, favicon
  resume/       resume PDF goes here
```
