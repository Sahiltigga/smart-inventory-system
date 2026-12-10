import React, { useState, useEffect } from 'react';
import { Plus, Search, Users, LayoutGrid, List } from 'lucide-react';
import supplierService from '../services/supplierService';
import SupplierTable from '../components/suppliers/SupplierTable';
import SupplierCard from '../components/suppliers/SupplierCard';
import SupplierForm from '../components/suppliers/SupplierForm';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';

export const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('table');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [supplierToDelete, setSupplierToDelete] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const data = await supplierService.getAll();
      setSuppliers(data);
    } catch (err) {
      console.error('Failed to load suppliers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleSaveSupplier = async (formData) => {
    try {
      setSaving(true);
      if (editingSupplier) {
        await supplierService.update(editingSupplier.id, formData);
      } else {
        await supplierService.create(formData);
      }
      setIsModalOpen(false);
      setEditingSupplier(null);
      await fetchSuppliers();
    } catch (err) {
      console.error('Error saving supplier:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!supplierToDelete) return;
    try {
      setSaving(true);
      await supplierService.delete(supplierToDelete.id);
      setSupplierToDelete(null);
      await fetchSuppliers();
    } catch (err) {
      console.error('Error deleting supplier:', err);
    } finally {
      setSaving(false);
    }
  };

  const filteredSuppliers = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.contact.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase()) ||
    (s.address && s.address.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header Toolbar */}
      <div className="toolbar-header">
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Supplier Directory
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Manage vendor relationships, procurement contacts, and vendor performance ({filteredSuppliers.length} active vendors)
          </p>
        </div>

        <div className="toolbar-actions">
          <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '6px 10px',
                border: 'none',
                background: viewMode === 'table' ? 'var(--neutral-200)' : 'var(--bg-surface)',
                cursor: 'pointer',
                color: viewMode === 'table' ? 'var(--text-primary)' : 'var(--text-muted)'
              }}
              title="Table view"
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '6px 10px',
                border: 'none',
                background: viewMode === 'grid' ? 'var(--neutral-200)' : 'var(--bg-surface)',
                cursor: 'pointer',
                color: viewMode === 'grid' ? 'var(--text-primary)' : 'var(--text-muted)'
              }}
              title="Grid card view"
            >
              <LayoutGrid size={16} />
            </button>
          </div>

          <Button
            variant="primary"
            icon={Plus}
            onClick={() => {
              setEditingSupplier(null);
              setIsModalOpen(true);
            }}
          >
            Add Supplier
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="card" style={{ padding: '1rem' }}>
        <div className="search-input-wrapper" style={{ width: '100%', maxWidth: '400px' }}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search suppliers by name, contact, email or city..."
            className="form-control"
          />
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <Loading message="Loading supplier records..." minHeight="300px" />
      ) : filteredSuppliers.length === 0 ? (
        <EmptyState
          title="No suppliers found"
          description="Try modifying your search term or register a new vendor."
          actionLabel="Add First Supplier"
          onAction={() => {
            setEditingSupplier(null);
            setIsModalOpen(true);
          }}
        />
      ) : viewMode === 'table' ? (
        <SupplierTable
          suppliers={filteredSuppliers}
          onEdit={(s) => {
            setEditingSupplier(s);
            setIsModalOpen(true);
          }}
          onDelete={(s) => setSupplierToDelete(s)}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {filteredSuppliers.map((s) => (
            <SupplierCard
              key={s.id}
              supplier={s}
              onEdit={(sup) => {
                setEditingSupplier(sup);
                setIsModalOpen(true);
              }}
              onDelete={(sup) => setSupplierToDelete(sup)}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Supplier Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSupplier(null);
        }}
        title={editingSupplier ? `Edit Supplier: ${editingSupplier.name}` : 'Add New Supplier'}
        subtitle="Manage contact details and procurement vendor profile"
      >
        <div className="modal-body">
          <SupplierForm
            initialData={editingSupplier || {}}
            onSubmit={handleSaveSupplier}
            onCancel={() => {
              setIsModalOpen(false);
              setEditingSupplier(null);
            }}
            loading={saving}
          />
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!supplierToDelete}
        onClose={() => setSupplierToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Supplier"
        message={`Are you sure you want to remove "${supplierToDelete?.name}"? Existing purchase order history will remain archived.`}
        confirmLabel="Delete Supplier"
        loading={saving}
      />
    </div>
  );
};

export default Suppliers;
