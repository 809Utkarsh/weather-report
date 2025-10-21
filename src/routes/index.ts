import { Router } from 'express';
import propertyRoutes from './property.routes';
import { PropertyController } from '../controllers/property.controller';

const router = Router();

// Health check
router.get('/health', PropertyController.healthCheck);

// Property routes
router.use('/properties', propertyRoutes);

export default router;
