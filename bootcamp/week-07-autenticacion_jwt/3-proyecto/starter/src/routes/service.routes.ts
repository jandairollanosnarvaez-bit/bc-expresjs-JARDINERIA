import { Router } from 'express';
import * as serviceController from '../controllers/service.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router: Router = Router();

router.use(authMiddleware);

router.get('/', serviceController.getAll);
router.get('/:id', serviceController.getById);
router.post('/', serviceController.create);
router.patch('/:id', serviceController.update);
router.delete('/:id', serviceController.remove);

export default router;
