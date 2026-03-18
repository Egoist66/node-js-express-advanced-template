import { Router } from 'express';
import { HealthController } from '../controllers';

const router = Router();

router.get('/', HealthController.getHealth);
router.get('/ping', HealthController.getPing);

export default router;
