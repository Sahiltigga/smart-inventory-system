import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for persistent session
    const storedUser = localStorage.getItem('smart_inventory_user');
    const token = localStorage.getItem('smart_inventory_token');
    
    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse user session:', e);
        localStorage.removeItem('smart_inventory_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login verification (matches requirement: admin@example.com / admin123)
    if (email === 'admin@example.com' && password === 'admin123') {
      const mockUser = {
        id: 'usr-admin-1',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'Administrator',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
      };
      const mockToken = 'mock-jwt-token-smart-inventory-2026';

      localStorage.setItem('smart_inventory_user', JSON.stringify(mockUser));
      localStorage.setItem('smart_inventory_token', mockToken);
      setUser(mockUser);
      return { success: true, user: mockUser };
    } else {
      throw new Error('Invalid email or password. Use admin@example.com / admin123');
    }
  };

  const logout = () => {
    localStorage.removeItem('smart_inventory_user');
    localStorage.removeItem('smart_inventory_token');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
