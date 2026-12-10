import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/products/ProductForm';
import productService from '../services/productService';

export const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCreateProduct = async (productData) => {
    try {
      setLoading(true);
      await productService.create(productData);
      setFeedback({ type: 'success', message: 'Product successfully added to inventory!' });
      setTimeout(() => {
        navigate('/products');
      }, 600);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to save product.' });
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
          Add New Product
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
          Create a new catalog item with automated stock monitoring and SKU assignment
        </p>
      </div>

      {feedback && (
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: 'var(--border-radius-sm)',
            fontSize: '0.875rem',
            backgroundColor: feedback.type === 'success' ? 'var(--success-bg)' : 'var(--danger-bg)',
            border: `1px solid ${feedback.type === 'success' ? 'var(--success-border)' : 'var(--danger-border)'}`,
            color: feedback.type === 'success' ? 'var(--success-text)' : 'var(--danger-text)'
          }}
        >
          {feedback.message}
        </div>
      )}

      <ProductForm onSubmit={handleCreateProduct} loading={loading} />
    </div>
  );
};

export default AddProduct;
