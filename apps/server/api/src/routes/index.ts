import { Router } from 'express';
import { authRoutes } from '../modules/auth/auth.routes';
import { userRoutes } from '../modules/users/user.routes';
import { studentRoutes } from '../modules/students/student.routes';
import { teacherRoutes } from '../modules/teachers/teacher.routes';
import { parentRoutes } from '../modules/parents/parent.routes';
import { attendanceRoutes } from '../modules/attendance/attendance.routes';
import { examinationRoutes } from '../modules/examinations/examination.routes';
import { markRoutes } from '../modules/marks/mark.routes';
import { feeRoutes } from '../modules/fees/fee.routes';
import { reportRoutes } from '../modules/reports/report.routes';

export const routes: Router = Router();

routes.use('/auth', authRoutes);
routes.use('/users', userRoutes);
routes.use('/students', studentRoutes);
routes.use('/teachers', teacherRoutes);
routes.use('/parents', parentRoutes);
routes.use('/attendance', attendanceRoutes);
routes.use('/examinations', examinationRoutes);
routes.use('/marks', markRoutes);
routes.use('/fees', feeRoutes);
routes.use('/reports', reportRoutes);