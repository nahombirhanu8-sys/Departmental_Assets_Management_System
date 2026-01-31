import React, { useEffect, useState } from 'react';
import styles from './Staff.module.css';
import { Mail, Phone, MoreVertical, Search } from 'lucide-react';
import staffService from '../../../services/staffService';

const Staff = () => {
    const [staffMembers, setStaffMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStaff = async () => {
            try {
                const data = await staffService.getAllStaff();
                setStaffMembers(data);
            } catch (err) {
                console.error('Failed to fetch staff:', err);
                setError('Failed to load staff directory.');
            } finally {
                setLoading(false);
            }
        };

        fetchStaff();
    }, []);

    if (loading) {
        return <div className={styles.container}><div style={{ padding: '2rem', textAlign: 'center' }}>Loading staff directory...</div></div>;
    }

    if (error) {
        return <div className={styles.container}><div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div></div>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>Staff Directory</h1>
                <div className={styles.searchWrapper}>
                    <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={18} />
                    <input type="text" placeholder="Search staff..." className={styles.searchInput} />
                </div>
            </div>

            <div className={styles.grid}>
                {staffMembers.map((member) => (
                    <div key={member.id} className={styles.card}>
                        <div className={styles.avatar}>
                            {member.firstName && member.firstName[0]}{member.lastName && member.lastName[0]}
                        </div>

                        <h3 style={{ fontWeight: 700, color: '#111827', fontSize: '1rem' }}>
                            {member.firstName} {member.lastName}
                        </h3>
                        <p style={{ fontSize: '0.875rem', color: '#075985', fontWeight: 600 }}>{member.position}</p>
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                            {member.organizationalUnit?.name || 'No Department'}
                        </p>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', marginBottom: '1rem' }}>
                            <span style={{
                                width: 8,
                                height: 8,
                                borderRadius: 9999,
                                background: member.status === 'ACTIVE' ? '#16a34a' : '#f59e0b'
                            }}></span>
                            <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{member.status}</span>
                        </div>

                        <div style={{ width: '100%' }}>
                            <button className={styles.btn}>
                                <Phone size={16} />
                                <span style={{ marginLeft: 8 }}>{member.phoneNumber || 'N/A'}</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Staff;
