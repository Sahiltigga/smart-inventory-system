import React from 'react';

export const AnalyticsCard = ({ title, value, change, changeText = 'vs previous cycle', isPositive = true, icon: Icon }) => {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--neutral-500)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {title}
          </span>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--neutral-900)', marginTop: '0.25rem', letterSpacing: '-0.02em' }}>
            {value}
          </div>
        </div>
        {Icon && (
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'var(--neutral-100)',
              color: 'var(--primary-600)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Icon size={20} />
          </div>
        )}
      </div>

      {change && (
        <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem' }}>
          <span
            style={{
              fontWeight: 600,
              padding: '2px 6px',
              borderRadius: '4px',
              backgroundColor: isPositive ? 'var(--success-bg)' : 'var(--danger-bg)',
              color: isPositive ? 'var(--success-text)' : 'var(--danger-text)'
            }}
          >
            {isPositive ? `+${change}` : change}
          </span>
          <span style={{ color: 'var(--neutral-400)' }}>{changeText}</span>
        </div>
      )}
    </div>
  );
};

export default AnalyticsCard;
