import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';

export const RevenueChart = ({ data }) => {
  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Revenue, Cost & Gross Profit Trend</h3>
          <p className="card-subtitle">Monthly financial trajectory and inventory profit margins</p>
        </div>
      </div>

      <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d0e1e1" />
            <XAxis
              dataKey="month"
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
                fontSize: '12px'
              }}
              formatter={(value) => [formatCurrency(value)]}
            />
            <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
            <Bar dataKey="revenue" name="Revenue" fill="#0d9488" radius={[4, 4, 0, 0]} />
            <Bar dataKey="cost" name="COGS (Cost)" fill="#7b9f9f" radius={[4, 4, 0, 0]} />
            <Bar dataKey="profit" name="Gross Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
