import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Boxes, Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { APP_NAME, APP_TAGLINE } from '../utils/constants';
import Button from '../components/common/Button';
import ThemeToggle from '../components/common/ThemeToggle';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail('admin@example.com');
    setPassword('admin123');
    setError('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-body)',
        backgroundImage: 'radial-gradient(at 0% 0%, rgba(20, 184, 166, 0.12) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(6, 182, 212, 0.1) 0px, transparent 50%), radial-gradient(at 50% 50%, rgba(13, 148, 136, 0.06) 0px, transparent 60%)',
        padding: '1.5rem',
        position: 'relative'
      }}
    >
      {/* Floating Theme Switcher */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          zIndex: 10
        }}
      >
        <ThemeToggle variant="pill" />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          maxWidth: '920px',
          width: '100%',
          backgroundColor: 'var(--bg-surface)',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
          transition: 'background-color var(--transition-normal), border-color var(--transition-normal)'
        }}
      >
        {/* Left Branding Side */}
        <div
          style={{
            backgroundColor: '#0f1e1e',
            color: '#ffffff',
            padding: '3rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--primary-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}
              >
                <Boxes size={24} />
              </div>
              <div>
                <h1 style={{ fontSize: '1.25rem', color: '#ffffff', fontWeight: 700 }}>{APP_NAME}</h1>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-400)', fontWeight: 600 }}>MCA Enterprise Project</span>
              </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', color: '#ffffff', fontWeight: 600, lineHeight: 1.3, marginBottom: '1rem' }}>
              Intelligent Inventory Analytics & Real-Time Stock Optimization.
            </h2>
            <p style={{ color: '#b0caca', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              {APP_TAGLINE}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.85rem', color: '#e5efef' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--success-solid)' }} /> Real-time stock movement & automated ledger
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.85rem', color: '#e5efef' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--success-solid)' }} /> Predictive demand & economic reorder alerts
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.85rem', color: '#e5efef' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--success-solid)' }} /> Multi-channel sales & supplier performance analytics
              </div>
            </div>
          </div>

          <div style={{ paddingTop: '2rem', borderTop: '1px solid #192d2d', fontSize: '0.78rem', color: '#7b9f9f' }}>
            Designed for Small & Medium Businesses • MERN + Python Analytics Ready
          </div>
        </div>

        {/* Right Form Side */}
        <div style={{ padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: 'var(--bg-surface)' }}>
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Sign in to Dashboard
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Enter your administrative credentials to continue
            </p>
          </div>

          {error && (
            <div
              style={{
                backgroundColor: 'var(--danger-bg)',
                border: '1px solid var(--danger-border)',
                color: 'var(--danger-text)',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--border-radius-sm)',
                fontSize: '0.85rem',
                marginBottom: '1.25rem'
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label required">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={16}
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="form-control"
                  style={{ paddingLeft: '2.4rem' }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label required">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-control"
                  style={{ paddingLeft: '2.4rem' }}
                  required
                />
              </div>
            </div>

            {/* Quick Demo Credentials Info Card */}
            <div
              style={{
                backgroundColor: 'var(--primary-50)',
                border: '1px solid var(--primary-200)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '0.75rem',
                marginBottom: '1.25rem',
                fontSize: '0.8rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Demo Credentials:</strong>
                <div style={{ color: 'var(--primary-500)', marginTop: '2px', fontWeight: 500 }}>
                  admin@example.com / admin123
                </div>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--primary-300)',
                  color: 'var(--primary-500)',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Auto-fill
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              style={{ width: '100%' }}
              icon={ArrowRight}
            >
              Sign In to System
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
