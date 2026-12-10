import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../../utils/constants';
import Button from '../common/Button';
import supplierService from '../../services/supplierService';

export const ProductForm = ({ initialData = {}, onSubmit, isEditing = false, loading = false }) => {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    sku: initialData.sku || '',
    category: initialData.category || PRODUCT_CATEGORIES[0],
    price: initialData.price || '',
    stock: initialData.stock !== undefined ? initialData.stock : '',
    minimumStock: initialData.minimumStock || '',
    maximumStock: initialData.maximumStock || '',
    supplier: initialData.supplier || '',
    description: initialData.description || ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        name: initialData.name || '',
        sku: initialData.sku || '',
        category: initialData.category || PRODUCT_CATEGORIES[0],
        price: initialData.price !== undefined ? initialData.price : '',
        stock: initialData.stock !== undefined ? initialData.stock : '',
        minimumStock: initialData.minimumStock !== undefined ? initialData.minimumStock : '',
        maximumStock: initialData.maximumStock !== undefined ? initialData.maximumStock : '',
        supplier: initialData.supplier || '',
        description: initialData.description || ''
      });
    }
  }, [initialData]);

  useEffect(() => {
    const loadSuppliers = async () => {
      try {
        const list = await supplierService.getAll();
        setSuppliers(list);
        if (!formData.supplier && list.length > 0) {
          setFormData(prev => ({ ...prev, supplier: list[0].name }));
        }
      } catch (err) {
        console.error('Failed to load suppliers:', err);
      }
    };
    loadSuppliers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU code is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (formData.price === '' || isNaN(formData.price) || Number(formData.price) < 0) {
      newErrors.price = 'Valid unit price is required';
    }
    if (formData.stock === '' || isNaN(formData.stock) || Number(formData.stock) < 0) {
      newErrors.stock = 'Initial stock quantity is required';
    }
    if (formData.minimumStock === '' || isNaN(formData.minimumStock) || Number(formData.minimumStock) < 0) {
      newErrors.minimumStock = 'Minimum stock threshold is required';
    }
    if (formData.maximumStock === '' || isNaN(formData.maximumStock) || Number(formData.maximumStock) < 0) {
      newErrors.maximumStock = 'Maximum capacity is required';
    } else if (Number(formData.maximumStock) < Number(formData.minimumStock)) {
      newErrors.maximumStock = 'Maximum stock must be greater than minimum stock';
    }
    if (!formData.supplier) newErrors.supplier = 'Please select a supplier';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      minimumStock: Number(formData.minimumStock),
      maximumStock: Number(formData.maximumStock)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            {isEditing ? 'Edit Product Details' : 'Product Information'}
          </h3>
          <p className="card-subtitle">
            Enter the essential catalog metadata, SKU, pricing, and reorder levels
          </p>
        </div>
      </div>

      <div className="form-grid" style={{ marginBottom: '1.25rem' }}>
        {/* Product Name */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label required">Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Optical Mouse M185"
            className="form-control"
          />
          {errors.name && <div className="form-error">{errors.name}</div>}
        </div>

        {/* SKU */}
        <div className="form-group">
          <label className="form-label required">SKU (Stock Keeping Unit)</label>
          <input
            type="text"
            name="sku"
            value={formData.sku}
            onChange={handleChange}
            placeholder="e.g. ELEC-WMS-001"
            className="form-control"
            disabled={isEditing}
          />
          {errors.sku && <div className="form-error">{errors.sku}</div>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label required">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="form-control"
          >
            {PRODUCT_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <div className="form-error">{errors.category}</div>}
        </div>

        {/* Price */}
        <div className="form-group">
          <label className="form-label required">Selling Price (₹)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="e.g. 699"
            className="form-control"
            min="0"
          />
          {errors.price && <div className="form-error">{errors.price}</div>}
        </div>

        {/* Current Stock */}
        <div className="form-group">
          <label className="form-label required">Current Stock Quantity</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="e.g. 50"
            className="form-control"
            min="0"
          />
          {errors.stock && <div className="form-error">{errors.stock}</div>}
        </div>

        {/* Minimum Stock */}
        <div className="form-group">
          <label className="form-label required">Minimum Stock (Reorder Alert)</label>
          <input
            type="number"
            name="minimumStock"
            value={formData.minimumStock}
            onChange={handleChange}
            placeholder="e.g. 15"
            className="form-control"
            min="0"
          />
          {errors.minimumStock && <div className="form-error">{errors.minimumStock}</div>}
        </div>

        {/* Maximum Stock */}
        <div className="form-group">
          <label className="form-label required">Maximum Stock Capacity</label>
          <input
            type="number"
            name="maximumStock"
            value={formData.maximumStock}
            onChange={handleChange}
            placeholder="e.g. 200"
            className="form-control"
            min="0"
          />
          {errors.maximumStock && <div className="form-error">{errors.maximumStock}</div>}
        </div>

        {/* Supplier */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label required">Primary Supplier</label>
          <select
            name="supplier"
            value={formData.supplier}
            onChange={handleChange}
            className="form-control"
          >
            <option value="">Select a supplier...</option>
            {suppliers.map(sup => (
              <option key={sup.id} value={sup.name}>{sup.name}</option>
            ))}
          </select>
          {errors.supplier && <div className="form-error">{errors.supplier}</div>}
        </div>

        {/* Description */}
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Product Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add specifications, dimensions, warranty, or packaging details..."
            className="form-control"
            rows="3"
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--neutral-200)' }}>
        <Button
          variant="secondary"
          onClick={() => navigate('/products')}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={loading}
        >
          {isEditing ? 'Update Product' : 'Save Product'}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
