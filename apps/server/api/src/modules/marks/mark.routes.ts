import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';
import { validateBulkMarks, validateMarkCreate, validateMarkUpdate } from './mark.validation';
import { createMarkEntry, getAllMarks, updateMarkEntry, deleteMarkEntry, bulkCreateMarks } from './mark.controller';

export const markRoutes: Router = Router();

markRoutes.use(authMiddleware);
markRoutes.use(roleMiddleware(['admin', 'teacher']));

markRoutes.post('/', validateMarkCreate, createMarkEntry);
markRoutes.get('/', getAllMarks);
markRoutes.patch('/:id', validateMarkUpdate, updateMarkEntry);
markRoutes.delete('/:id', deleteMarkEntry);

markRoutes.post('/bulk', validateBulkMarks, bulkCreateMarks);

export default markRoutes;


