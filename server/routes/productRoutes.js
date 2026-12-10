import express from 'express';
import { body, query } from 'express-validator';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getLowStockProducts,
  getOutOfStockProducts
} from '../controllers/productController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = express.Router();

// Validation Rules for Product
const productValidation = [
  body('name').trim().notEmpty().withMessage('Product name is required'),
  body('sku').trim().notEmpty().withMessage('Product SKU is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('costPrice').isFloat({ min: 0 }).withMessage('Cost price must be a positive number'),
  body('supplierId').isMongoId().withMessage('Valid supplier ID is required'),
  body('currentStock').optional().isInt({ min: 0 }).withMessage('Current stock cannot be negative'),
  body('minimumStock').optional().isInt({ min: 0 }).withMessage('Minimum stock cannot be negative'),
  body('maximumStock').optional().isInt({ min: 1 }).withMessage('Maximum stock must be at least 1'),
  body('leadTimeDays').optional().isInt({ min: 1 }).withMessage('Lead time must be at least 1 day'),
  validate
];

// Special Queries & Search (Place before /:id)
router.get('/search', searchProducts);
router.get('/low-stock', protect, getLowStockProducts);
router.get('/out-of-stock', protect, getOutOfStockProducts);

// Standard CRUD
router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, productValidation, createProduct);
router.put('/:id', protect, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;
