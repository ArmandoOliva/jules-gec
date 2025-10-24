import { Router } from 'express';
import { login, refresh } from './controllers';
import { validate } from '../../middlewares/validate';
import { loginSchema, refreshSchema } from './schemas';

const router = Router();

router.post('/login', validate(loginSchema), login);
router.post('/refresh', validate(refreshSchema), refresh);

export default router;
