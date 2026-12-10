import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';

export const SalesChart = ({ data }) => {
  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Sales Revenue Trend</h3>
          <p className="card-subtitle">Daily revenue performance over the last 7 days</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success-text)', backgroundColor: 'var(--success-bg)', padding: '3px 8px', borderRadius: '4px' }}>
            +18.4% this week
          </span>
        </div>
      </div>

      <div style={{ width: '100%', height: 280, marginTop: '1rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d0e1e1" />
            <XAxis
              dataKey="date"
              stroke="#527474"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#b0caca' }}
            />
            <YAxis
              stroke="#527474"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f1e1e',
                border: '1px solid #134e4a',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '12px',
                boxShadow: '0 4px 12px -1px rgba(0,0,0,0.15)'
              }}
              formatter={(value) => [formatCurrency(value), 'Revenue']}
              labelStyle={{ color: '#7b9f9f', marginBottom: '4px' }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#0d9488"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#salesGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
