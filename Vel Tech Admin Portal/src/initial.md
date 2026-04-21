# Requirements

## Summary
This is an enhanced Vel Tech Cloud Admin Portal — a teacher-facing classroom management web app built on top of the existing project review system. It preserves all original functionality (GitHub links, PPT links, marks system with cloud sync, leaderboard/VTU sort, Excel export) and adds three new modules: a QR-simulated Attendance System, Active Learning Methods (TPS & Jigsaw), and a lightweight real-time Dashboard. All new modules use in-memory arrays (no backend), match the existing dark/light card theme, and integrate with the existing marks system for teacher-assigned participation marks.

## Use cases

- App Shell & Enhanced Student Table
  1) [x] Render full existing project review portal with all 53 student cards, marks inputs, GitHub/PPT links intact
  2) [x] Add sticky tab navigation bar: "📋 Projects", "📡 Attendance", "🧠 Active Learning", "📊 Dashboard"
  3) [x] Extend each student record in memory with fields: status (Pending/Approved/Suspended), tpsParticipated (boolean), jigsawGroup (string)
  4) [x] Display updated student table below the project grid showing Status, TPS Participated, Jigsaw Group columns

- QR Attendance System
  1) [x] Teacher opens "📡 Attendance" tab
  2) [x] Entry QR section shows a styled QR placeholder block (text-based ASCII art or bordered box labeled "ENTRY QR")
  3) [x] "Student Scan" button adds a simulated student from the roster to the Pending List and increments "Students Joined" counter
  4) [x] Pending List shows student name, VTU number, and current status badge (yellow = Pending)
  5) [x] "Stop Entry" button disables further scans and displays "Entry Closed" banner
  6) [x] Exit QR section shows "Approve Selected Student" button — clicking it changes selected student's status from Pending → Approved (green badge)
  7) [x] Discipline Control: each student row has 🔴 Suspend button (status → Suspended) and 🟢 Revoke button (status → Pending)

- Active Learning Methods (TPS & Jigsaw)
  1) [x] Teacher opens "🧠 Active Learning" tab; two sub-tabs shown: "Think–Pair–Share" and "Jigsaw Method"
  2) [x] TPS sub-tab: Student flow panel shows "Start TPS Activity" button; clicking reveals 3 sequential steps: Step 1 idea input, Step 2 partner name input, Step 3 final answer textarea + Submit button
  3) [x] On TPS submit: store { student_id, idea_text, partner_name, final_answer } in tpsSubmissions array and mark student tpsParticipated = true
  4) [x] Teacher TPS panel shows all submissions in a table with student name, idea, partner, final answer; teacher references this to manually update marks in existing marks system
  5) [x] Jigsaw sub-tab: Student selects group (Frontend / Backend-SpringBoot / Database / API Integration), fills "What did you learn?" and "What did you teach others?" inputs, clicks Submit
  6) [x] On Jigsaw submit: store { student_id, group, contribution_text, teaching_summary } in jigsawSubmissions array and set student jigsawGroup
  7) [x] Jigsaw Teacher Panel: group-filtered view showing a table of contributions and teaching summaries

- Dashboard
  1) [x] Teacher opens "📊 Dashboard" tab
  2) [x] Show 6 stat cards: Students Joined, Pending, Approved, Suspended, TPS Submissions, Jigsaw Participation
  3) [x] Color-coded cards: blue, yellow, green, red, purple, indigo
  4) [x] Progress bars + group breakdown + last-updated timestamp; all reactive

## Plan

### App Shell & Enhanced Student Table
1. [] Create the main app layout with a sticky top navigation bar with 4 tabs: "📋 Projects", "📡 Attendance", "🧠 Active Learning", "📊 Dashboard" using dark theme matching existing portal
2. [] Initialize a `students` array from all 53 student records (name, VTU, project title, GitHub link, score from original data), each with `status: 'None'`, `tpsParticipated: false`, `jigsawGroup: ''` extra fields
3. [] Render the existing project grid (53 cards) with GitHub links, PPT links, score display, serial badges intact in the "📋 Projects" tab; preserve leaderboard/VTU sort/print/export buttons in the toolbar
4. [] Below the project grid, render a compact student status table with columns: #, Name, VTU, Score, Status (colored badge), TPS (Yes/No), Jigsaw Group
5. [] Implement lock/unlock editing for marks inputs (password: Admin@2425) mirroring original authenticate() behavior

### QR Attendance System
1. [] Create "📡 Attendance" tab panel with two sections: Entry QR and Exit QR
2. [] Entry QR section: render a bordered box as QR placeholder (ASCII-art style, labeled "ENTRY QR — Session Active"), show "Students Joined" counter badge in blue
3. [] "Student Scan" button: pick the next unscanned student from `students` array, push to `attendanceList` with status = 'Pending', increment joined counter; disable button when all scanned or entry is closed
4. [] "Stop Entry" button: set `entryClosed = true`, disable scan button, show red "🔴 Entry Closed" banner replacing the Entry QR block
5. [] Pending List table: show each scanned student row with name, VTU, status badge (yellow Pending / green Approved / red Suspended)
6. [] Exit QR section: render checkbox per student row for selection; "Approve Selected Students" button changes selected Pending → Approved (green badge)
7. [] Discipline Control: each row has 🔴 Suspend button (sets status = 'Suspended') and 🟢 Revoke button (sets status = 'Pending'); update the shared `students` array status to reflect across tabs

### Active Learning Methods (TPS & Jigsaw)
1. [] Create "🧠 Active Learning" tab panel with two sub-tabs: "Think–Pair–Share" and "Jigsaw Method"
2. [] TPS sub-tab Student Flow: render "Start TPS Activity" button; on click show a stepper card: Step 1 (idea textarea), "Next" → Step 2 (partner name input), "Next" → Step 3 (final answer textarea + Submit)
3. [] On TPS submit: validate all fields filled, push `{ student_id, idea_text, partner_name, final_answer, timestamp }` to `tpsSubmissions` array, mark matching student `tpsParticipated = true`, reset stepper, show success toast
4. [] TPS Teacher Panel (below student flow): table listing all TPS submissions with columns: Student Name, VTU, Idea, Partner, Final Answer; include a note "Use existing marks system to assign participation marks"
5. [] Jigsaw sub-tab Student Flow: group selector (4 buttons: Frontend, Backend-SpringBoot, Database, API Integration), "What did you learn?" textarea, "What did you teach others?" textarea, Submit button
6. [] On Jigsaw submit: validate fields, push `{ student_id, group, contribution_text, teaching_summary, timestamp }` to `jigsawSubmissions` array, set student `jigsawGroup = selectedGroup`, show success toast
7. [] Jigsaw Teacher Panel: group-filtered view (tab/buttons per group) showing a table of student contributions and teaching summaries; note to assign marks manually via existing system

### Dashboard
1. [] Create "📊 Dashboard" tab panel with a 2×3 grid of stat cards
2. [] Stat cards: Students Joined (blue), Pending (yellow), Approved (green), Suspended (red), TPS Submissions (purple), Jigsaw Participants (indigo) — each with icon, large number, and label
3. [] All stat values computed reactively from `attendanceList` and `tpsSubmissions`/`jigsawSubmissions` arrays; re-render dashboard counts whenever user switches to Dashboard tab or state changes
4. [] Add a "Last Updated" timestamp line below the dashboard grid refreshing on each state change
