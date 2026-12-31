import { Router } from 'express';
import authRouter from './auth.route.js';

const router = Router();

// –––––– use the authRouter for all routes starting with /api/auth
router.use('/auth', authRouter);



export default router;