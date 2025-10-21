import { Router } from 'express';
import { PropertyController } from '../controllers/property.controller';
import { validatePropertyFilters } from '../middlewares/validateRequest';

const router = Router();

/**
 * @route   GET /api/properties
 * @desc    Get properties with optional weather filters
 * @access  Public
 */
router.get('/', validatePropertyFilters, PropertyController.getProperties);

export default router;
