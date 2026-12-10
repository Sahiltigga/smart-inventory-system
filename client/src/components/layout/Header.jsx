import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  Menu,
  User,
  Settings,
  LogOut,
  ChevronDown,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';

export const Header = ({ onOpenMobileMenu }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  // Derive page title from path
  const getPageTitle = (pathname) => {
    if (pathname.startsWith('/products/edit')) return 'Edit Product';
    if (pathname === '/products/add') return 'Add New Product';
    switch (pathname) {
      case '/dashboard': return 'Dashboard Overview';
      case '/products': return 'Product Inventory';
      case '/suppliers': return 'Supplier Management';
      case '/inventory': return 'Stock & Inventory Movement';
      case '/purchases': return 'Purchase Orders';
      case '/sales': return 'Sales & Invoicing';
      case '/analytics': return 'Inventory Analytics';
      case '/alerts': return 'Alerts & Notifications';
      case '/reports': return 'Reports & Exports';
      default: return 'Smart Inventory';
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      style={{
        height: 'var(--header-height)',
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 90,
        boxShadow: 'var(--shadow-xs)',
        transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
      }}
    >
      {/* Left: Mobile Toggle & Page Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onOpenMobileMenu}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'var(--neutral-700)',
            cursor: 'pointer',
            padding: '4px'
          }}
          aria-label="Open mobile navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {getPageTitle(location.pathname)}
          </h2>
        </div>
      </div>

      {/* Right: Quick Search, Theme Toggle, Notifications, Profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Global Search box */}
        <div className="search-input-wrapper" style={{ minWidth: '220px' }}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Quick search SKU / item..."
            className="form-control"
            style={{ fontSize: '0.8125rem', padding: '0.45rem 0.85rem 0.45rem 2.2rem' }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                navigate(`/products?search=${encodeURIComponent(e.target.value.trim())}`);
              }
            }}
          />
        </div>

        {/* Dark / Light Theme Toggle Switch */}
        <ThemeToggle />

        {/* Notifications Dropdown */}
        <div style={{ position: 'relative' }} ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              background: 'none',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--border-radius-sm)',
              padding: '0.45rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              transition: 'all var(--transition-fast)'
            }}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                width: '8px',
                height: '8px',
                backgroundColor: 'var(--danger-solid)',
                borderRadius: '50%'
              }}
            />
          </button>

          {showNotifications && (
            <div
              style={{
                position: 'absolute',
                top: '120%',
                right: 0,
                width: '320px',
                backgroundColor: 'var(--bg-surface-elevated)',
                borderRadius: 'var(--border-radius)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-color)',
                padding: '0.75rem',
                zIndex: 100,
                animation: 'slideUp 0.15s ease-out'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>Notifications</span>
                <Link to="/alerts" onClick={() => setShowNotifications(false)} style={{ fontSize: '0.75rem', color: 'var(--primary-500)', fontWeight: 500 }}>
                  View all
                </Link>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ padding: '0.5rem', backgroundColor: 'var(--danger-bg)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--danger-text)' }}>
                  <strong>Critical:</strong> Thermal Receipt Paper Roll stock has dropped to 2 units.
                </div>
                <div style={{ padding: '0.5rem', backgroundColor: 'var(--warning-bg)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--warning-text)' }}>
                  <strong>Warning:</strong> Wireless Optical Mouse M185 low stock (8 left).
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile dropdown */}
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: 'var(--border-radius-sm)'
            }}
          >
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"}
              alt={user?.name || 'User'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1px solid var(--neutral-300)'
              }}
            />
            <div style={{ textAlign: 'left', display: 'none', mdDisplay: 'block' }} className="user-text-info">
              <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)', display: 'block', lineHeight: 1.2 }}>
                {user?.name || 'Admin User'}
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block' }}>
                {user?.role || 'Administrator'}
              </span>
            </div>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
          </button>

          {showUserDropdown && (
            <div
              style={{
                position: 'absolute',
                top: '120%',
                right: 0,
                width: '200px',
                backgroundColor: 'var(--bg-surface-elevated)',
                borderRadius: 'var(--border-radius-sm)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-color)',
                padding: '0.5rem',
                zIndex: 100,
                animation: 'slideUp 0.15s ease-out'
              }}
            >
              <div style={{ padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.25rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name || 'Admin User'}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email || 'admin@example.com'}</div>
              </div>
              <button
                onClick={() => { setShowUserDropdown(false); navigate('/alerts'); }}
                className="btn-ghost"
                style={{ width: '100%', justifyContent: 'flex-start', padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}
              >
                <Bell size={15} /> System Alerts
              </button>
              <button
                onClick={() => { setShowUserDropdown(false); navigate('/reports'); }}
                className="btn-ghost"
                style={{ width: '100%', justifyContent: 'flex-start', padding: '0.5rem 0.75rem', fontSize: '0.8125rem' }}
              >
                <Settings size={15} /> System Reports
              </button>
              <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.25rem 0' }} />
              <button
                onClick={() => { setShowUserDropdown(false); logout(); }}
                className="btn-ghost"
                style={{ width: '100%', justifyContent: 'flex-start', padding: '0.5rem 0.75rem', fontSize: '0.8125rem', color: 'var(--danger-solid)' }}
              >
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
