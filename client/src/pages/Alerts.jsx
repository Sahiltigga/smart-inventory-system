import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  AlertTriangle,
  AlertOctagon,
  Info,
  CheckCircle2,
  Filter,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import analyticsService from '../services/analyticsService';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import { formatDate } from '../utils/formatDate';

export const Alerts = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('All');

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        setLoading(true);
        const list = await analyticsService.getAlerts();
        setAlerts(list);
      } catch (err) {
        console.error('Failed to load alerts:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAlerts();
  }, []);

  const handleActionClick = (alert) => {
    if (alert.action === 'Reorder') {
      navigate('/purchases');
    } else if (alert.action === 'View Analytics' || alert.action === 'Review Forecast') {
      navigate('/analytics');
    } else if (alert.action === 'Contact Supplier') {
      navigate('/suppliers');
    }
  };

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
  };

  const filteredAlerts = alerts.filter(a => {
    if (selectedFilter === 'All') return true;
    return a.type === selectedFilter;
  });

  const getAlertIcon = (type) => {
    switch (type) {
      case 'Critical':
        return <AlertOctagon size={20} style={{ color: 'var(--danger-solid)' }} />;
      case 'Warning':
        return <AlertTriangle size={20} style={{ color: 'var(--warning-solid)' }} />;
      case 'Information':
      default:
        return <Info size={20} style={{ color: 'var(--info-solid)' }} />;
    }
  };

  const getAlertBg = (type) => {
    switch (type) {
      case 'Critical':
        return 'var(--danger-bg)';
      case 'Warning':
        return 'var(--warning-bg)';
      case 'Information':
      default:
        return 'var(--info-bg)';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            System Alerts & Threshold Center
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Real-time proactive notifications for stockout risks, dormant inventory, and procurement delays
          </p>
        </div>

        <div className="toolbar-actions">
          <Button
            variant="secondary"
            size="sm"
            icon={CheckCircle2}
            onClick={markAllAsRead}
          >
            Mark All as Read
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="card" style={{ padding: '0.75rem 1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {['All', 'Critical', 'Warning', 'Information'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px solid',
                borderColor: selectedFilter === filter ? 'var(--primary-600)' : 'var(--border-color)',
                backgroundColor: selectedFilter === filter ? 'var(--primary-50)' : 'var(--bg-surface)',
                color: selectedFilter === filter ? 'var(--primary-500)' : 'var(--text-secondary)',
                fontSize: '0.8125rem',
                fontWeight: selectedFilter === filter ? 600 : 500,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              {filter} Alerts
            </button>
          ))}
        </div>
      </div>

      {/* Alert Feed */}
      {loading ? (
        <Loading message="Loading system notifications..." minHeight="300px" />
      ) : filteredAlerts.length === 0 ? (
        <EmptyState
          title="No alerts in this category"
          description="Everything in your warehouse inventory is running smoothly."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className="card"
              style={{
                padding: '1.25rem',
                borderLeft: `4px solid ${
                  alert.type === 'Critical'
                    ? 'var(--danger-solid)'
                    : alert.type === 'Warning'
                    ? 'var(--warning-solid)'
                    : 'var(--info-solid)'
                }`,
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                backgroundColor: alert.isRead ? 'var(--card-bg)' : 'var(--bg-surface-subtle)',
                transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: getAlertBg(alert.type),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {getAlertIcon(alert.type)}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {alert.title}
                    </h4>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: '4px',
                        backgroundColor: getAlertBg(alert.type),
                        color: alert.type === 'Critical' ? 'var(--danger-text)' : alert.type === 'Warning' ? 'var(--warning-text)' : 'var(--info-text)'
                      }}
                    >
                      {alert.type}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.5rem' }}>
                    {alert.message}
                  </p>

                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Triggered: {formatDate(alert.timestamp, true)}
                  </span>
                </div>
              </div>

              <div style={{ flexShrink: 0 }}>
                <Button
                  size="sm"
                  variant={alert.type === 'Critical' ? 'danger' : 'secondary'}
                  icon={alert.action === 'Reorder' ? ShoppingBag : ExternalLink}
                  onClick={() => handleActionClick(alert)}
                >
                  {alert.action}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;
