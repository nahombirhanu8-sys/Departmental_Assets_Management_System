import React, { useState, useEffect } from 'react';
import styles from './StudentLogs.module.css';
import api from '../../../api/api';
import { useAuth } from '../../../context/AuthContext';
import { formatEthiopianDate } from '../../../utils/dateUtils';
import { Loader2 } from 'lucide-react';

const StudentLogs = () => {
    const { user } = useAuth();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const data = await api.get('/requests/my');
                setLogs(data);
            } catch (err) {
                console.error("Failed to fetch logs:", err);
                setError("Failed to load your request history.");
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, []);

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
            <h2 className={styles.title}>My Request History</h2>
            {/* Safe check for logs array to prevent crash */}
            {(!Array.isArray(logs) || logs.length === 0) ? (
                <p className="text-gray-500 text-center py-8">No requests found.</p>
            ) : (
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th className={styles.th}>Item</th>
                            <th className={styles.th}>Type</th>
                            <th className={styles.th} style={{ width: '120px' }}>Date</th>
                            <th className={styles.th}>Status</th>
                        </tr>
                    </thead>
                    <tbody className={styles.tbody}>
                        {logs.map((log) => (
                            <tr key={log.id}>
                                <td className={styles.td}>
                                    <div className="font-medium text-gray-900">{log.asset?.name || 'Unknown Asset'}</div>
                                    <div className="text-xs text-gray-500">{log.trackingNumber}</div>
                                </td>
                                <td className={styles.td}>
                                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs border border-slate-200">
                                        {log.requestType}
                                    </span>
                                </td>
                                <td className={styles.td}>{formatEthiopianDate(log.requestDate)}</td>
                                <td className={styles.td}>
                                    <span className={`${styles.badge} ${log.status === 'APPROVED' ? styles.badgeReturned :
                                        log.status === 'REJECTED' ? styles.badgeOverdue :
                                            styles.badgePending
                                        }`}>
                                        {log.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default StudentLogs;
