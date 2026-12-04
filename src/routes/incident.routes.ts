import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller';
import {
  validateIncidentIdParameter,
  validateIncidentPayload,
  validateIncidentQuery,
  validateIncidentStatus
} from '../middlewares/validateIncident.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);
router.post('/', authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'), validateIncidentPayload, IncidentController.createIncident);
router.get('/', authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'), validateIncidentQuery, IncidentController.getAllIncidents);
router.get('/:id', authorize('ADMIN', 'GUARDA', 'INSTRUCTOR'), validateIncidentIdParameter, IncidentController.getIncidentById);
router.patch('/:id/status', authorize('ADMIN'), validateIncidentIdParameter, validateIncidentStatus, IncidentController.changeIncidentStatus);

export default router;
