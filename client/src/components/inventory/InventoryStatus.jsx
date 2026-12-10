import React from 'react';
import { Boxes, CheckCircle2, AlertTriangle, XCircle, DollarSign } from 'lucide-react';
import StatCard from '../dashboard/StatCard';
import { formatNumber, formatCurrency } from '../../utils/formatCurrency';

export const InventoryStatus = ({ summary }) => {
  if (!summary) return null;

  return (
    <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
      <StatCard
        title="Total Inventory Units"
        value={formatNumber(summary.totalStock)}
        icon={Boxes}
        subtitle={`${summary.totalProducts} Total Registered SKUs`}
      />
      <StatCard
        title="Healthy Stock SKUs"
        value={summary.healthyCount}
        icon={CheckCircle2}
        trend={`+${summary.healthyPercent}%`}
        trendLabel="of catalog"
        variant="success"
      />
      <StatCard
        title="Low Stock Items"
        value={summary.lowStockCount}
        icon={AlertTriangle}
        trend={`${summary.lowStockPercent}%`}
        trendLabel="needs reorder"
        variant="warning"
      />
      <StatCard
        title="Out of Stock Items"
        value={summary.outOfStockCount}
        icon={XCircle}
        trend={`${summary.outOfStockPercent}%`}
        trendLabel="critical backorder"
        variant="danger"
      />
    </div>
  );
};

export default InventoryStatus;
