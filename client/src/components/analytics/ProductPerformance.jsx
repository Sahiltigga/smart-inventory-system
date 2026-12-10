import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { TrendingUp, AlertTriangle } from 'lucide-react';

export const ProductPerformance = ({ topSelling = [], slowMoving = [] }) => {
  return (
    <div className="grid-2">
      {/* Top Selling Products */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">
              <TrendingUp size={18} style={{ color: 'var(--success-solid)' }} />
              Top Performing SKUs
            </h3>
            <p className="card-subtitle">Highest volume and velocity items</p>
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Units Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topSelling.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{item.product}</td>
                  <td>
                    <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px' }}>
                      {item.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: 'var(--primary-700)' }}>{item.unitsSold} units</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(item.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slow Moving Products */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">
              <AlertTriangle size={18} style={{ color: 'var(--warning-solid)' }} />
              Slow Moving & Dormant Stock
            </h3>
            <p className="card-subtitle">Items at risk of carrying cost / obsolescence</p>
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Current Stock</th>
                <th>Dormant Days</th>
                <th>Trapped Capital</th>
              </tr>
            </thead>
            <tbody>
              {slowMoving.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{item.product}</td>
                  <td style={{ color: 'var(--neutral-700)' }}>{item.stock} units</td>
                  <td>
                    <span style={{ color: 'var(--danger-text)', backgroundColor: 'var(--danger-bg)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                      {item.daysWithoutSale} days
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(item.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductPerformance;
