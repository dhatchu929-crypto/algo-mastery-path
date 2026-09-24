# Algorithm Mastery Platform

# Lovable Build Prompt — Design and Analysis of Algorithms Learning Platform



Copy everything below into Lovable's chat as your first message.



---



Build a complete, fully functional educational learning platform (not a static demo) called an interactive course website for **"DESIGN AND ANALYSIS OF ALGORITHMS"**.



**Critical rule: never display any course code (e.g. "25CS203") anywhere in the UI, database labels, certificate, or footer. The course name everywhere is exactly "DESIGN AND ANALYSIS OF ALGORITHMS".**



Use Supabase (via Lovable's native integration) for authentication, database, and row-level security. This must be a real working app: real signup/login, real database writes, real scoring, real unlock logic enforced server-side (not just in the frontend).



## 1. Tech requirements

- React + Supabase (auth, Postgres database, RLS policies).

- Supabase Auth for student accounts; a separate `admin_users` table/role for admin access, protected by RLS so students can never reach admin routes or data.

- All unit-unlock logic and scoring must be enforced by database rules / edge functions — never trust the client to unlock units or set scores.



## 2. Landing page

- Title "DESIGN AND ANALYSIS OF ALGORITHMS", subtitle "Learn • Practice • Test • Master".

- Course description, course objectives, 5-unit overview, learning process explanation.

- "Sign In" and "Create New Account" buttons. Clean academic/tech visual style.



## 3. Registration

Fields: Full Name, Register Number, Email, Phone, College Name, Department, Year of Study, Password, Confirm Password.

Validate: required fields, valid email format, password match, unique register number, unique email, clear inline error messages. Store securely via Supabase Auth + a `profiles` table. On success show "Account created successfully. Please sign in." and redirect to login.



## 4. Login

Email or Register Number + Password. "Sign In" and "Create New Account" buttons. Persistent session via Supabase Auth. Redirect to dashboard on success.



## 5. Student dashboard

- "Welcome, [Full Name]" + student info card (Name, Register Number, College, Department, Year, Course).

- Overall course progress bar (dynamic, see Section 15).

- Five unit cards for:

  1. Introduction to Algorithm Analysis

  2. Divide-and-Conquer

  3. Greedy Method and Dynamic Programming

  4. Backtracking and Branch-and-Bound

  5. NP-Problems and Approximation Algorithms

  Each shows status: Locked / Available / In Progress / Test Available / Passed, plus best score and attempt count.

- Final assessment status and certificate status.

- Nav: Dashboard, Learn, Syllabus, Tests, Results, Certificate, Profile, Logout.



## 6. Syllabus page

Full syllabus, no course code anywhere:



**Unit 1 – Introduction to Algorithm Analysis**: Algorithm Analysis; Fundamentals of Algorithmic Problem Solving; Analysis Framework; Asymptotic Notations and its properties; Recurrence Relation; Substitution Method; Master's Method.



**Unit 2 – Divide-and-Conquer**: Finding Maximum and Minimum; Quick Sort; Merge Sort; Strassen's Matrix Multiplication; Closest Pair; Convex Hull.



**Unit 3 – Greedy Method and Dynamic Programming**: Knapsack Problem; Dijkstra's Algorithm; Dynamic Programming Techniques; Principle of Optimality; Floyd's Algorithm; Longest Common Subsequence; Optimal Binary Search Trees.



**Unit 4 – Backtracking and Branch-and-Bound**: N-Queens Problem; Sum of Subsets; Hamiltonian Cycle; Branch and Bound; Knapsack Problem; Traveling Salesman Problem.



**Unit 5 – NP-Problems and Approximation Algorithms**: P and NP Problems; NP-Complete Problems; Cook's Theorem; Theory of Reducibility; Approximation Algorithms; Knapsack Problem; Traveling Salesman Problem.



## 7. Unit learning pages

Each unit has a page with left/top topic navigation. For every topic include: introduction, simple definition, detailed explanation, key concepts, algorithm steps, pseudocode where applicable, worked example with step-by-step dry run, time complexity, space complexity, important points, common mistakes, and practice questions. Use simple, student-friendly language. Each topic ends with a "Mark Topic as Completed" button that writes to a `topic_progress` table.



## 8. Unit progression system

Sequence: Unit 1 → Unit 2 → Unit 3 → Unit 4 → Unit 5 → Final Assessment → Certificate.

Initial state: Unit 1 = Unlocked; Units 2–5, Final Assessment, Certificate = Locked. A unit only unlocks after the previous unit's test is passed (≥15/25). Enforce this in the database, not just the UI, so changing the URL cannot bypass it.



## 9. Unit test system

"Start Unit Test" button after unit content. Each test: 25 MCQs, one at a time, 4 options each. Controls: Previous / Next / Submit Test. Show "Question X of 25" and a question navigator (1 2 3 … 25) allowing jumping between questions. Confirm before submit: "Are you sure you want to submit the test?"



## 10. Question bank

At least 50 questions per unit in a `questions` table, tagged by unit and difficulty (Easy/Medium/Difficult), covering conceptual, algorithmic, complexity, and application-style questions from that unit's syllabus topics. On each test start, randomly select 25 questions (and randomize option order) so each attempt can differ.



## 11. Unit test scoring

Auto-score out of 25. Pass = 15–25, Fail = 0–14. Show result immediately with pass/fail message:

- Pass: "Congratulations! Unit X is now unlocked."

- Fail: "You need at least 15 marks to unlock the next unit. Review the unit content and try again." Next unit stays locked. Unlimited retakes allowed.



## 12. Test review

After each attempt, show a review: each question, the student's selected answer, the correct answer, and an explanation. Store every attempt (not just best score) in `test_attempts` / `test_answers`.



## 13. Unit unlock logic (backend-enforced)

If Unit N score ≥ 15 → unlock Unit N+1 (Unit 5 pass unlocks Final Assessment). Enforce via Supabase RLS/functions so students cannot unlock units by editing the frontend or navigating directly to a locked route.



## 14. Final assessment

Unlocks after all 5 units are passed. 50 MCQs: 10 randomly drawn from each unit's question bank. Same one-at-a-time UI with Previous/Next/Submit and "Question X of 50". Passing score defaults to 30/50 and must be configurable from the admin panel.



## 15. Final assessment result

- Pass (≥ configured threshold): "Congratulations! You have successfully completed the Design and Analysis of Algorithms course." → unlock certificate.

- Fail: "NOT PASSED", allow review and retake. Store every final attempt in `final_attempts` / `final_answers`.



## 16. Certificate generation

On passing the final assessment, auto-generate a "CERTIFICATE OF COMPLETION" containing: "This is to certify that [Student Full Name] has successfully completed the course DESIGN AND ANALYSIS OF ALGORITHMS", plus Register Number, College, Department, Completion Date, Final Assessment Score, and a unique Certificate ID. No course code anywhere. Provide View / Download / Print buttons. Generate dynamically from the student's real database record.



## 17. Certificate verification

Unique Certificate ID format: `DAA-CERT-XXXXXX`. Public verification page: enter a Certificate ID, look it up in the `certificates` table, and display Student Name, Register Number, Course, College, Department, Completion Date, and Status.



## 18. Results page

Table: Unit | Best Score | Attempts | Status, for all 5 units, plus a Final Assessment row. Let the student view past attempts.



## 19. Profile page

Show Full Name, Register Number, Email, Phone, College, Department, Year. Allow editing of permitted contact-type fields only — never progress, scores, or unlock state.



## 20. Admin dashboard

Separate protected route (role-based via Supabase). Admin can: view/search all students, view progress/attempts/scores/certificates, add/edit/delete questions, manage question banks/units/topics, set passing marks (unit and final), and view stats: total students, active students, per-unit pass %, final assessment pass %, certificates issued. Students must never be able to reach this dashboard or its data (enforce with RLS, not just route guards).



## 21. Database tables

`profiles`, `units`, `topics`, `topic_progress`, `questions`, `test_attempts`, `test_answers`, `final_attempts`, `final_answers`, `certificates`, `admin_users` (Supabase `auth.users` handles core auth). Track: user id, unit id, topic id, question id, selected answer, correct answer, score, pass/fail, attempt date, certificate id, completion date.



## 22. Security

Supabase Auth for password handling and sessions. RLS policies so a student can only read/write their own rows, can't view other students' results, can't edit scores, can't unlock units or create certificates manually. Admin routes/data gated by role.



## 23–24. Responsive, modern UI

Fully responsive (desktop/tablet/mobile), large tap targets. Clean light academic theme, cards with rounded corners, progress bars, clear icons, smooth transitions, consistent styling. Visually distinguish Locked / Available / In Progress / Passed states.



## 25. Learning flow per unit

Study topics → mark topics completed → review key points → start 25-question test → get result → pass (≥15) unlocks next unit, or fail → review and retake. After Unit 5: take the 50-question final assessment → pass (≥ configured threshold) generates the certificate.



## 26–28. Content

Populate real learning content (definitions, pseudocode, examples, complexity analysis) for every topic listed in Section 6, a Course Outcomes section (analyze algorithm principles; apply divide-and-conquer/greedy/DP techniques; derive time/space complexity; design algorithmic solutions; evaluate approaches to NP-hard problems), and a Resources section listing the primary textbook: Anany Levitin, *Introduction to the Design and Analysis of Algorithms*, 3rd Edition, Pearson, 2017 (plus any other reference material you have).



## 29. Search & filter

Student-side search for topics/questions/units. Admin-side filters by student, unit, test status, score, and date.



## 30. Notifications

In-app notifications for: unit completed, unit unlocked, low score / retry needed, final assessment unlocked, certificate ready.



## 31. Progress tracking

Each passed unit contributes 20% to overall course progress (5 units = 100%). Show final assessment and certificate status separately from the 100% learning progress.



## 32. Empty/error states

Friendly messages for: no test attempts yet, no certificate yet, locked unit ("This unit is currently locked. Pass the previous unit test with at least 15/25 marks to unlock it."), invalid login, invalid registration, database error, unauthorized access, invalid certificate ID.



## 33. Must be fully functional

Real (not mocked) registration, login, logout, database storage, dashboard, unit unlocking, topic completion, randomized MCQ tests, auto-scoring, attempt history, retakes, final assessment, certificate generation, certificate verification, and admin dashboard — all backed by Supabase.



---



**Build this as a real, working, database-backed multi-page app — not a UI mockup.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a6abffe4-6a1e-4a01-87ad-0cc97ca96868).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
