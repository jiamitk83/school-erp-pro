import { Router } from 'express';
import {
  createParent,
  getAllParents,
  getParentById,
  updateParent,
  deleteParent
} from './parent.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';

export const parentRoutes: Router = Router();

parentRoutes.use(authMiddleware);
parentRoutes.use(roleMiddleware(['admin', 'super_admin']));

parentRoutes.post('/', createParent);
parentRoutes.get('/', getAllParents);
parentRoutes.get('/:id', getParentById);
parentRoutes.patch('/:id', updateParent);
parentRoutes.delete('/:id', deleteParent);