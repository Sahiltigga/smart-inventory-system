import Product, { STOCK_STATUS } from '../models/Product.js';
import Supplier from '../models/Supplier.js';
import { logger } from '../utils/logger.js';

/**
 * @route   GET /api/products
 * @desc    Get all products with pagination, search, category/status filters, and sorting
 * @access  Private / Public
 */
export const getProducts = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const skip = (page - 1) * limit;

    const { search, category, status, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const query = {};

    // Search filter (by name or SKU)
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: searchRegex }, { sku: searchRegex }, { category: searchRegex }];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Status filter
    if (status && Object.values(STOCK_STATUS).includes(status)) {
      query.status = status;
    }

    // Sort definition
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const [products, totalCount] = await Promise.all([
      Product.find(query)
        .populate('supplierId', 'name email phone reliabilityScore leadTimeDays')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(query)
    ]);

    const totalPages = Math.ceil(totalCount / limit) || 1;

    res.status(200).json({
      success: true,
      data: {
        products,
        pagination: {
          total: totalCount,
          page,
          limit,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Private
 */
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      'supplierId',
      'name email phone address reliabilityScore leadTimeDays'
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Private (Staff or Admin)
 */
export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      sku,
      category,
      description,
      price,
      costPrice,
      currentStock = 0,
      minimumStock = 10,
      maximumStock = 500,
      supplierId,
      leadTimeDays = 5
    } = req.body;

    // Verify supplier existence
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).json({
        success: false,
        message: `Invalid supplier ID: ${supplierId}. Supplier does not exist.`
      });
    }

    // Check duplicate SKU
    const existingSku = await Product.findOne({ sku: sku.toUpperCase() });
    if (existingSku) {
      return res.status(409).json({
        success: false,
        message: `Product SKU '${sku.toUpperCase()}' is already in use. Please use a unique SKU.`
      });
    }

    const product = new Product({
      name,
      sku: sku.toUpperCase(),
      category,
      description,
      price,
      costPrice,
      currentStock,
      minimumStock,
      maximumStock,
      supplierId,
      leadTimeDays: leadTimeDays || supplier.leadTimeDays || 5
    });

    product.calculateStatus();
    await product.save();

    logger.info(`Product created: ${product.name} (${product.sku})`);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product
 * @access  Private (Staff or Admin)
 */
export const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`
      });
    }

    const { sku, supplierId } = req.body;

    // Check if updating SKU to an existing one
    if (sku && sku.toUpperCase() !== product.sku) {
      const existingSku = await Product.findOne({ sku: sku.toUpperCase() });
      if (existingSku) {
        return res.status(409).json({
          success: false,
          message: `SKU '${sku.toUpperCase()}' is already in use by another product.`
        });
      }
    }

    // Check supplier if changed
    if (supplierId && supplierId.toString() !== product.supplierId.toString()) {
      const supplier = await Supplier.findById(supplierId);
      if (!supplier) {
        return res.status(400).json({
          success: false,
          message: `Invalid supplier ID: ${supplierId}`
        });
      }
    }

    // Apply updates
    Object.assign(product, req.body);
    if (req.body.sku) {
      product.sku = req.body.sku.toUpperCase();
    }

    // Recalculate status
    product.calculateStatus();
    await product.save();

    logger.info(`Product updated: ${product.name} (${product.sku})`);

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete a product
 * @access  Private (Admin Only)
 */
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found with ID: ${req.params.id}`
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    logger.info(`Product deleted: ${product.name} (SKU: ${product.sku}) by Admin`);

    res.status(200).json({
      success: true,
      message: `Product '${product.name}' deleted successfully`,
      data: { id: req.params.id }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/products/search
 * @desc    Quick search for autocomplete / header search bar
 * @access  Private / Public
 */
export const searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.status(200).json({ success: true, data: [] });
    }

    const regex = new RegExp(q.trim(), 'i');
    const products = await Product.find({
      $or: [{ name: regex }, { sku: regex }, { category: regex }]
    })
      .select('name sku category price currentStock status')
      .limit(10)
      .lean();

    res.status(200).json({
      success: true,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/products/low-stock
 * @desc    Get all low-stock products
 * @access  Private
 */
export const getLowStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ status: STOCK_STATUS.LOW_STOCK })
      .populate('supplierId', 'name email phone leadTimeDays')
      .lean();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/products/out-of-stock
 * @desc    Get all out-of-stock products
 * @access  Private
 */
export const getOutOfStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ status: STOCK_STATUS.OUT_OF_STOCK })
      .populate('supplierId', 'name email phone leadTimeDays')
      .lean();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getLowStockProducts,
  getOutOfStockProducts
};
