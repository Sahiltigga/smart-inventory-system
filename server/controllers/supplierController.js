import Supplier from '../models/Supplier.js';
import Product from '../models/Product.js';
import { logger } from '../utils/logger.js';

/**
 * @route   GET /api/suppliers
 * @desc    Get all suppliers with pagination, search, and sorting
 * @access  Private
 */
export const getSuppliers = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const skip = (page - 1) * limit;

    const { search, sortBy = 'name', sortOrder = 'asc' } = req.query;

    const query = {};

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: regex }, { email: regex }, { phone: regex }, { address: regex }];
    }

    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [suppliers, totalCount] = await Promise.all([
      Supplier.find(query).sort(sort).skip(skip).limit(limit).lean(),
      Supplier.countDocuments(query)
    ]);

    // Attach product count for each supplier
    const supplierIds = suppliers.map((s) => s._id);
    const productCounts = await Product.aggregate([
      { $match: { supplierId: { $in: supplierIds } } },
      { $group: { _id: '$supplierId', count: { $sum: 1 }, totalStock: { $sum: '$currentStock' } } }
    ]);

    const productCountMap = {};
    productCounts.forEach((item) => {
      productCountMap[item._id.toString()] = {
        productCount: item.count,
        totalStock: item.totalStock
      };
    });

    const enrichedSuppliers = suppliers.map((s) => ({
      ...s,
      productCount: productCountMap[s._id.toString()]?.productCount || 0,
      totalStockSupplied: productCountMap[s._id.toString()]?.totalStock || 0
    }));

    const totalPages = Math.ceil(totalCount / limit) || 1;

    res.status(200).json({
      success: true,
      data: {
        suppliers: enrichedSuppliers,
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
 * @route   GET /api/suppliers/:id
 * @desc    Get single supplier with supplied products
 * @access  Private
 */
export const getSupplierById = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id).lean();

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: `Supplier not found with ID: ${req.params.id}`
      });
    }

    const products = await Product.find({ supplierId: supplier._id })
      .select('name sku category price currentStock status')
      .lean();

    res.status(200).json({
      success: true,
      data: {
        ...supplier,
        products,
        productCount: products.length
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/suppliers
 * @desc    Create a new supplier
 * @access  Private (Staff or Admin)
 */
export const createSupplier = async (req, res, next) => {
  try {
    const { name, email, phone, address, leadTimeDays = 5, reliabilityScore = 95.0 } = req.body;

    // Check duplicate email
    const existing = await Supplier.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `A supplier with email '${email}' already exists.`
      });
    }

    const supplier = await Supplier.create({
      name,
      email: email.toLowerCase(),
      phone,
      address,
      leadTimeDays,
      reliabilityScore
    });

    logger.info(`Supplier created: ${supplier.name} (${supplier.email})`);

    res.status(201).json({
      success: true,
      message: 'Supplier created successfully',
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/suppliers/:id
 * @desc    Update an existing supplier
 * @access  Private (Staff or Admin)
 */
export const updateSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: `Supplier not found with ID: ${req.params.id}`
      });
    }

    const { email } = req.body;
    if (email && email.toLowerCase() !== supplier.email) {
      const existing = await Supplier.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: `Supplier email '${email}' is already in use by another supplier.`
        });
      }
    }

    Object.assign(supplier, req.body);
    await supplier.save();

    logger.info(`Supplier updated: ${supplier.name}`);

    res.status(200).json({
      success: true,
      message: 'Supplier updated successfully',
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/suppliers/:id
 * @desc    Delete a supplier
 * @access  Private (Admin Only)
 */
export const deleteSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: `Supplier not found with ID: ${req.params.id}`
      });
    }

    // Check if supplier is linked to existing products
    const productCount = await Product.countDocuments({ supplierId: supplier._id });
    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete supplier '${supplier.name}' because ${productCount} active products are currently assigned to them. Reassign products first.`
      });
    }

    await Supplier.findByIdAndDelete(req.params.id);

    logger.info(`Supplier deleted: ${supplier.name} by Admin`);

    res.status(200).json({
      success: true,
      message: `Supplier '${supplier.name}' deleted successfully`,
      data: { id: req.params.id }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/suppliers/:id/performance
 * @desc    Get detailed supplier performance metrics
 * @access  Private
 */
export const getSupplierPerformance = async (req, res, next) => {
  try {
    const supplier = await Supplier.findById(req.params.id).lean();

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: `Supplier not found with ID: ${req.params.id}`
      });
    }

    const products = await Product.find({ supplierId: supplier._id }).lean();
    const totalInventoryValue = products.reduce((acc, p) => acc + p.currentStock * p.costPrice, 0);
    const totalStock = products.reduce((acc, p) => acc + p.currentStock, 0);

    const performance = {
      supplierId: supplier._id,
      supplierName: supplier.name,
      reliabilityScore: supplier.reliabilityScore,
      leadTimeDays: supplier.leadTimeDays,
      rating: supplier.reliabilityScore >= 90 ? 'EXCELLENT' : supplier.reliabilityScore >= 75 ? 'GOOD' : 'NEEDS_IMPROVEMENT',
      metrics: {
        activeProductsCount: products.length,
        totalStockSupplied: totalStock,
        totalInventoryCostValue: totalInventoryValue,
        onTimeDeliveryRate: `${supplier.reliabilityScore}%`
      }
    };

    res.status(200).json({
      success: true,
      data: performance
    });
  } catch (error) {
    next(error);
  }
};

export default {
  getSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
  getSupplierPerformance
};
