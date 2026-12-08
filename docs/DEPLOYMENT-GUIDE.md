# Deployment Guide: MathsPath MVP (Vercel)

**Project:** MathsPath – Engineering Mathematics-I Study Assistant  
**Student Name:** Rahul Singh  
**Roll Number:** 2602003  
**GitHub Repository:** https://github.com/Rahulyadavx01/MathsPath-MVP.git  
**Tech Stack:** React 18 + TypeScript + Vite (static client-side web app using browser `localStorage`)

---

## 1. Pre-Deployment Checklist

Run these checks locally inside `MathsPath-MVP/` before deploying:

1. **Install dependencies** (if on a fresh clone):
   ```bash
   npm install
   ```
2. **TypeScript check and production build:**
   ```bash
   npx tsc --noEmit
   npm run build
   ```
   - Confirm `dist/index.html` and `dist/assets/` are generated cleanly with zero errors.
3. **Preview the production bundle locally:**
   ```bash
   npm run preview
   ```
   - Open `http://localhost:4173/` and verify:
     - All assets load with zero console or 4xx/5xx network errors.
     - **Study Plan**, **Topic Learning**, and **Practice Questions** navigation and buttons all work.
     - `localStorage` (`mathspath_mvp_v1`) saves completed topics and practice scores across page refresh.
     - Mobile layout (`375px`) stacks cleanly with no horizontal overflow.
4. **Push latest commits to GitHub:**
   ```bash
   git status
   git push -u origin main
   ```

---

## 2. Vercel Build Settings for This Project

MathsPath is a static Vite single-page app with **no backend, no database, and no API keys**:

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (repository root)
- **Install Command:** `npm install`
- **Build Command:** `npm run build` (`tsc -b && vite build`)
- **Output Directory:** `dist`
- **Environment Variables:** None required

---

## 3. Option A — Deploy via Vercel Dashboard (Recommended)

1. Go to https://vercel.com and sign in with your **GitHub** account (`Rahulyadavx01`).
2. Click **Add New… → Project**.
3. Select the **`Rahulyadavx01/MathsPath-MVP`** repository and click **Import**.
4. Confirm the project settings match Section 2:
   - Project Name: `mathspath-mvp`
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Leave **Environment Variables** empty.
6. Click **Deploy** and wait for the build to reach **Ready**.
7. Copy your live HTTPS URL (for example, `https://mathspath-mvp.vercel.app`) and test it on desktop and mobile.

---

## 4. Option B — Deploy via Vercel CLI

If you prefer deploying from the terminal inside `MathsPath-MVP/`:

```bash
npx vercel login
npx vercel --prod
```

When prompted:
- Set up and deploy? **Yes**
- Which scope? Select your Vercel account (`rahulyadavx01`)
- Link to existing project or create new? Select/create `mathspath-mvp`
- Directory where code is located? `./`
- Override settings? **No** (auto-detected Vite settings are already `npm run build` and `dist`)

---

## 5. Post-Deployment Verification (Live URL)

Once your live Vercel URL is ready, open it in a browser and check:

1. **Homepage & Assets:** Page title shows `MathsPath — Engineering Mathematics-I`, CSS and JS load with zero Console or Network errors.
2. **Navigation & Buttons:** Switch between `1 Study Plan`, `2 Topic Learning`, and `3 Practice Questions`; test **Study Topic →**, **Go to Practice →**, **← Previous Topic**, **Next Topic →**, and **Back to Study Plan**.
3. **`localStorage` Persistence:** Mark a topic completed and submit a practice answer, refresh the deployed page, and confirm both stay saved.
4. **Mobile Responsiveness:** Open the live URL on a phone (or browser DevTools at `375px` width) and verify there is no horizontal scrolling or overlapping text.
