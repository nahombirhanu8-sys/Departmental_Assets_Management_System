import React, { useState, useEffect } from 'react';
import styles from './Assets.module.css';
import { Search, Filter, Plus, MoreHorizontal, X, Box, FileText } from 'lucide-react';
import { assetService } from '../../../services/assetService';
import { organizationService } from '../../../services/organizationService';
import { useApi, useAsyncApi } from '../../../hooks/useApi';

const RequestStockModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle the API call
        onClose();
        alert("Stock request submitted successfully!");
    };

    return (
        <div className={styles.backdrop}>
            <div className={styles.modal}>
                <div className={styles.modalHeader}>
                    <h2 className={styles.modalTitle}>Request New Asset</h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div>
                        <label className={styles.label}>Item Name</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Printer Paper, HDMI Cables"
                            className={styles.input}
                        />
                    </div>

                    <div>
                        <label className={styles.label}>Quantity</label>
                        <input
                            required
                            type="number"
                            min="1"
                            placeholder="e.g. 10"
                            className={styles.input}
                        />
                    </div>

                    <div>
                        <label className={styles.label}>Priority</label>
                        <select className={styles.input}>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Urgent">Urgent</option>
                        </select>
                    </div>

                    <div>
                        <label className={styles.label}>Reason</label>
                        <textarea
                            rows="3"
                            placeholder="Why is this needed?"
                            className={styles.input}
                        ></textarea>
                    </div>
                    <button type="submit" className={styles.btnPurple}>
                        Submit Request
                    </button>
                </form>
            </div>
        </div>
    );
};

const INITIAL_FORM = {
    name: '',
    type: '',
    organizationalUnitId: '',
    status: 'ACTIVE',
    value: '',
    description: ''
};

const STATUS_OPTIONS = ['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'DISPOSED'];

const AssetModal = ({ isOpen, onClose, onAdd, departments = [], submitting }) => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [submitError, setSubmitError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    if (!isOpen) return null;

    const validate = () => {
        const err = {};
        const n = (formData.name || '').trim();
        if (!n) err.name = 'Asset name is required';
        else if (n.length < 2 || n.length > 100) err.name = 'Asset name must be between 2 and 100 characters';
        const desc = (formData.description || '').trim();
        if (desc.length > 500) err.description = 'Description cannot exceed 500 characters';
        if (!(formData.type || '').trim()) err.type = 'Asset type is required';
        const v = parseFloat(formData.value);
        if (Number.isNaN(v) || v <= 0) err.value = 'Asset value must be greater than 0';
        if (!STATUS_OPTIONS.includes(formData.status)) err.status = 'Status must be one of: ACTIVE, INACTIVE, MAINTENANCE, DISPOSED';
        const ouId = formData.organizationalUnitId === '' ? null : parseInt(formData.organizationalUnitId, 10);
        if (ouId == null || !Number.isInteger(ouId) || ouId < 1) err.organizationalUnitId = 'Organizational unit is required';
        setFieldErrors(err);
        return Object.keys(err).length === 0;
    };

    const resetForm = () => {
        setFormData(INITIAL_FORM);
        setSubmitError('');
        setFieldErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');
        setFieldErrors({});
        if (!validate()) return;

        const name = formData.name.trim();
        const description = (formData.description || '').trim();
        const type = formData.type.trim();
        const value = parseFloat(formData.value);
        const organizationalUnitId = parseInt(formData.organizationalUnitId, 10);

        const payload = {
            name,
            description: description || undefined,
            type,
            value,
            status: formData.status,
            organizationalUnitId
        };

        try {
            await onAdd(payload);
            onClose();
            resetForm();
        } catch (err) {
            setSubmitError(err.message || 'Failed to create asset.');
            setFieldErrors(err.fieldErrors || {});
        }
    };

    return (
        <div className={styles.backdrop}>
            <div className={styles.modal}>
                <div className={styles.modalHeader}>
                    <h2 className={styles.modalTitle}>Add New Asset</h2>
                    <button type="button" onClick={() => { onClose(); resetForm(); }} className={styles.closeBtn}>
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    {(submitError || (fieldErrors && Object.keys(fieldErrors).length > 0)) && (
                        <div className={styles.formError}>
                            {submitError && <div>{submitError}</div>}
                            {fieldErrors && Object.keys(fieldErrors).length > 0 && Object.entries(fieldErrors).map(([k, v]) => (
                                <div key={k}>{v}</div>
                            ))}
                        </div>
                    )}

                    <div>
                        <label className={styles.label}>Asset Name <span style={{ color: '#dc2626' }}>*</span></label>
                        <input
                            type="text"
                            placeholder="e.g. Laptop Dell XPS 13"
                            className={styles.input}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            minLength={2}
                            maxLength={100}
                            aria-invalid={!!fieldErrors.name}
                        />
                        {fieldErrors.name && <div className={styles.fieldError}>{fieldErrors.name}</div>}
                    </div>

                    <div>
                        <label className={styles.label}>Type <span style={{ color: '#dc2626' }}>*</span></label>
                        <input
                            type="text"
                            placeholder="e.g. ELECTRONICS"
                            className={styles.input}
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            aria-invalid={!!fieldErrors.type}
                        />
                        {fieldErrors.type && <div className={styles.fieldError}>{fieldErrors.type}</div>}
                    </div>

                    <div>
                        <label className={styles.label}>Organizational Unit <span style={{ color: '#dc2626' }}>*</span></label>
                        <select
                            className={styles.input}
                            value={formData.organizationalUnitId}
                            onChange={(e) => setFormData({ ...formData, organizationalUnitId: e.target.value })}
                            aria-invalid={!!fieldErrors.organizationalUnitId}
                        >
                            <option value="">Select unit</option>
                            {departments.map(d => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                        {fieldErrors.organizationalUnitId && <div className={styles.fieldError}>{fieldErrors.organizationalUnitId}</div>}
                    </div>

                    <div>
                        <label className={styles.label}>Value ($) <span style={{ color: '#dc2626' }}>*</span></label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            placeholder="e.g. 1299.99"
                            className={styles.input}
                            value={formData.value}
                            onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                            aria-invalid={!!fieldErrors.value}
                        />
                        {fieldErrors.value && <div className={styles.fieldError}>{fieldErrors.value}</div>}
                    </div>

                    <div>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.input}
                            rows="2"
                            placeholder="e.g. High-performance laptop for development work"
                            maxLength={500}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            aria-invalid={!!fieldErrors.description}
                        />
                        {fieldErrors.description && <div className={styles.fieldError}>{fieldErrors.description}</div>}
                    </div>

                    <div>
                        <label className={styles.label}>Status <span style={{ color: '#dc2626' }}>*</span></label>
                        <select
                            className={styles.input}
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            aria-invalid={!!fieldErrors.status}
                        >
                            {STATUS_OPTIONS.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                        {fieldErrors.status && <div className={styles.fieldError}>{fieldErrors.status}</div>}
                    </div>

                    <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                        {submitting ? 'Adding...' : 'Add Asset'}
                    </button>
                </form>
            </div>
        </div>
    );
};

const Assets = () => {
    // API hooks
    const { data: apiAssets, loading: assetsLoading, error: assetsError, refetch: refetchAssets } = useApi(assetService.getAllAssets);
    const { data: apiDepartments, loading: deptLoading } = useApi(organizationService.getAllUnits);
    const { execute: createAsset, loading: createLoading } = useAsyncApi();

    // Local state
    const [assets, setAssets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [deptFilter, setDeptFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

    // Use API data when available, fallback to mock data
    const displayAssets = apiAssets || assets;
    const displayDepartments = apiDepartments || [];

    useEffect(() => {
        // Update local assets when API data is available
        if (apiAssets) {
            setAssets(apiAssets);
        }
    }, [apiAssets]);

    const handleAddAsset = async (payload) => {
        const body = {
            name: payload.name,
            type: payload.type,
            status: payload.status,
            value: Number(payload.value),
            organizationalUnitId: Number(payload.organizationalUnitId)
        };
        if (payload.description != null && String(payload.description).trim() !== '') {
            body.description = String(payload.description).trim();
        }

        try {
            const createdAsset = await createAsset(() => assetService.createAsset(body));
            setAssets(prev => [createdAsset, ...prev]);
            refetchAssets();
        } catch (err) {
            console.error('Failed to create asset:', err);
            const data = err.response?.data;
            const fieldErrors = data?.fieldErrors || {};
            const message = data?.message || err.message || 'Failed to create asset.';
            throw { fieldErrors, message };
        }
    };

    const filteredAssets = displayAssets.filter(asset => {
        const matchesSearch = (asset.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            asset.type?.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesStatus = statusFilter === 'All' || asset.status === statusFilter;
        // Check both department ID and name if possible, or just name
        const matchesDept = deptFilter === 'All' ||
            asset.department === deptFilter ||
            asset.organizationalUnitName === deptFilter;
        return matchesSearch && matchesStatus && matchesDept;
    });

    const calculateCountdown = (returnDate) => {
        if (!returnDate) return null;
        const now = new Date();
        const end = new Date(returnDate);
        const diff = end - now;

        if (diff <= 0) return "Overdue";

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        if (days > 0) return `${days}d ${hours}h left`;
        return `${hours}h left`;
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'ACTIVE': return 'status-Available';
            case 'IN_USE': return 'status-In-Use';
            case 'DISPOSED': return 'status-Broken';
            case 'MAINTENANCE': return 'status-Maintenance';
            default: return 'status-Default';
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.pageTitle}>Assets Management</h1>
                    <p className={styles.pageSubtitle}>
                        Total Assets: {displayAssets.length}
                        {assetsLoading && " (Loading...)"}
                        {assetsError && " (Error loading from server)"}
                    </p>
                </div>
                <div className={styles.actions}>
                    <button onClick={() => setIsRequestModalOpen(true)} className={styles.btnPurple}>
                        <FileText size={20} />
                        <span>Request Asset</span>
                    </button>
                    <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary} disabled={createLoading}>
                        <Plus size={20} />
                        <span>{createLoading ? 'Adding...' : 'Add New Asset'}</span>
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} size={20} />
                    <input type="text" placeholder="Search assets..." className={styles.input} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>

                <div className={styles.filterRow}>
                    <div className={styles.filterItem}>
                        <Filter size={20} className={styles.icon} />
                        <select className={styles.input} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="All">All Status</option>
                            <option value="ACTIVE">Active</option>
                            <option value="MAINTENANCE">Maintenance</option>
                            <option value="DISPOSED">Disposed</option>
                        </select>
                    </div>

                    <div className={styles.filterItem}>
                        <Box size={20} className={styles.icon} />
                        <select className={styles.input} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
                            <option value="All">All Organizations</option>
                            {displayDepartments.map(d => (
                                <option key={d.id} value={d.name}>{d.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className={styles.tableWrapper}>
                <div className={styles.tableScroll}>
                    <table className={styles.table}>
                        <thead className={styles.thead}>
                            <tr>
                                <th className={styles.th}>Asset Name</th>
                                <th className={styles.th}>Category</th>
                                <th className={styles.th}>Department</th>
                                <th className={styles.th}>Status</th>
                                <th className={styles.th}>Assignee</th>
                                <th className={styles.th} style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAssets.map((asset) => (
                                <tr key={asset.id} className={styles.rowHover}>
                                    <td className={styles.td} style={{ fontWeight: 700, color: '#111827' }}>{asset.name}</td>
                                    <td className={styles.td} style={{ color: '#4b5563' }}>{asset.type || asset.category}</td>
                                    <td className={styles.td} style={{ color: '#4b5563' }}>{asset.organizationalUnitName || asset.department}</td>
                                    <td className={styles.td}>
                                        {(() => {
                                            const statusClass = getStatusColor(asset.status);
                                            return (
                                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                                    <span className={`${styles.badge} ${styles[statusClass]}`}>
                                                        {asset.status}
                                                    </span>
                                                    {asset.status === 'IN_USE' && asset.returnDate && (
                                                        <span style={{ fontSize: '0.75rem', color: '#dc2626', marginTop: '0.25rem', fontWeight: 600 }}>
                                                            {calculateCountdown(asset.returnDate)}
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })()}
                                    </td>
                                    <td className={styles.td} style={{ color: '#4b5563', whiteSpace: 'nowrap' }}>{asset.assignee || '-'}</td>
                                    <td className={styles.td} style={{ textAlign: 'right' }}>
                                        <button style={{ color: '#9ca3af', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredAssets.length === 0 && (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
                        No assets found matching your criteria.
                    </div>
                )}
            </div>

            <AssetModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddAsset}
                departments={displayDepartments}
                submitting={createLoading}
            />

            <RequestStockModal
                isOpen={isRequestModalOpen}
                onClose={() => setIsRequestModalOpen(false)}
            />
        </div>
    );
};

export default Assets;
