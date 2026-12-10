import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';

export const CategoryChart = ({ data }) => {
  const colors = ['#0d9488', '#06b6d4', '#14b8a6', '#0284c7', '#2dd4bf', '#5eead4'];

  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Sales by Category</h3>
          <p className="card-subtitle">Revenue distribution across inventory categories</p>
        </div>
      </div>

      <div style={{ width: '100%', height: 280, marginTop: '1rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d0e1e1" />
            <XAxis
              dataKey="category"
              stroke="#527474"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#b0caca' }}
            />
            <YAxis
              stroke="#527474"
              fontSize={11}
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
            <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
              {data && data.map((entry, index) => (
                <Cell key={`bar-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CategoryChart;
