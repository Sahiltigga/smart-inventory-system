import React from 'react';
import { ShoppingCart, TrendingUp, UserPlus, AlertTriangle } from 'lucide-react';
import { formatRelativeTime } from '../../utils/formatDate';

export const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: 'sale',
      icon: TrendingUp,
      iconColor: 'var(--success-solid)',
      bgColor: 'var(--success-bg)',
      description: '5 units of Wireless Optical Mouse M185 sold to Infosys Campus Store',
      timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString()
    },
    {
      id: 2,
      type: 'purchase',
      icon: ShoppingCart,
      iconColor: 'var(--primary-600)',
      bgColor: 'var(--primary-50)',
      description: '25 units of Mechanical Gaming Keyboard RGB received from TechZone Infotech',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString()
    },
    {
      id: 3,
      type: 'supplier',
      icon: UserPlus,
      iconColor: 'var(--info-solid)',
      bgColor: 'var(--info-bg)',
      description: 'New supplier "Suryodaya Clean Care Supplies" registered',
      timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString()
    },
    {
      id: 4,
      type: 'alert',
      icon: AlertTriangle,
      iconColor: 'var(--danger-solid)',
      bgColor: 'var(--danger-bg)',
      description: 'Thermal Receipt Paper Roll reached critical stock (2 units left)',
      timestamp: new Date(Date.now() - 1000 * 60 * 720).toISOString()
    }
  ];

  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Recent Inventory Activity</h3>
          <p className="card-subtitle">Real-time operational events and audit logs</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.875rem',
                padding: '0.75rem',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'var(--neutral-50)',
                border: '1px solid var(--neutral-100)'
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: act.bgColor,
                  color: act.iconColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Icon size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-800)', lineHeight: 1.4, fontWeight: 500 }}>
                  {act.description}
                </p>
                <span style={{ fontSize: '0.75rem', color: 'var(--neutral-400)', marginTop: '2px', display: 'block' }}>
                  {formatRelativeTime(act.timestamp)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;
