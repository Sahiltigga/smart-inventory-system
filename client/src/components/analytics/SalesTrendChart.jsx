import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export const SalesTrendChart = ({ data }) => {
  return (
    <div className="card" style={{ height: '100%' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Order Volume & Units Sold</h3>
          <p className="card-subtitle">Daily customer transaction and dispatch count</p>
        </div>
      </div>

      <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d0e1e1" />
            <XAxis
              dataKey="date"
              stroke="#527474"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#b0caca' }}
            />
            <YAxis
              yAxisId="left"
              stroke="#527474"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#527474"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f1e1e',
                border: '1px solid #134e4a',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '12px'
              }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="units"
              name="Units Sold"
              stroke="#0d9488"
              strokeWidth={2.5}
              dot={{ r: 4 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="orders"
              name="Completed Orders"
              stroke="#0284c7"
              strokeWidth={2.5}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesTrendChart;
