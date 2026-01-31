import React, { useState, useEffect, useMemo } from 'react';
import api from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import { Search, Filter, Loader2, Plus, Info, Shield, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StorePage = () => {
    const { user, hasRole } = useAuth();
    const navigate = useNavigate();

    // State
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [selectedAsset, setSelectedAsset] = useState(null); // For modal/details

    // Derived state
    const categories = useMemo(() => {
        const assetList = Array.isArray(assets) ? assets : [];
        const cats = new Set(assetList.map(a => a.category).filter(Boolean));
        return ['All', ...Array.from(cats)];
    }, [assets]);

    const isAdminOrManager = hasRole('ADMIN') || hasRole('STORE_MANAGER');

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        setLoading(true);
        try {
            // Future improvement: If user is manager, default to their org unit?
            // For now, fetch all public assets or let backend handle scoping if needed
            const data = await api.get('/assets');
            setAssets(data);
        } catch (error) {
            console.error("Failed to fetch assets", error);
        } finally {
            setLoading(false);
        }
    };

    const handleRequest = (asset) => {
        // Navigate to request page or open modal
        // For now, let's assume we navigate to a request form with pre-filled asset
        const isStudent = hasRole('STUDENT');
        const route = isStudent ? '/student/request' : '/faculty/request';
        navigate(`${route}?assetId=${asset.id}&assetName=${encodeURIComponent(asset.name)}`);
    };

    const filteredAssets = useMemo(() => {
        const assetList = Array.isArray(assets) ? assets : [];
        return assetList.filter(asset => {
            const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (asset.description && asset.description.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesStatus = statusFilter === 'All' || asset.status === statusFilter;
            const matchesCategory = categoryFilter === 'All' || asset.category === categoryFilter;

            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [assets, searchTerm, statusFilter, categoryFilter]);

    const getStatusColor = (status) => {
        switch (status?.toUpperCase()) {
            case 'AVAILABLE': return 'bg-green-100 text-green-800 border-green-200';
            case 'IN_USE': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'MAINTENANCE': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'BROKEN': return 'bg-red-100 text-red-800 border-red-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center">
                        <ShoppingBag className="mr-2 h-6 w-6 text-primary-600" />
                        Store Inventory
                    </h1>
                    <p className="text-slate-500 mt-1">Browse available equipment and assets.</p>
                </div>
                {isAdminOrManager && (
                    <button className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Asset
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search assets..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <select
                            className="pl-10 pr-8 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none appearance-none bg-white"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <select
                        className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="AVAILABLE">Available</option>
                        <option value="IN_USE">In Use</option>
                        <option value="MAINTENANCE">Maintenance</option>
                        <option value="BROKEN">Broken</option>
                    </select>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAssets.map(asset => (
                    <div key={asset.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                        <div className="p-5 flex-1">
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-xs font-semibold text-primary-700 bg-primary-50 px-2 py-1 rounded">
                                    {asset.category || 'General'}
                                </span>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full border ${getStatusColor(asset.status)}`}>
                                    {asset.status}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mb-1">{asset.name}</h3>
                            <p className="text-sm text-slate-500 line-clamp-2 min-h-[2.5em]">
                                {asset.description || 'No description available.'}
                            </p>

                            {/* Quantity and Department Info */}
                            <div className="mt-3 flex justify-between items-center text-xs">
                                {asset.organizationalUnitName && (
                                    <p className="text-slate-400 flex items-center">
                                        <Shield className="h-3 w-3 mr-1" />
                                        {asset.organizationalUnitName}
                                    </p>
                                )}
                                <p className="font-semibold text-slate-700 bg-slate-100 px-2 py-1 rounded">
                                    Qty: {asset.quantity !== undefined ? asset.quantity : 'N/A'}
                                </p>
                            </div>

                            {/* Privacy-aware Assignee View */}
                            {asset.status === 'IN_USE' && (
                                <div className="mt-3 text-xs">
                                    {isAdminOrManager ? (
                                        <p className="text-slate-600">
                                            <span className="font-semibold">Held by:</span> {asset.assigneeName || 'Unknown User'}
                                        </p>
                                    ) : (
                                        <p className="text-slate-400 italic">Currently unavailable</p>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                            {isAdminOrManager ? (
                                <button className="text-sm font-medium text-primary-600 hover:text-primary-700">
                                    Manage
                                </button>
                            ) : (
                                // Student/Staff Actions
                                (asset.status === 'AVAILABLE' || asset.status === 'ACTIVE') && asset.quantity > 0 ? (
                                    <button
                                        onClick={() => handleRequest(asset)}
                                        className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                                    >
                                        Request Item
                                    </button>
                                ) : (
                                    <button disabled className="w-full py-2 bg-slate-200 text-slate-400 rounded-lg cursor-not-allowed text-sm font-medium">
                                        {asset.quantity === 0 ? 'Out of Stock' : 'Unavailable'}
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {filteredAssets.length === 0 && (
                <div className="text-center py-12">
                    <div className="bg-slate-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No assets found</h3>
                    <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default StorePage;
