import { Router } from 'express';
import {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher
} from './teacher.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';

export const teacherRoutes: Router = Router();

teacherRoutes.use(authMiddleware);
teacherRoutes.use(roleMiddleware(['admin']));

teacherRoutes.post('/', createTeacher);
teacherRoutes.get('/', getAllTeachers);
teacherRoutes.get('/:id', getTeacherById);
teacherRoutes.patch('/:id', updateTeacher);
teacherRoutes.delete('/:id', deleteTeacher);