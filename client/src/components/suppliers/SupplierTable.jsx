import React from 'react';
import { Mail, Phone, MapPin, Edit2, Trash2, Building } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';

export const SupplierTable = ({ suppliers = [], onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Supplier Name</th>
            <th>Contact Person</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Products Supplied</th>
            <th>Total Purchases</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center', padding: '3rem', color: 'var(--neutral-500)' }}>
                No suppliers found.
              </td>
            </tr>
          ) : (
            suppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        backgroundColor: 'var(--primary-50)',
                        color: 'var(--primary-700)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 700
                      }}
                    >
                      {supplier.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>{supplier.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={11} /> {supplier.address ? supplier.address.split(',').slice(-2).join(',') : 'India'}
                      </div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 500 }}>{supplier.contact}</td>
                <td>
                  <a
                    href={`mailto:${supplier.email}`}
                    style={{ fontSize: '0.8125rem', color: 'var(--primary-600)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Mail size={13} /> {supplier.email}
                  </a>
                </td>
                <td>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--neutral-700)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Phone size={13} /> {supplier.phone}
                  </span>
                </td>
                <td style={{ textAlign: 'center', fontWeight: 600 }}>
                  <span style={{ backgroundColor: 'var(--neutral-100)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem' }}>
                    {supplier.productsSupplied} items
                  </span>
                </td>
                <td style={{ fontWeight: 600, color: 'var(--neutral-900)' }}>
                  {formatCurrency(supplier.totalPurchases || 0)}
                </td>
                <td>
                  <StatusBadge status={supplier.status || 'Active'} />
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <button
                      type="button"
                      onClick={() => onEdit && onEdit(supplier)}
                      className="btn-ghost"
                      style={{ padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', color: 'var(--primary-600)' }}
                      title="Edit supplier"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete && onDelete(supplier)}
                      className="btn-ghost"
                      style={{ padding: '6px', borderRadius: '4px', border: 'none', cursor: 'pointer', color: 'var(--danger-solid)' }}
                      title="Delete supplier"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SupplierTable;
