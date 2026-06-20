import { Routes as ReactRoutes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AdminDashboardPage } from '@/features/dashboard/pages/AdminDashboardPage';

// Students
import { StudentListPage } from '@/features/students/pages/StudentListPage';
import { StudentDetailPage } from '@/features/students/pages/StudentDetailPage';
import { AddStudentPage } from '@/features/students/pages/AddStudentPage';
import { EditStudentPage } from '@/features/students/pages/EditStudentPage';

// Teachers
import { TeacherListPage } from '@/features/teachers/pages/TeacherListPage';
import { TeacherDetailPage } from '@/features/teachers/pages/TeacherDetailPage';
import { AddTeacherPage } from '@/features/teachers/pages/AddTeacherPage';
import { EditTeacherPage } from '@/features/teachers/pages/EditTeacherPage';

// Parents
import { ParentListPage } from '@/features/parents/pages/ParentListPage';
import { ParentDetailPage } from '@/features/parents/pages/ParentDetailPage';

// Attendance
import { AttendanceListPage } from '@/features/attendance/pages/AttendanceListPage';
import { MarkAttendancePage } from '@/features/attendance/pages/MarkAttendancePage';
import { AttendanceReportsPage } from '@/features/attendance/pages/AttendanceReportsPage';

// Examinations
import { ExaminationListPage } from '@/features/examinations/pages/ExaminationListPage';
import { CreateExaminationPage } from '@/features/examinations/pages/CreateExaminationPage';

// Marks
import { MarkListPage } from '@/features/marks/pages/MarkListPage';
import { EnterMarksPage } from '@/features/marks/pages/EnterMarksPage';

// Fees
import { FeeListPage } from '@/features/fees/pages/FeeListPage';
import { FeeCollectionsPage } from '@/features/fees/pages/FeeCollectionsPage';
import { FeeStructurePage } from '@/features/fees/pages/FeeStructurePage';

// Reports
import { ReportListPage } from '@/features/reports/pages/ReportListPage';

// Settings
import { SettingsPage } from '@/features/settings/pages/SettingsPage';

// HR
import { HREmployeesPage } from '@/features/hr/pages/HREmployeesPage';
import { HRAttendancePage } from '@/features/hr/pages/HRAttendancePage';

// Finance
import { FinanceDashboardPage } from '@/features/finance/pages/FinanceDashboardPage';

export function Routes() {
  return (
    <ReactRoutes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected routes with layout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Students */}
        <Route
          path="/students"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <StudentListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/students/new"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <AddStudentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/students/:id"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <StudentDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/students/:id/edit"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <EditStudentPage />
            </ProtectedRoute>
          }
        />

        {/* Teachers */}
        <Route
          path="/teachers"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <TeacherListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teachers/new"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <AddTeacherPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teachers/:id"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <TeacherDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teachers/:id/edit"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <EditTeacherPage />
            </ProtectedRoute>
          }
        />

        {/* Parents */}
        <Route
          path="/parents"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <ParentListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/parents/:id"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <ParentDetailPage />
            </ProtectedRoute>
          }
        />

        {/* Attendance */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <AttendanceListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/attendance/new"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <MarkAttendancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/attendance/reports"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <AttendanceReportsPage />
            </ProtectedRoute>
          }
        />

        {/* Examinations */}
        <Route
          path="/examinations"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <ExaminationListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/examinations/new"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <CreateExaminationPage />
            </ProtectedRoute>
          }
        />

        {/* Marks */}
        <Route
          path="/marks"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <MarkListPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/marks/enter"
          element={
            <ProtectedRoute allowedRoles={['admin', 'teacher', 'super_admin']}>
              <EnterMarksPage />
            </ProtectedRoute>
          }
        />

        {/* Fees */}
        <Route
          path="/fees/structure"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <FeeStructurePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/fees/collections"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <FeeCollectionsPage />
            </ProtectedRoute>
          }
        />

        {/* Reports */}
        <Route
          path="/reports/*"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <ReportListPage />
            </ProtectedRoute>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        {/* HR */}
        <Route
          path="/hr/employees"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <HREmployeesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/attendance"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <HRAttendancePage />
            </ProtectedRoute>
          }
        />

        {/* Finance */}
        <Route
          path="/finance"
          element={
            <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
              <FinanceDashboardPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/unauthorized" element={<UnauthorizedPage />} />
    </ReactRoutes>
  );
}

function UnauthorizedPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h1>
        <p className="text-gray-600 dark:text-gray-400">You don't have permission to access this page.</p>
      </div>
    </div>
  );
}