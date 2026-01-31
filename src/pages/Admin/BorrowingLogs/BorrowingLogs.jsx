import React, { useState, useEffect } from 'react';
import styles from './BorrowingLogs.module.css';
import { ClipboardList, ArrowUpRight, ArrowDownLeft, Search, Filter, Loader2 } from 'lucide-react';
import api from '../../../api/api';
import { formatEthiopianDate } from '../../../utils/dateUtils';

const BorrowingLogs = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                // Admin endpoint to get all requests
                // TODO: Ensure this endpoint exists or use /requests/all or similar
                const data = await api.get('/requests/all');
                setLogs(data);
            } catch (err) {
                console.error("Failed to fetch logs:", err);
                setError("Failed to load borrowing logs.");
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, []);

    const filteredLogs = (Array.isArray(logs) ? logs : []).filter(log => {
        const assetName = log.asset?.name?.toLowerCase() || '';
        const userName = log.originalRequesterUsername?.toLowerCase() || ''; // Use requester username from backend
        const search = searchTerm.toLowerCase();

        const matchesSearch = assetName.includes(search) || userName.includes(search);

        // Map backend types to UI filter
        // Borrowed = BORROW, Returned = RETURN, etc.
        const matchesFilter = filter === 'All' ||
            (filter === 'Borrowed' && log.requestType === 'BORROW') ||
            (filter === 'Returned' && log.requestType === 'RETURN');

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-primary-600" size={32} />
            </div>
        );
    }

    if (error) {
        return <div className="text-red-500 text-center p-4">{error}</div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.headerRow}>
                <div>
                    <h1 className={styles.pageTitle}>Borrowing Logs</h1>
                    <p className={styles.pageSubtitle}>Track asset borrowing and return history</p>
                </div>

                <div className={styles.filterRow}>
                    <div className={styles.searchWrapper}>
                        <Search className={styles.searchIcon} size={20} />
                        <input type="text" placeholder="Search logs..." className={styles.input} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div className={styles.searchWrapper}>
                        <Filter className={styles.searchIcon} size={18} />
                        <select className={styles.input} value={filter} onChange={(e) => setFilter(e.target.value)}>
                            <option value="All">All Actions</option>
                            <option value="Borrowed">Borrowed</option>
                            <option value="Returned">Returned</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className={styles.tableWrapper}>
                <div className={styles.tableScroll}>
                    <table style={{ width: '100%', textAlign: 'left' }}>
                        <thead style={{ background: '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
                            <tr>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Asset</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Type</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>User</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Date</th>
                                <th style={{ padding: '0.75rem 1rem', fontSize: '0.75rem', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className={styles.rowHover}>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <span className={styles.assetName}>{log.asset?.name || 'Unknown'}</span>
                                        <div className="text-xs text-gray-400">{log.trackingNumber}</div>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        {(() => {
                                            const isBorrow = log.requestType === 'BORROW';
                                            const actionClass = isBorrow ? 'action-Borrowed' : 'action-Returned';
                                            return (
                                                <div className={`${styles.badge} ${styles[actionClass]}`}>
                                                    {isBorrow ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                                                    {log.requestType}
                                                </div>
                                            );
                                        })()}
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        <div style={{ fontSize: '0.875rem' }}>
                                            <p style={{ fontWeight: 700, color: '#111827' }}>{log.originalRequesterUsername || 'N/A'}</p>
                                        </div>
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: '#4b5563' }}>
                                        {formatEthiopianDate(log.requestDate)}
                                    </td>
                                    <td style={{ padding: '0.75rem 1rem' }}>
                                        {(() => {
                                            const statusKey = log.status === 'APPROVED' ? 'status-Completed' :
                                                log.status === 'REJECTED' ? 'status-Overdue' : 'status-Pending';
                                            return <span className={`${styles.badge} ${styles[statusKey]}`}>{log.status}</span>;
                                        })()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredLogs.length === 0 && (
                    <div className={styles.noResults}>
                        <ClipboardList size={48} className={styles.noResultsIcon} />
                        <p>No logs found matching your criteria</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BorrowingLogs;
