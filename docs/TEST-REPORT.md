# Test Report: MathsPath MVP

**Project:** MathsPath – Engineering Mathematics-I Study Assistant  
**Student Name:** Rahul Singh  
**Roll Number:** 2602003  
**Tested URL:** `http://localhost:5173/`  
**Test Date:** 2026-12-08  

---

## 1. Summary

- **TypeScript & Production Build (`npx tsc --noEmit && npm run build`):** Pass (0 errors).
- **10-Step End-to-End Student Journey:** Pass (all 10 steps completed cleanly).
- **Responsive Viewports (Desktop `1280×800`, Tablet `768×1024`, Mobile `375×812`):** Pass (zero horizontal overflow, zero clipped or overlapping elements).
- **Console / Network Errors:** 0 console errors, 0 page errors, 0 failed network requests.
- **Fixes Applied During E2E Run:** None required (no broken navigation, incorrect buttons, layout problems, or progress-saving errors found).

---

## 2. End-to-End Student Journey (10-Step Test Matrix)

| # | Test Case | Expected Result | Actual Result | Pass / Fail | Fix Applied |
|---|---|---|---|---|---|
| 1 | Open MathsPath at `http://localhost:5173/` | Homepage loads with header (`MATHSPATH`, `Rahul Singh`, `Roll No. 2602003`), 3-step `Student Flow` sidebar, and `Step 1 / 3 • Study Plan`. | Loaded cleanly (HTTP 200) with grayscale wireframe layout and `Study Plan` active. | **Pass** | None required |
| 2 | Select an Engineering Mathematics-I unit (`Unit 2: Matrices & Linear Systems`) | Dropdown switches to Unit 2, updates unit subtitle/sample-data notice, and displays ordered topics (`1. Determinant of a 2×2 Matrix`, `2. Rank of a Matrix (Echelon Form)`). | Unit 2 selected; both ordered topics and `1 / 2` (`50%`) unit progress displayed accurately. | **Pass** | None required |
| 3 | Choose a topic (`Study Topic →` on `Rank of a Matrix (Echelon Form)`) | Opens `Step 2 / 3 • Topic Learning` for `Rank of a Matrix (Echelon Form)` (`2 of 2`). | Switched to Topic Learning view showing `Rank of a Matrix (Echelon Form)` (`2 of 2`). | **Pass** | None required |
| 4 | Read the topic explanation | Plain-language explanation and `Hindi + English Tip:` box render clearly inside the Concept Explanation card. | Both the English explanation and `Hindi + English Tip:` box displayed clearly. | **Pass** | None required |
| 5 | Study formulas and solved numerical example | Important Formulas monospace boxes and 3-step Worked Example with `Final Answer: Rank(A) = 1` render clearly. | Formulas (`Rank(A) = ...`, `Rank(A) ≤ min(m, n)`) and 3-step worked example (`Final Answer: Rank(A) = 1`) rendered cleanly; `Next Topic →` disabled on last topic. | **Pass** | None required |
| 6 | Click `Go to Practice →` | Opens `Step 3 / 3 • Practice Questions` for `Rank of a Matrix (Echelon Form)` starting at Question `1 / 2` with `Score: 0 / 2`. | Opened Practice Questions for `Rank of a Matrix (Echelon Form)`, showing `QUESTION 1 / 2` and `Score: 0 / 2`. | **Pass** | None required |
| 7 | Answer practice question (`"1"` for `[[1, 3], [3, 9]]`) | Input accepts `"1"` cleanly alongside the accepted-format notice. | Input accepted `"1"` with no layout or validation issues. | **Pass** | None required |
| 8 | Submit answer, view explanation, and complete Question 2 | Clicking `Submit Answer` shows `Correct!`, `Correct Answer: 1`, explanation, and updates score; completing Question 2 (`"2"`) updates score to `2 / 2` and shows `Final Score: 2 / 2 (100%)`. | Question 1 showed `Correct!`, `Correct Answer: 1`, explanation, and `Score: 1 / 2`; Question 2 (`"2"`) showed `Correct!`, `Score: 2 / 2`, and `Final Score: 2 / 2 (100%)`. | **Pass** | None required |
| 9 | Return to the study plan (`Mark Topic Completed`) | Marks `Rank of a Matrix (Echelon Form)` complete and returns to `Step 1 / 3 • Study Plan`. | Returned to `Step 1 / 3 • Study Plan` with `Rank of a Matrix (Echelon Form)` checked as `Completed`. | **Pass** | None required |
| 10 | Check saved progress (and reload browser) | Study Plan shows `2 / 2` (`100%`) and `Saved score: 2 / 2`; refreshing the browser keeps selected unit, completed checkbox, and saved score in `localStorage`. | Study Plan showed `2 / 2` (`100%`) and `Saved score: 2 / 2`; after browser reload, `Unit 2: Matrices & Linear Systems`, checked checkbox, and `Saved score: 2 / 2` remained saved. | **Pass** | None required |

---

## 3. Navigation, Validation & Responsive Viewport Checks

| Test Case | Expected Result | Actual Result | Pass / Fail | Fix Applied |
|---|---|---|---|---|
| Sidebar 3-step navigation (`1 Study Plan`, `2 Topic Learning`, `3 Practice Questions`) | Clicking any step in `Student Flow` switches to the corresponding view from any other view. | All 6 transitions across the 3 views switched to the expected step cleanly. | **Pass** | None required |
| Build & type check (`npx tsc --noEmit && npm run build`) | TypeScript and Vite production bundle complete with 0 errors. | Exited 0; generated `dist/` cleanly (`tsc -b && vite build`). | **Pass** | None required |
| Desktop width (`1280×800`) across all 3 views | `html`/`body` width = `1280px`, zero horizontal overflow, aligned sidebar (`230px`) and main content (`816px`). | Verified `1280px` width, `overflows = []`, crisp card alignment and buttons across all 3 views. | **Pass** | None required |
| Tablet width (`768×1024`) across all 3 views | `html`/`body` width = `768px`, 3-column `Student Flow` bar stacks above main content, zero horizontal overflow or clipping. | Verified `768px` width, `aside` and `main` at `736px`, `overflows = []`, zero clipping/overlap across all 3 views. | **Pass** | None required |
| Mobile width (`375×812`) across all 3 views | `html`/`body` width = `375px`, header, 3-step bar, topic rows, formulas, and action buttons stack cleanly with zero horizontal overflow. | Verified `375px` width, `aside` and `main` at `343px`, `overflows = []`, all cards, inputs, and buttons wrapped cleanly inside `375px`. | **Pass** | None required |
| Console & network health | Zero console errors, page errors, or failed requests. | 0 console errors and 0 failed requests across 36 network requests. | **Pass** | None required |
