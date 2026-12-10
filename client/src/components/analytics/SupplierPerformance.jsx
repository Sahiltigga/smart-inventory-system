import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Users, Star, Truck } from 'lucide-react';

export const SupplierPerformance = ({ suppliers = [] }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">
            <Truck size={18} style={{ color: 'var(--primary-600)' }} />
            Supplier Performance & SLA Scorecard
          </h3>
          <p className="card-subtitle">Fulfillment reliability, lead-time adherence, and spend distribution</p>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Supplier</th>
              <th>On-Time Fulfillment</th>
              <th>Quality Rating</th>
              <th>Completed POs</th>
              <th>Total Spend</th>
              <th>Status Rating</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((sup, idx) => (
              <tr key={idx}>
                <td style={{ fontWeight: 600 }}>{sup.supplier}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--neutral-200)', borderRadius: '3px', overflow: 'hidden', minWidth: '60px' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${sup.onTimeDelivery}%`,
                          backgroundColor: sup.onTimeDelivery >= 95 ? 'var(--success-solid)' : sup.onTimeDelivery >= 90 ? 'var(--primary-600)' : 'var(--warning-solid)'
                        }}
                      />
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{sup.onTimeDelivery}%</span>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 600 }}>
                    <Star size={14} fill="#f59e0b" />
                    <span>{sup.qualityRating} / 5.0</span>
                  </div>
                </td>
                <td style={{ color: 'var(--neutral-700)' }}>{sup.totalOrders} orders</td>
                <td style={{ fontWeight: 600 }}>{formatCurrency(sup.spend)}</td>
                <td>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '4px',
                      backgroundColor: sup.onTimeDelivery >= 95 ? 'var(--success-bg)' : 'var(--primary-50)',
                      color: sup.onTimeDelivery >= 95 ? 'var(--success-text)' : 'var(--primary-700)'
                    }}
                  >
                    {sup.onTimeDelivery >= 95 ? 'Tier 1 Prime' : 'Standard'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SupplierPerformance;
