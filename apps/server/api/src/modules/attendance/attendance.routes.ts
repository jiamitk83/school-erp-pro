import { Router } from 'express';
import {
  markAttendance,
  getAllAttendance,
  getAttendanceById,
  updateAttendance
} from './attendance.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';

export const attendanceRoutes: Router = Router();

attendanceRoutes.use(authMiddleware);
attendanceRoutes.use(roleMiddleware(['admin', 'teacher']));

attendanceRoutes.post('/', markAttendance);
attendanceRoutes.get('/', getAllAttendance);
attendanceRoutes.get('/:id', getAttendanceById);
attendanceRoutes.patch('/:id', updateAttendance);