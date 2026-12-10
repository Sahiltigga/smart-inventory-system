import React, { useState } from 'react';
import {
  FileText,
  Download,
  Eye,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Boxes,
  Users,
  BarChart2
} from 'lucide-react';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';

export const Reports = () => {
  const [downloadingReport, setDownloadingReport] = useState(null);
  const [previewReport, setPreviewReport] = useState(null);
  const [downloadSuccess, setDownloadSuccess] = useState(null);

  const reportTypes = [
    {
      id: 'sales_summary',
      title: 'Sales & Revenue Summary Report',
      description: 'Comprehensive analysis of daily transactions, gross margins, payment channels, and client orders.',
      icon: TrendingUp,
      period: 'Monthly / FY 2026',
      format: 'PDF, CSV, XLSX',
      recordsCount: '340 Invoices'
    },
    {
      id: 'inventory_valuation',
      title: 'Master Inventory Valuation & Stock Ledger',
      description: 'Detailed SKU-level breakdown of current stock, unit values, holding cost, and reorder levels.',
      icon: Boxes,
      period: 'Live Snapshot',
      format: 'PDF, CSV',
      recordsCount: '248 SKUs'
    },
    {
      id: 'product_performance',
      title: 'Product Velocity & ABC Classification',
      description: 'Categorization of Fast-Moving, Slow-Moving, and Non-Moving (FSN) goods with profit contribution.',
      icon: BarChart2,
      period: 'Quarterly',
      format: 'PDF, XLSX',
      recordsCount: '21 Categories'
    },
    {
      id: 'supplier_procurement',
      title: 'Supplier Performance & Procurement Audit',
      description: 'Vendor fulfillment ratings, purchase order lead times, pricing trends, and delivery SLA logs.',
      icon: Users,
      period: 'Year-to-Date',
      format: 'PDF, CSV',
      recordsCount: '10 Registered Vendors'
    }
  ];

  const handleDownload = (report) => {
    setDownloadingReport(report.id);
    // Simulate generation and download
    setTimeout(() => {
      setDownloadingReport(null);
      setDownloadSuccess(`Generated and downloaded "${report.title}" (CSV/Excel exported).`);
      setTimeout(() => setDownloadSuccess(null), 4000);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Toast Notification */}
      {downloadSuccess && (
        <div className="toast toast-success" style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 999 }}>
          <CheckCircle2 size={18} style={{ color: 'var(--success-solid)' }} />
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--neutral-900)' }}>
            Enterprise Reports & Data Export
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--neutral-500)', marginTop: '2px' }}>
            Generate executive compliance summaries, audit exports, and analytics dossiers for stakeholders
          </p>
        </div>
      </div>

      {/* Report Grid Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {reportTypes.map((rep) => {
          const Icon = rep.icon;
          const isDownloading = downloadingReport === rep.id;

          return (
            <div
              key={rep.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1.5rem'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--primary-50)',
                      color: 'var(--primary-600)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--neutral-900)' }}>
                      {rep.title}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--neutral-400)' }}>
                      {rep.period} • {rep.recordsCount}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-600)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {rep.description}
                </p>

                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--neutral-500)', marginBottom: '1.25rem' }}>
                  <span>Supported formats:</span>
                  <strong style={{ color: 'var(--neutral-700)' }}>{rep.format}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--neutral-100)' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Eye}
                  style={{ flex: 1 }}
                  onClick={() => setPreviewReport(rep)}
                >
                  View Preview
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  icon={Download}
                  style={{ flex: 1 }}
                  loading={isDownloading}
                  onClick={() => handleDownload(rep)}
                >
                  Download
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Preview Modal */}
      {previewReport && (
        <Modal
          isOpen={!!previewReport}
          onClose={() => setPreviewReport(null)}
          title={`Report Preview: ${previewReport.title}`}
          subtitle={`Timeframe: ${previewReport.period} • Sample generated dataset`}
          maxWidth="640px"
        >
          <div className="modal-body">
            <div style={{ backgroundColor: 'var(--neutral-50)', padding: '1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.8125rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                <div><strong>System:</strong> Smart Inventory Analytics Suite</div>
                <div><strong>Generated Date:</strong> {new Date().toLocaleDateString('en-IN')}</div>
                <div><strong>Export Engine:</strong> Python Pandas / Node ETL</div>
                <div><strong>Status:</strong> Validated & Audited</div>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-700)', lineHeight: 1.5, marginBottom: '1rem' }}>
              {previewReport.description}
            </p>

            <div style={{ border: '1px solid var(--neutral-200)', borderRadius: '6px', overflow: 'hidden', fontSize: '0.8rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: 'var(--neutral-100)' }}>
                  <tr>
                    <th style={{ padding: '8px' }}>Metric</th>
                    <th style={{ padding: '8px' }}>Current Period</th>
                    <th style={{ padding: '8px' }}>Variance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>Total Volume</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>10,420 units</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee', color: 'green' }}>+5.4%</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>Realized Revenue</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>₹3,74,945</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee', color: 'green' }}>+18.4%</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>Stockout Incidents</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee' }}>3 SKUs</td>
                    <td style={{ padding: '8px', borderTop: '1px solid #eee', color: 'green' }}>-1.2%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="modal-footer">
            <Button variant="secondary" onClick={() => setPreviewReport(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              icon={Download}
              onClick={() => {
                const rep = previewReport;
                setPreviewReport(null);
                handleDownload(rep);
              }}
            >
              Export CSV / PDF
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Reports;
