import { Router } from 'express';
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} from './student.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';

export const studentRoutes: Router = Router();

studentRoutes.use(authMiddleware);
studentRoutes.use(roleMiddleware(['admin', 'teacher']));

studentRoutes.post('/', createStudent);
studentRoutes.get('/', getAllStudents);
studentRoutes.get('/:id', getStudentById);
studentRoutes.patch('/:id', updateStudent);
studentRoutes.delete('/:id', deleteStudent);