import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle = ({
  showLabel = false,
  variant = 'icon', // 'icon' | 'button' | 'pill'
  className = '',
  style = {}
}) => {
  const { theme, isDark, toggleTheme } = useTheme();

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className={`theme-toggle-pill ${className}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.4rem 0.85rem',
          borderRadius: 'var(--border-radius-full)',
          background: 'var(--bg-surface-elevated, var(--neutral-100))',
          border: '1px solid var(--neutral-200)',
          color: 'var(--neutral-800)',
          fontSize: '0.8125rem',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all var(--transition-fast)',
          ...style
        }}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isDark ? '#fbbf24' : 'var(--primary-600)',
            transition: 'transform 0.3s ease'
          }}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </span>
        <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`theme-toggle-btn ${className}`}
      style={{
        background: 'none',
        border: '1px solid var(--neutral-200)',
        borderRadius: 'var(--border-radius-sm)',
        padding: '0.45rem',
        color: isDark ? '#fbbf24' : 'var(--neutral-600)',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        transition: 'all var(--transition-fast)',
        ...style
      }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: isDark ? 'rotate(0deg) scale(1)' : 'rotate(0deg) scale(1)',
          transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {isDark ? (
          <Sun size={18} className="theme-icon-sun" />
        ) : (
          <Moon size={18} className="theme-icon-moon" />
        )}
      </div>
      {showLabel && (
        <span style={{ marginLeft: '0.5rem', fontSize: '0.8125rem', color: 'var(--neutral-700)' }}>
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
