# Simplified Implementation Plan: MathsPath MVP

**Project:** MathsPath – Engineering Mathematics-I Study Assistant  
**Student Name:** Rahul Singh  
**Roll Number:** 2602003  
**Design Reference:** [MathsPath-Wireframe.html](./MathsPath-Wireframe.html) (grayscale cards, clear borders, simple navigation)  
**Product Scope Reference:** [PRODUCT-BRIEF.md](./PRODUCT-BRIEF.md)  

---

## Strict MVP Scope (Only 3 Must-Have Features)

This plan builds **only** the three Must-have features from `PRODUCT-BRIEF.md`:
1. **Study Plan** — Select an Engineering Mathematics-I unit, view topics in recommended order, mark topics as completed, and save completion status in `localStorage`.
2. **Topic Learning** — View a topic's explanation, key formulas, and step-by-step solved numerical example, and move between topics.
3. **Practice Questions** — Attempt practice questions for a topic, submit an answer, see whether it is correct or incorrect with the correct answer and explanation, and view a simple practice score.

**Removed / Excluded:** No exam-date planner, no daily study-hours estimator, no language switcher, no confidence rating dropdown, no custom syllabus parser, no login/signup, no payments, no AI chatbot, no social features, no notifications, no admin dashboard, and no paid APIs or backend databases.

**Data Rule:** No invented university syllabus claims or interview evidence. Built-in topics use clearly labeled **sample** Engineering Mathematics-I units/topics (including the Differentiation example from `MathsPath-Wireframe.html`).

---

## 1. Project Folder and File Structure

A minimal, beginner-friendly Vite + React + TypeScript layout:

```text
MathsPath-MVP/
├── docs/
│   ├── PRODUCT-BRIEF.md
│   ├── MathsPath-Wireframe.html
│   └── IMPLEMENTATION-PLAN.md
├── src/
│   ├── components/
│   │   ├── StudyPlan.tsx           # Feature 1: Unit selector + ordered topics + completion
│   │   ├── TopicLearning.tsx       # Feature 2: Explanation, formulas, solved example
│   │   └── PracticeQuestions.tsx   # Feature 3: Question input, answer check, explanation, score
│   ├── data/
│   │   └── mathsData.ts            # Sample Engineering Mathematics-I units, topics, examples, questions
│   ├── utils/
│   │   └── storage.ts              # Simple localStorage load/save functions
│   ├── App.tsx                     # Holds active view ('plan' | 'learn' | 'practice') and shared state
│   ├── App.css                     # Simple grayscale wireframe CSS (desktop + mobile)
│   └── main.tsx                    # React entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 2. Recommended React Components

Only **three feature components** plus `App.tsx`—easy to read and explain in a college viva:

1. **`App.tsx`**
   - Displays the simple grayscale header (`MATHSPATH – Engineering Mathematics-I`) and a 3-step bar (`1. Study Plan`, `2. Topic Learning`, `3. Practice Questions`).
   - Stores `activeView` (`'plan' | 'learn' | 'practice'`), `selectedUnitId`, `selectedTopicId`, and `completedTopicIds`.
2. **`StudyPlan.tsx` (Feature 1)**
   - Lets the student pick a unit from a simple unit selector.
   - Displays that unit's topics in recommended order (`1, 2, 3...`), a completion checkbox per topic, overall progress (`X / Y completed`), and a **Study Topic** button on each row.
3. **`TopicLearning.tsx` (Feature 2)**
   - Displays the selected topic's plain-language explanation, key formulas box, and step-by-step solved numerical example.
   - Provides **Previous Topic**, **Next Topic**, **Back to Study Plan**, and **Practise Questions** buttons.
4. **`PracticeQuestions.tsx` (Feature 3)**
   - Displays the topic's practice questions one at a time, an answer input box, and a **Submit Answer** button.
   - Shows whether the submitted answer is **Correct** or **Incorrect**, displays the correct answer and short explanation, updates the simple score (`Score: X / Y`), and includes a **Mark Topic Completed** button.

---

## 3. Implementation Steps (By Task)

### Task 1: Create the Vite + React + TypeScript Project & Grayscale CSS
- **Files created or modified:**
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`
  - `src/main.tsx`, `src/App.tsx`, `src/App.css`
- **What gets built:**
  - Standard Vite React + TypeScript setup with zero extra UI libraries.
  - Plain grayscale styling in `src/App.css` matching the wireframe's clean black/grey borders, white cards, and mobile layout.
- **How to test the result:**
  - Run `npm run dev` and open the local URL in your browser to confirm the page loads cleanly with the header and 3-step bar.

### Task 2: Add Types & Sample Mathematics-I Data
- **Files created or modified:**
  - `src/data/mathsData.ts`
- **What gets built:**
  - Simple TypeScript interfaces (`Unit`, `Topic`, `SolvedStep`, `PracticeQuestion`) and clearly labeled sample Engineering Mathematics-I units/topics (starting with the wireframe's Differentiation / Power Rule lesson and practice numerical).
- **How to test the result:**
  - Run `npx tsc --noEmit` to confirm all data structures pass TypeScript checks with no errors.

### Task 3: Implement Feature 1 — Study Plan & `localStorage` Saving
- **Files created or modified:**
  - `src/utils/storage.ts`
  - `src/components/StudyPlan.tsx`
  - `src/App.tsx` (modified to connect `StudyPlan` and `localStorage`)
- **What gets built:**
  - Unit selector showing available Mathematics-I units.
  - Ordered list of topics for the selected unit, completion checkboxes, and simple progress count (`X of Y topics completed`).
  - `storage.ts` saves `completedTopicIds` (and selected unit ID) in browser `localStorage`.
- **How to test the result:**
  - Switch between units and verify the topic list updates in recommended order.
  - Check a topic's completion checkbox, refresh the browser page, and confirm the checkbox and progress count stay saved.

### Task 4: Implement Feature 2 — Topic Learning
- **Files created or modified:**
  - `src/components/TopicLearning.tsx`
  - `src/App.tsx` (modified to pass the active topic and navigation callbacks)
- **What gets built:**
  - Renders the selected topic's explanation, formula list inside a highlighted formula box, and numbered step-by-step solved numerical example.
  - Buttons to move to **Previous Topic**, **Next Topic**, **Back to Study Plan**, or **Practise Questions**.
- **How to test the result:**
  - Click **Study Topic** on a topic in Study Plan.
  - Confirm the explanation, formulas, and numbered solution steps render clearly.
  - Click **Next Topic** and **Previous Topic** to confirm smooth navigation between topics in the unit.

### Task 5: Implement Feature 3 — Practice Questions & Answer Checking
- **Files created or modified:**
  - `src/components/PracticeQuestions.tsx`
  - `src/App.tsx` (modified to render `PracticeQuestions` and handle marking a topic completed)
- **What gets built:**
  - Renders practice questions for the current topic with a text input and **Submit Answer** button.
  - Checks the student's answer, displays **Correct** or **Incorrect**, shows the correct answer and explanation, updates the session practice score (`correct / total`), and allows marking the topic completed.
- **How to test the result:**
  - Submit a wrong answer and confirm it shows **Incorrect** along with the correct answer and explanation.
  - Submit the right answer (including spaces or `²`, e.g., `3x² + 4x - 5` or `3x^2+4x-5`) and confirm it shows **Correct** and increments the score.
  - Click **Mark Topic Completed**, return to Study Plan, and verify the topic stays checked after refreshing.

### Task 6: Final Check (TypeScript, Build & Mobile View)
- **Files created or modified:**
  - `src/App.css` (minor responsive adjustments only if needed)
- **What gets built:**
  - Ensure all screens work cleanly on both desktop and mobile screen widths (`<= 640px`).
- **How to test the result:**
  - Run `npx tsc --noEmit` and `npm run build`.
  - Test the built app via `npm run preview` on desktop and mobile widths in browser DevTools.

---

## 4. How the Study Plan Will Work

1. On the **Study Plan** view, the student selects an Engineering Mathematics-I unit from a dropdown/button list.
2. The app reads that unit's topics from `src/data/mathsData.ts` in their recommended order (`1, 2, 3...`).
3. Each topic row shows:
   - Order number and topic title
   - A checkbox to mark the topic completed/incomplete
   - A **Study Topic** button to open that topic in **Topic Learning**
4. A simple progress line at the top shows how many topics in the selected unit are completed (e.g., `1 / 3 topics completed`).

---

## 5. How Topic Explanations, Formulas, and Solved Examples Will Be Displayed

Inside `TopicLearning.tsx`, each topic renders three clear stacked cards (matching Screen 3 of `MathsPath-Wireframe.html`):
1. **Explanation Card:** Plain-language summary of the concept.
2. **Important Formulas Card:** Highlighted `.formula-box` displaying each formula clearly.
3. **Solved Numerical Example Card:** Shows the example question, numbered steps (`Step 1`, `Step 2`, `Step 3`), and the final boxed answer.

Below the cards are **Previous Topic**, **Next Topic**, **Back to Study Plan**, and **Practise Questions** buttons.

---

## 6. How Practice Questions Will Be Checked

Inside `PracticeQuestions.tsx`, a small beginner-friendly helper function normalizes the student's typed answer before comparing it to `acceptedAnswers`:
1. Trim spaces and convert to lowercase.
2. Replace `²` with `^2`, `³` with `^3`, and `−` with `-`.
3. Remove spaces and `*` symbols (so `3x^2 + 4x - 5` and `3*x^2+4*x-5` both match `3x^2+4x-5`).

After clicking **Submit Answer**:
- Displays **Correct!** or **Incorrect.**
- Always shows the **Correct Answer** and **Explanation** so the student learns from mistakes.
- Updates a simple **Practice Score** counter (e.g., `Score: 1 / 2`) for the current topic session.

---

## 7. How `localStorage` Will Save Progress

`src/utils/storage.ts` uses one key: `mathspath_mvp_v1`, wrapped in simple `try/catch` blocks:

```ts
interface SavedState {
  selectedUnitId: string;
  completedTopicIds: string[];
}
```

- **Load on startup:** `App.tsx` calls `loadSavedState()` when initializing React state.
- **Save on change:** Whenever the student switches units or toggles a topic checkbox (or clicks **Mark Topic Completed**), `saveState()` writes the updated `selectedUnitId` and `completedTopicIds` array to `localStorage`.

---

## 8. How the Screens Will Connect

Instead of a complex routing library, `App.tsx` manages one simple state variable:
```ts
type ActiveView = 'plan' | 'learn' | 'practice';
```

- **Study Plan (`plan`) → Topic Learning (`learn`):** Clicking **Study Topic** sets `selectedTopicId` and switches to `learn`.
- **Topic Learning (`learn`) → Practice Questions (`practice`):** Clicking **Practise Questions** keeps `selectedTopicId` and switches to `practice`.
- **Practice Questions (`practice`) → Study Plan (`plan`):** Clicking **Back to Study Plan** (or **Mark Topic Completed**) returns to `plan` with the updated checklist.
- The top 3-step bar (`1. Study Plan` | `2. Topic Learning` | `3. Practice Questions`) also lets the student jump directly between views at any time.

---

## 9. How the App Will Be Tested

1. **Type & Build Verification:**
   - Run `npx tsc --noEmit` (must pass with 0 errors).
   - Run `npm run build` (must produce `dist/` cleanly).
2. **Manual Functional Walkthrough (Desktop & Mobile):**
   - Select a unit → confirm topics appear in order.
   - Open a topic → confirm explanation, formulas, and solved example appear; test **Next Topic** / **Previous Topic**.
   - Open Practice Questions → submit an incorrect answer and a correct answer → confirm feedback, explanation, and score work.
   - Mark a topic completed → refresh the browser → confirm completion status remains saved in `localStorage`.
   - Resize browser to mobile width (`375px`) → confirm no overlapping text or broken layout.

---

## 10. How the Application Will Be Deployed

1. Initialize Git in `MathsPath-MVP/` and push the project to GitHub.
2. Import the GitHub repository into **Vercel** (free Hobby plan).
3. Use Vercel's default **Vite** build settings (`npm run build`, output folder `dist`).
4. Deploy and test the live HTTPS URL on desktop and mobile.

---

*Waiting for your approval on this simplified plan before creating any application code.*
