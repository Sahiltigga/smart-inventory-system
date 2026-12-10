import express from 'express';
import { body } from 'express-validator';
import {
  getSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
  getSupplierPerformance
} from '../controllers/supplierController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = express.Router();

// Validation Rules for Supplier
const supplierValidation = [
  body('name').trim().notEmpty().withMessage('Supplier name is required'),
  body('email').trim().isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('leadTimeDays').optional().isInt({ min: 1 }).withMessage('Lead time must be at least 1 day'),
  body('reliabilityScore').optional().isFloat({ min: 0, max: 100 }).withMessage('Reliability score must be between 0 and 100'),
  validate
];

// Special performance endpoint (Place before /:id)
router.get('/:id/performance', protect, getSupplierPerformance);

// Standard CRUD
router.get('/', protect, getSuppliers);
router.get('/:id', protect, getSupplierById);
router.post('/', protect, supplierValidation, createSupplier);
router.put('/:id', protect, updateSupplier);
router.delete('/:id', protect, adminOnly, deleteSupplier);

export default router;
