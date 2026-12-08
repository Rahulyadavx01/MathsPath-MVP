# Feature Checklist: MathsPath MVP

**Project Name:** MathsPath – Engineering Mathematics-I Study Assistant  
**Student Name:** Rahul Singh  
**Roll Number:** 2602003  
**Live URL:** https://mathspath-mvp.vercel.app  
**GitHub Repository:** https://github.com/Rahulyadavx01/MathsPath-MVP.git  

---

## 1. Must-Have Features

| # | Feature | Status | Evidence of Implementation | How It Was Tested | Any Remaining Issue | Reason if Partial or Cut |
|---|---|---|---|---|---|---|
| 1 | **Study plan** (view Engineering Mathematics-I units, select a unit, follow ordered topics, mark topics completed, save progress in `localStorage`) | **Done** | Implemented in `src/components/StudyPlan.tsx`, `src/data/mathsData.ts`, `src/utils/storage.ts`, and `src/App.tsx` (key: `mathspath_mvp_v1`). | Tested switching all 3 units, verifying ordered topic lists (`1, 2, 3...`), clicking **Study Topic →**, checking completion boxes, and refreshing `http://localhost:5173/` and `http://localhost:4173/` to confirm saved progress remained (`docs/TEST-REPORT.md`). | Built-in units/topics are clearly labeled **sample** Engineering Mathematics-I syllabus data until verified against the student's university syllabus; progress is stored only in the current browser (`localStorage`). | N/A (Done) |
| 2 | **Topic learning with explanations, formulas, and solved examples** (topic title, beginner-friendly English + Hindi/English tips, formulas, worked numerical steps, Back & Practice buttons) | **Done** | Implemented in `src/components/TopicLearning.tsx`, `src/data/mathsData.ts`, and `src/App.css`. | Opened topics from Study Plan, verified title, plain-language explanation, `Hindi + English Tip:`, monospace formula boxes, numbered step-by-step worked numericals, **← Previous Topic** / **Next Topic →**, **Back to Study Plan**, and **Go to Practice →** on desktop, tablet, and mobile (`docs/TEST-REPORT.md`). | Content covers 7 sample topics across 3 units; more syllabus topics can be added later in `src/data/mathsData.ts`. | N/A (Done) |
| 3 | **Practice questions with answer checking and explanations** (one question at a time, format guide, answer check, explanation, next/previous navigation, final score saved in `localStorage`) | **Done** | Implemented in `src/components/PracticeQuestions.tsx`, `src/utils/storage.ts`, `src/App.tsx`, and `src/components/StudyPlan.tsx`. | Tested empty submit validation, incorrect answers, correct answers (including `3x² + 4x - 5` and numeric answers), moving between questions, Final Score summary, and browser refresh persistence on both dev (`:5173`) and production preview (`:4173`) builds (`docs/TEST-REPORT.md`). | Only final simplified answers are checked automatically; step-by-step rough working is not graded automatically (this is clearly explained on screen). | N/A (Done) |

---

## 2. Excluded Features (Out of MVP Scope)

| Excluded Feature | Status | Reason Excluded from This MVP |
|---|---|---|
| **Login and registration** | **Cut (Excluded)** | Not required for basic study planning, topic learning, or local practice; progress is stored directly in browser `localStorage` without user accounts. |
| **AI chatbot** | **Cut (Excluded)** | Excluded to keep the MVP simple, reliable, and free of paid external APIs or unverified AI answers. |
| **Payment gateway** | **Cut (Excluded)** | MathsPath is a free first-year student MVP college project with no paid plans or subscriptions. |
| **Social sharing** | **Cut (Excluded)** | Social feeds, comments, and sharing distract from the core solo exam-preparation workflow. |
| **Notifications** | **Cut (Excluded)** | Push/email reminders require background services or user accounts, which are outside the MVP scope. |
| **Admin dashboard** | **Cut (Excluded)** | Sample syllabus data is stored cleanly in `src/data/mathsData.ts`, so no backend or admin panel is needed for this MVP. |
