import { Router } from 'express';
import { healthController } from '../controllers';

const router = Router();

router.get('/', healthController.getHealth);
router.get('/ping', healthController.getPing);

export default router;
