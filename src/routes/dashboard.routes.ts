import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { validateDashboardRoomIdParameter } from '../middlewares/validateDashboard.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();
router.use(authenticate, authorize('ADMIN', 'GUARDA'));
router.get('/summary', DashboardController.getSummary);
router.get('/rooms/:id', validateDashboardRoomIdParameter, DashboardController.getRoomDetail);
router.get('/incidents', DashboardController.getIncidents);

export default router;
