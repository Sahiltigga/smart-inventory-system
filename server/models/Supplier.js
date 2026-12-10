import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Supplier name is required'],
      trim: true,
      maxlength: [100, 'Supplier name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Supplier email is required'],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address'
      ]
    },
    phone: {
      type: String,
      required: [true, 'Supplier phone number is required'],
      trim: true
    },
    address: {
      type: String,
      trim: true,
      default: ''
    },
    leadTimeDays: {
      type: Number,
      default: 5,
      min: [1, 'Lead time must be at least 1 day']
    },
    reliabilityScore: {
      type: Number,
      default: 95.0,
      min: [0, 'Reliability score cannot be less than 0'],
      max: [100, 'Reliability score cannot exceed 100']
    }
  },
  {
    timestamps: true
  }
);

// Virtual for supplied products
supplierSchema.virtual('products', {
  ref: 'Product',
  localField: '_id',
  foreignField: 'supplierId'
});

supplierSchema.set('toObject', { virtuals: true });
supplierSchema.set('toJSON', { virtuals: true });

const Supplier = mongoose.model('Supplier', supplierSchema);

export default Supplier;
