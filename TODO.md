# TODO.md — School ERP Frontend/Backend Completion Tracker

## Phase A — Repo Analysis (completed)
- [x] Scanned backend route mountpoints (`/auth`, `/users`, `/students`, `/teachers`, `/parents`, `/attendance`, `/examinations`, `/marks`, `/fees`, `/reports`).
- [x] Confirmed students/teachers/attendance/examinations/marks have route handlers.
- [x] Identified missing/empty backend route implementations for `fees`, `reports`, and `parents` (route files empty in current snapshot).
- [x] Checked frontend routing (`apps/client/frontend/src/app/router.tsx`) — only a subset of required module routes exist.

## Phase B — Foundations
- [ ] Create professional app layout shell (Sidebar + Navbar + content area + breadcrumbs)
- [ ] Implement reusable UI library components:
  - [ ] DataTable (with loading/empty/error)
  - [ ] FormModal
  - [ ] ConfirmDialog
  - [ ] SearchBar
  - [ ] Pagination
  - [ ] StatCard
  - [ ] Loader/Skeleton
  - [ ] Toast notifications
- [ ] Ensure dark/light theme support and mobile responsiveness

## Phase C — Routing (must match navigation)
- [ ] Add missing ProtectedRoutes/pages for:
  - [ ] Parents
  - [ ] Attendance reports (daily/monthly/class-wise)
  - [ ] Examinations schedule + result management
  - [ ] Marks management (bulk entry, publish, marksheet view, subject-wise reports)
  - [ ] Fees management
  - [ ] Reports module
  - [ ] Settings module (UI with mock fallback if backend missing)

## Phase D — Modules (screens, connect to APIs where available)
### 1) Dashboard
- [ ] Statistics cards + chart widgets
- [ ] Recent activities
- [ ] Quick actions
- [ ] Upcoming exams
- [ ] Fee summary
- [ ] Attendance summary

### 2) Students
- [ ] Student List (search/filter/pagination, actions)
- [ ] Add Student
- [ ] Edit Student
- [ ] Delete Student (confirm)
- [ ] Student Profile (sections: personal/parent/academic/attendance/fee/exams)
- [ ] Import/Export (Excel/PDF export UI; real export when APIs exist)

### 3) Teachers
- [ ] Teacher List (search/filter)
- [ ] Add/Edit/Delete teacher
- [ ] Teacher Profile

### 4) Parents
- [ ] Parent List + Add + Profile + Linked Students (mock fallback if APIs missing)

### 5) Attendance
- [ ] Mark Attendance
- [ ] Daily Attendance (table/calendar UI)
- [ ] Monthly Attendance
- [ ] Attendance Reports
- [ ] Class-wise Attendance
- [ ] Export PDF/Excel (real if backend exists, else client-side)

### 6) Examinations
- [ ] Exam List
- [ ] Create Exam
- [ ] Exam Schedule
- [ ] Result Management UI

### 7) Marks
- [ ] Enter Marks + Bulk Marks
- [ ] Edit Marks
- [ ] Publish Results
- [ ] Marksheet View
- [ ] Subject-wise Reports

### 8) Fees
- [ ] Fee Structure
- [ ] Collect Fee
- [ ] Payment History
- [ ] Pending Fees
- [ ] Fee Reports

### 9) Reports
- [ ] Student Reports
- [ ] Attendance Reports
- [ ] Exam Reports
- [ ] Fee Reports
- [ ] Export PDF and Excel

### 10) Authentication
- [ ] Login (remember me)
- [ ] Register
- [ ] Forgot Password
- [ ] Profile
- [ ] Change Password

### 11) Settings
- [ ] School Information
- [ ] Academic Session
- [ ] User Management
- [ ] Roles & Permissions

## Phase E — QA / Build
- [ ] Run frontend type-check
- [ ] Run frontend build
- [ ] Fix all TypeScript errors + imports
- [ ] Verify navigation and API wiring

## Known Backend Gaps (for UI mock fallback)
- [ ] `/fees` endpoints: currently empty route file
- [ ] `/reports` endpoints: currently empty route file
- [ ] `/parents` endpoints: route file appears empty in current snapshot
- [ ] Attendance reports (daily/monthly/class-wise) APIs: not clearly defined in current attendance routes
- [ ] Exam schedule/results beyond basic CRUD: not clearly defined
- [ ] Fees summary/attendance summary APIs for Dashboard: not defined

