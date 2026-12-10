import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/products/ProductForm';
import productService from '../services/productService';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';

export const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleUpdate = async (formData) => {
    try {
      setSaving(true);
      await productService.update(id, formData);
      setFeedback({ type: 'success', message: 'Product updated successfully!' });
      setTimeout(() => {
        navigate('/products');
      }, 600);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Failed to update product.' });
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading message="Loading product details..." minHeight="300px" />;
  }

  if (error || !product) {
    return (
      <EmptyState
        title="Product Not Found"
        description="The product you are trying to edit could not be found."
        actionLabel="Back to Products"
        onAction={() => navigate('/products')}
      />
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
          Edit Product: {product.name}
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
          Update stock thresholds, pricing, description or supplier mappings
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

      <ProductForm
        initialData={product}
        onSubmit={handleUpdate}
        isEditing={true}
        loading={saving}
      />
    </div>
  );
};

export default EditProduct;
