import { Router } from 'express';
import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from '../controllers/service.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/requireRole.js';

const router: Router = Router();

// Public catalogue endpoints.
router.get('/', getServices);
router.get('/:id', getServiceById);

// Authenticated users can create services.
router.post('/', authMiddleware, createService);

// Authenticated users can update their own services; admins can update any service.
router.patch('/:id', authMiddleware, updateService);

// Only administrators can delete services.
router.delete('/:id', authMiddleware, requireRole('admin'), deleteService);

export default router;
