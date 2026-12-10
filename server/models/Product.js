import mongoose from 'mongoose';

export const STOCK_STATUS = {
  IN_STOCK: 'IN_STOCK',
  LOW_STOCK: 'LOW_STOCK',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
  OVERSTOCKED: 'OVERSTOCKED'
};

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [120, 'Product name cannot exceed 120 characters']
    },
    sku: {
      type: String,
      required: [true, 'Product SKU is required'],
      unique: true,
      uppercase: true,
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
      index: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    price: {
      type: Number,
      required: [true, 'Selling price is required'],
      min: [0, 'Selling price cannot be negative']
    },
    costPrice: {
      type: Number,
      required: [true, 'Cost price is required'],
      min: [0, 'Cost price cannot be negative']
    },
    currentStock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative']
    },
    minimumStock: {
      type: Number,
      default: 10,
      min: [0, 'Minimum stock cannot be negative']
    },
    maximumStock: {
      type: Number,
      default: 500,
      min: [1, 'Maximum stock must be at least 1']
    },
    supplierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Supplier',
      required: [true, 'Supplier reference is required']
    },
    leadTimeDays: {
      type: Number,
      default: 5,
      min: [1, 'Lead time must be at least 1 day']
    },
    status: {
      type: String,
      enum: Object.values(STOCK_STATUS),
      default: STOCK_STATUS.IN_STOCK
    }
  },
  {
    timestamps: true
  }
);

// Method to calculate stock status dynamically
productSchema.methods.calculateStatus = function () {
  if (this.currentStock <= 0) {
    this.status = STOCK_STATUS.OUT_OF_STOCK;
  } else if (this.currentStock <= this.minimumStock) {
    this.status = STOCK_STATUS.LOW_STOCK;
  } else if (this.currentStock >= this.maximumStock) {
    this.status = STOCK_STATUS.OVERSTOCKED;
  } else {
    this.status = STOCK_STATUS.IN_STOCK;
  }
  return this.status;
};

// Automatically calculate status before saving
productSchema.pre('save', function (next) {
  this.calculateStatus();
  next();
});

const Product = mongoose.model('Product', productSchema);

export default Product;
