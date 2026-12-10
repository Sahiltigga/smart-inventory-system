import React from 'react';
import { ArrowDownLeft, ArrowUpRight, RefreshCw, RotateCcw } from 'lucide-react';
import { formatDate } from '../../utils/formatDate';

export const InventoryMovement = ({ movements = [] }) => {
  const getTypeBadge = (type) => {
    switch (type) {
      case 'PURCHASE':
        return {
          icon: ArrowDownLeft,
          color: 'var(--success-solid)',
          bg: 'var(--success-bg)',
          label: 'PURCHASE'
        };
      case 'SALE':
        return {
          icon: ArrowUpRight,
          color: 'var(--primary-600)',
          bg: 'var(--primary-50)',
          label: 'SALE'
        };
      case 'ADJUSTMENT':
        return {
          icon: RefreshCw,
          color: 'var(--warning-solid)',
          bg: 'var(--warning-bg)',
          label: 'ADJUSTMENT'
        };
      case 'RETURN':
        return {
          icon: RotateCcw,
          color: '#8b5cf6',
          bg: '#f5f3ff',
          label: 'RETURN'
        };
      default:
        return {
          icon: RefreshCw,
          color: 'var(--neutral-600)',
          bg: 'var(--neutral-100)',
          label: type
        };
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Stock Movement Audit Trail</h3>
          <p className="card-subtitle">Detailed ledger of stock ins, outs, adjustments, and returns</p>
        </div>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Product</th>
              <th>Movement Type</th>
              <th>Change Qty</th>
              <th>Prev Stock</th>
              <th>New Stock</th>
              <th>Reference / Note</th>
              <th>Action By</th>
            </tr>
          </thead>
          <tbody>
            {movements.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--neutral-500)' }}>
                  No movement history recorded.
                </td>
              </tr>
            ) : (
              movements.map((mov) => {
                const typeInfo = getTypeBadge(mov.movementType);
                const TypeIcon = typeInfo.icon;
                const isPositive = mov.quantity > 0;

                return (
                  <tr key={mov.id}>
                    <td style={{ fontSize: '0.8125rem', whiteSpace: 'nowrap' }}>
                      {formatDate(mov.date, true)}
                    </td>
                    <td style={{ fontWeight: 600 }}>{mov.product}</td>
                    <td>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: typeInfo.bg,
                          color: typeInfo.color
                        }}
                      >
                        <TypeIcon size={13} />
                        {typeInfo.label}
                      </span>
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: 700,
                          color: isPositive ? 'var(--success-text)' : 'var(--danger-text)'
                        }}
                      >
                        {isPositive ? `+${mov.quantity}` : mov.quantity}
                      </span>
                    </td>
                    <td style={{ color: 'var(--neutral-500)' }}>{mov.previousStock}</td>
                    <td style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>{mov.newStock}</td>
                    <td style={{ fontSize: '0.8125rem', color: 'var(--neutral-600)' }}>
                      <code>{mov.reference || '-'}</code>
                    </td>
                    <td style={{ fontSize: '0.8125rem', color: 'var(--neutral-500)' }}>{mov.user || 'Admin'}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryMovement;
