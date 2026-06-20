import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';
import {
  createExamination,
  getAllExaminations,
  getExaminationById,
  updateExamination,
  deleteExamination
} from './examination.controller';
import { validateExaminationCreate, validateExaminationUpdate } from './examination.validation';

export const examinationRoutes: Router = Router();

examinationRoutes.use(authMiddleware);
examinationRoutes.use(roleMiddleware(['admin', 'teacher']));

examinationRoutes.post('/', validateExaminationCreate, createExamination);
examinationRoutes.get('/', getAllExaminations);
examinationRoutes.get('/:id', getExaminationById);
examinationRoutes.patch('/:id', validateExaminationUpdate, updateExamination);
examinationRoutes.delete('/:id', deleteExamination);

