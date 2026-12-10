import React from 'react';

export const Loading = ({ message = 'Loading data...', minHeight = '200px' }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.875rem',
        minHeight,
        width: '100%',
        color: 'var(--neutral-500)'
      }}
    >
      <div className="spinner" style={{ width: '32px', height: '32px' }} />
      <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{message}</span>
    </div>
  );
};

export default Loading;
