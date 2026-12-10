import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';

export const InventoryChart = ({ healthy = 14, lowStock = 4, outOfStock = 3 }) => {
  const data = [
    { name: 'Healthy Stock', value: healthy, color: '#10b981' },
    { name: 'Low Stock', value: lowStock, color: '#f59e0b' },
    { name: 'Out of Stock', value: outOfStock, color: '#ef4444' }
  ];

  const total = healthy + lowStock + outOfStock;

  return (
    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <div>
          <h3 className="card-title">Inventory Health Status</h3>
          <p className="card-subtitle">Breakdown of product stock health</p>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%', height: 240, flex: 1 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={65}
              outerRadius={88}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: 'none',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '12px'
              }}
              formatter={(val, name) => [`${val} SKUs (${Math.round((val / (total || 1)) * 100)}%)`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none'
          }}
        >
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            {total}
          </span>
          <span style={{ fontSize: '0.7rem', color: 'var(--neutral-500)', display: 'block' }}>
            Total SKUs
          </span>
        </div>
      </div>

      {/* Legend summary badges */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--neutral-100)' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            Healthy
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#065f46' }}>{healthy}</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
            Low Stock
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#92400e' }}>{lowStock}</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--neutral-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
            Out of Stock
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#991b1b' }}>{outOfStock}</span>
        </div>
      </div>
    </div>
  );
};

export default InventoryChart;
