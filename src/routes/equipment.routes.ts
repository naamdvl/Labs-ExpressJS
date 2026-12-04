import { Router } from 'express';
import { EquipmentController } from '../controllers/equipment.controller';
import {
  validateEquipmentIdParameter,
  validateEquipmentMove,
  validateEquipmentPayload,
  validateEquipmentQuery,
  validateEquipmentStatus,
  validateEquipmentUpdate
} from '../middlewares/validateEquipment.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);
router.post('/', authorize('ADMIN'), validateEquipmentPayload, EquipmentController.createEquipment);
router.get('/', authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'), validateEquipmentQuery, EquipmentController.getAllEquipment);
router.get('/:id', authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'), validateEquipmentIdParameter, EquipmentController.getEquipmentById);
router.patch('/:id', authorize('ADMIN'), validateEquipmentIdParameter, validateEquipmentUpdate, EquipmentController.updateEquipment);
router.patch('/:id/move', authorize('ADMIN', 'GUARDA'), validateEquipmentIdParameter, validateEquipmentMove, EquipmentController.moveEquipment);
router.patch('/:id/status', authorize('ADMIN'), validateEquipmentIdParameter, validateEquipmentStatus, EquipmentController.setEquipmentStatus);

export default router;
