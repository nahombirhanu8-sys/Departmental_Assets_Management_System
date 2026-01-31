import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import { BarChart3, Box, AlertTriangle, CheckCircle } from 'lucide-react';
import assetService from '../../../services/assetService';
import maintenanceService from '../../../services/maintenanceService';
import transactionService from '../../../services/transactionService';

const StatCard = ({ icon: Icon, label, value, colorKey }) => (
    <div className={styles.card}>
        <div className={`${styles.iconWrap} ${styles[colorKey]}`}>
            <Icon className={styles.iconColor} size={24} />
        </div>
        <div>
            <p className={styles.statLabel}>{label}</p>
            <p className={styles.statValue}>{value}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalAssets: 0,
        available: 0,
        inUse: 0,
        maintenance: 0
    });
    const [recentActivityList, setRecentActivityList] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch data in parallel
                const [assets, maintenances, transactions] = await Promise.all([
                    assetService.getAllAssets(),
                    maintenanceService.getAllMaintenances(),
                    transactionService.getAllTransactions()
                ]);

                // Calculate Stats
                const totalAssets = assets.length;
                // Assuming status 'ACTIVE' matches 'Available' conceptually if not assigned, 
                // but checking for explicit status assignment helps if backend manages it.
                // Assuming "ACTIVE" is the default "Available" state for now based on Asset.java
                const available = assets.filter(a => a.status === 'ACTIVE').length;
                // Assuming "ASSIGNED" or similar for In Use. Adjust logic as backend evolves.
                const inUse = assets.filter(a => a.status === 'ASSIGNED' || a.status === 'IN_USE').length;

                // Active maintenances
                const activeMaintenances = maintenances.filter(m => m.status === 'SCHEDULED' || m.status === 'IN_PROGRESS').length;

                setStats({
                    totalAssets,
                    available,
                    inUse,
                    maintenance: activeMaintenances
                });

                // Map Recent Activity
                const recent = transactions
                    .sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate))
                    .slice(0, 5)
                    .map(t => ({
                        id: t.id,
                        action: t.transactionType,
                        item: t.asset ? t.asset.name : 'Unknown Asset',
                        user: t.employee ? `${t.employee.firstName} ${t.employee.lastName}` : 'Unknown Staff',
                        time: t.transactionDate ? new Date(t.transactionDate).toLocaleDateString() : 'N/A'
                    }));

                setRecentActivityList(recent);

            } catch (error) {
                console.error("Error loading dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className={styles.container}><div style={{ padding: '2rem' }}>Loading dashboard...</div></div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className={styles.statsGrid}>
                <StatCard icon={Box} label="Total Assets" value={stats.totalAssets} colorKey="iconBlue" />
                <StatCard icon={CheckCircle} label="Active / Available" value={stats.available} colorKey="iconGreen" />
                <StatCard icon={BarChart3} label="In Use / Assigned" value={stats.inUse} colorKey="iconIndigo" />
                <StatCard icon={AlertTriangle} label="Maintenance" value={stats.maintenance} colorKey="iconOrange" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div className={styles.recent}>
                    <h3 className={styles.sectionTitle}>Recent Activity</h3>
                    <div className={styles.activityList}>
                        {recentActivityList.length > 0 ? (
                            recentActivityList.map((activity) => (
                                <div key={activity.id} className={styles.activityItem}>
                                    <div className={styles.activityDot} />
                                    <div>
                                        <p className={styles.activityAction}>{activity.action}</p>
                                        <p className={styles.activityMeta}>{activity.item} • {activity.user}</p>
                                        <p className={styles.activityTime}>{activity.time}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No recent activity found.</p>
                        )}
                    </div>
                </div>

                <div className={styles.quickActions}>
                    <h3 className={styles.sectionTitle}>Quick Actions</h3>
                    <div className={styles.quickGrid}>
                        <button className={styles.actionCard}><span className={styles.actionTitle}>+ Add Asset</span><span className={styles.actionSubtitle}>Register new equipment</span></button>
                        <button className={styles.actionCard}><span className={styles.actionTitle}>Assign Asset</span><span className={styles.actionSubtitle}>Distribute to staff</span></button>
                        <button className={styles.actionCard}><span className={styles.actionTitle}>Request Asset</span><span className={styles.actionSubtitle}>Submit asset request</span></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
