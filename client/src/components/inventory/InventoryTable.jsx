import React from 'react';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/formatDate';
import { formatCurrency } from '../../utils/formatCurrency';

export const InventoryTable = ({ products = [] }) => {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Current Stock</th>
            <th>Min Stock</th>
            <th>Max Stock</th>
            <th>Valuation</th>
            <th>Stock Status</th>
            <th>Capacity Ratio</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--neutral-500)' }}>
                No stock records found matching filters.
              </td>
            </tr>
          ) : (
            products.map((item) => {
              const capacityPercent = Math.min(100, Math.round(((item.stock || 0) / (item.maximumStock || 100)) * 100));
              return (
                <tr key={item.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>{item.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)' }}>{item.category}</div>
                  </td>
                  <td>
                    <code style={{ fontSize: '0.78rem', backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px' }}>
                      {item.sku}
                    </code>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: item.stock === 0 ? 'var(--danger-solid)' : item.stock <= item.minimumStock ? 'var(--warning-solid)' : 'var(--neutral-900)' }}>
                      {item.stock} units
                    </span>
                  </td>
                  <td style={{ color: 'var(--neutral-500)' }}>{item.minimumStock}</td>
                  <td style={{ color: 'var(--neutral-500)' }}>{item.maximumStock}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency((item.stock || 0) * (item.price || 0))}</td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--neutral-200)', borderRadius: '3px', overflow: 'hidden', minWidth: '60px' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${capacityPercent}%`,
                            backgroundColor: item.stock === 0 ? 'var(--danger-solid)' : item.stock <= item.minimumStock ? 'var(--warning-solid)' : 'var(--primary-600)'
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', minWidth: '32px' }}>
                        {capacityPercent}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryTable;
