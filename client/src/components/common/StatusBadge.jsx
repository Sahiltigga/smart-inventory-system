import React from 'react';

export const StatusBadge = ({ status }) => {
  if (!status) return null;

  const normalized = status.toLowerCase().replace(/\s+/g, '-');
  
  let badgeClass = 'badge-info';
  if (['healthy', 'active', 'received', 'completed', 'success'].includes(normalized)) {
    badgeClass = 'badge-healthy';
  } else if (['low-stock', 'pending', 'warning', 'medium'].includes(normalized)) {
    badgeClass = 'badge-low-stock';
  } else if (['critical', 'out-of-stock', 'inactive', 'cancelled', 'danger', 'high'].includes(normalized)) {
    badgeClass = 'badge-critical';
  }

  return (
    <span className={`badge ${badgeClass}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
};

export default StatusBadge;
