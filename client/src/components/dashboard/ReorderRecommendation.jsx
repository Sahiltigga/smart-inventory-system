import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ShoppingCart, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { formatCurrency } from '../../utils/formatCurrency';

export const ReorderRecommendation = ({ recommendations = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <Sparkles size={18} style={{ color: 'var(--primary-600)' }} />
            Smart Reorder Recommendations
          </h3>
          <p className="card-subtitle">
            AI/ML-based demand forecasting with calculated economic order quantities
          </p>
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary-500)', backgroundColor: 'var(--primary-50)', padding: '4px 10px', borderRadius: '12px' }}>
          Python Analytics Model v2.1
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
        {recommendations.slice(0, 4).map((rec) => (
          <div
            key={rec.productId}
            style={{
              padding: '1.15rem',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-surface)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all var(--transition-fast)',
              position: 'relative'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {rec.product}
                </h4>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: rec.urgency === 'Critical' ? 'var(--danger-bg)' : rec.urgency === 'High' ? 'var(--warning-bg)' : 'var(--info-bg)',
                    color: rec.urgency === 'Critical' ? 'var(--danger-text)' : rec.urgency === 'High' ? 'var(--warning-text)' : 'var(--info-text)'
                  }}
                >
                  {rec.urgency}
                </span>
              </div>

              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                Supplier: {rec.supplier}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem', backgroundColor: 'var(--neutral-50)', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.78rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Current Stock</span>
                  <strong style={{ color: rec.currentStock <= 5 ? 'var(--danger-solid)' : 'var(--text-primary)' }}>
                    {rec.currentStock} units
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Daily Demand</span>
                  <strong style={{ color: 'var(--text-primary)' }}>~{rec.averageDailyDemand} units/day</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Predicted 7D Need</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{rec.predictedDemand} units</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Recommended</span>
                  <strong style={{ color: 'var(--primary-500)', fontSize: '0.85rem' }}>+{rec.recommendedOrder} units</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {formatCurrency(rec.estimatedCost)}
              </span>
              <Button
                size="sm"
                variant="primary"
                icon={ShoppingCart}
                onClick={() => navigate('/purchases')}
              >
                Create Purchase
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReorderRecommendation;
