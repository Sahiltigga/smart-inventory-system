import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ShoppingBag } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import Button from '../common/Button';

export const LowStockTable = ({ items = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <AlertCircle size={18} style={{ color: 'var(--warning-solid)' }} />
            Low Stock Alerts
          </h3>
          <p className="card-subtitle">Items that have reached or breached reorder thresholds</p>
        </div>
        <Link to="/inventory" style={{ fontSize: '0.8125rem', color: 'var(--primary-600)', fontWeight: 500 }}>
          View Full Stock
        </Link>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Min Stock</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--neutral-500)' }}>
                  All products have healthy inventory levels!
                </td>
              </tr>
            ) : (
              items.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>
                    <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--neutral-100)', padding: '2px 8px', borderRadius: '4px', color: 'var(--neutral-700)' }}>
                      {item.category}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: item.stock === 0 ? 'var(--danger-solid)' : 'var(--warning-solid)' }}>
                      {item.stock} units
                    </span>
                  </td>
                  <td style={{ color: 'var(--neutral-500)' }}>{item.minimumStock} units</td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Button
                      size="sm"
                      variant="primary"
                      icon={ShoppingBag}
                      onClick={() => navigate('/purchases')}
                    >
                      Reorder
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LowStockTable;
