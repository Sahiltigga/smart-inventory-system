import React from 'react';
import { Mail, Phone, MapPin, Edit2, Trash2, Package } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatCurrency';

export const SupplierCard = ({ supplier, onEdit, onDelete }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: 'var(--primary-50)',
                color: 'var(--primary-700)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700
              }}
            >
              {supplier.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--neutral-900)' }}>
                {supplier.name}
              </h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--neutral-500)' }}>
                Contact: {supplier.contact}
              </span>
            </div>
          </div>
          <StatusBadge status={supplier.status || 'Active'} />
        </div>

        <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', margin: '0.85rem 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neutral-600)' }}>
            <Mail size={14} style={{ color: 'var(--neutral-400)' }} /> {supplier.email}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neutral-600)' }}>
            <Phone size={14} style={{ color: 'var(--neutral-400)' }} /> {supplier.phone}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--neutral-600)' }}>
            <MapPin size={14} style={{ color: 'var(--neutral-400)' }} /> {supplier.address}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', backgroundColor: 'var(--neutral-50)', padding: '0.65rem', borderRadius: '6px' }}>
          <div>
            <span style={{ fontSize: '0.7rem', color: 'var(--neutral-500)', display: 'block' }}>Supplied Items</span>
            <strong style={{ fontSize: '0.85rem' }}>{supplier.productsSupplied} SKUs</strong>
          </div>
          <div>
            <span style={{ fontSize: '0.7rem', color: 'var(--neutral-500)', display: 'block' }}>Total Purchases</span>
            <strong style={{ fontSize: '0.85rem' }}>{formatCurrency(supplier.totalPurchases || 0)}</strong>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', paddingTop: '0.85rem', marginTop: '0.85rem', borderTop: '1px solid var(--neutral-100)' }}>
        <button
          onClick={() => onEdit(supplier)}
          className="btn-ghost"
          style={{ padding: '4px 8px', fontSize: '0.8rem', color: 'var(--primary-600)' }}
        >
          <Edit2 size={14} /> Edit
        </button>
        <button
          onClick={() => onDelete(supplier)}
          className="btn-ghost"
          style={{ padding: '4px 8px', fontSize: '0.8rem', color: 'var(--danger-solid)' }}
        >
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
};

export default SupplierCard;
