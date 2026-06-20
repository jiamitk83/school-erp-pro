import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Routes as ReactRoutes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage';
import { StudentListPage } from '@/features/students/pages/StudentListPage';
import { StudentDetailPage } from '@/features/students/pages/StudentDetailPage';
import { AddStudentPage } from '@/features/students/pages/AddStudentPage';
import { EditStudentPage } from '@/features/students/pages/EditStudentPage';
import { TeacherListPage } from '@/features/teachers/pages/TeacherListPage';
import { TeacherDetailPage } from '@/features/teachers/pages/TeacherDetailPage';
import { AddTeacherPage } from '@/features/teachers/pages/AddTeacherPage';
import { EditTeacherPage } from '@/features/teachers/pages/EditTeacherPage';
import { AttendanceListPage } from '@/features/attendance/pages/AttendanceListPage';
import { MarkAttendancePage } from '@/features/attendance/pages/MarkAttendancePage';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AdminDashboardPage } from '@/features/dashboard/pages/AdminDashboardPage';
export function Routes() {
    return (_jsxs(ReactRoutes, { children: [_jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/forgot-password", element: _jsx(ForgotPasswordPage, {}) }), _jsx(Route, { path: "/reset-password", element: _jsx(ResetPasswordPage, {}) }), _jsx(Route, { path: "/dashboard", element: _jsx(ProtectedRoute, { allowedRoles: ['admin', 'teacher'], children: _jsx(AdminDashboardPage, {}) }) }), _jsx(Route, { path: "/students", element: _jsx(ProtectedRoute, { allowedRoles: ['admin', 'teacher'], children: _jsx(StudentListPage, {}) }) }), _jsx(Route, { path: "/students/new", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(AddStudentPage, {}) }) }), _jsx(Route, { path: "/students/:id", element: _jsx(ProtectedRoute, { allowedRoles: ['admin', 'teacher'], children: _jsx(StudentDetailPage, {}) }) }), _jsx(Route, { path: "/students/:id/edit", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(EditStudentPage, {}) }) }), _jsx(Route, { path: "/teachers", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(TeacherListPage, {}) }) }), _jsx(Route, { path: "/teachers/new", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(AddTeacherPage, {}) }) }), _jsx(Route, { path: "/teachers/:id", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(TeacherDetailPage, {}) }) }), _jsx(Route, { path: "/teachers/:id/edit", element: _jsx(ProtectedRoute, { allowedRoles: ['admin'], children: _jsx(EditTeacherPage, {}) }) }), _jsx(Route, { path: "/attendance", element: _jsx(ProtectedRoute, { allowedRoles: ['admin', 'teacher'], children: _jsx(AttendanceListPage, {}) }) }), _jsx(Route, { path: "/attendance/new", element: _jsx(ProtectedRoute, { allowedRoles: ['admin', 'teacher'], children: _jsx(MarkAttendancePage, {}) }) }), _jsx(Route, { path: "/", element: _jsx(Navigate, { to: "/dashboard", replace: true }) }), _jsx(Route, { path: "/unauthorized", element: _jsx("div", { children: "Unauthorized" }) })] }));
}
