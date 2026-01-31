import React, { useState } from 'react';
import styles from './Announcements.module.css';
import { Bell, AlertCircle, Info, CheckCircle, Calendar, User } from 'lucide-react';

const Announcements = () => {
    const [filter, setFilter] = useState('all');

    const announcements = [
        {
            id: 1,
            title: 'Midterm Exam Schedule Released',
            content: 'The midterm examination schedule for all Computer Engineering courses has been published. Please check your course pages for specific dates and times.',
            date: '2024-02-10',
            priority: 'high',
            author: 'Department Head',
            category: 'Exams',
            read: false
        },
        {
            id: 2,
            title: 'Lab Session Rescheduled',
            content: 'The Database Systems lab session scheduled for Thursday has been moved to Friday at 2:00 PM due to equipment maintenance.',
            date: '2024-02-08',
            priority: 'medium',
            author: 'Dr. Abebe',
            category: 'Schedule',
            read: true
        },
        {
            id: 3,
            title: 'New Course Materials Available',
            content: 'New lecture notes and assignments for Operating Systems (CE304) are now available in the Course Materials section.',
            date: '2024-02-07',
            priority: 'low',
            author: 'Dr. Almaz',
            category: 'Materials',
            read: true
        },
        {
            id: 4,
            title: 'Campus Network Maintenance',
            content: 'The campus network will undergo maintenance on Saturday from 8:00 AM to 12:00 PM. Online services may be temporarily unavailable.',
            date: '2024-02-05',
            priority: 'high',
            author: 'IT Department',
            category: 'System',
            read: false
        },
        {
            id: 5,
            title: 'Guest Lecture on AI',
            content: 'Join us for a special guest lecture on Artificial Intelligence and Machine Learning this Wednesday at 3:00 PM in Hall A.',
            date: '2024-02-03',
            priority: 'medium',
            author: 'Faculty Office',
            category: 'Events',
            read: true
        },
    ];

    const getPriorityIcon = (priority) => {
        switch (priority) {
            case 'high': return AlertCircle;
            case 'medium': return Info;
            case 'low': return CheckCircle;
            default: return Bell;
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return { bg: '#fee2e2', color: '#dc2626' };
            case 'medium': return { bg: '#fef3c7', color: '#d97706' };
            case 'low': return { bg: '#dbeafe', color: '#2563eb' };
            default: return { bg: '#f3f4f6', color: '#6b7280' };
        }
    };

    const filteredAnnouncements = filter === 'all'
        ? announcements
        : announcements.filter(a => a.priority === filter);

    return (
        <div className={styles.container}>
            <div className={styles.headerRow}>
                <div>
                    <h1 className={styles.pageTitle}>Announcements</h1>
                    <p className={styles.subtitle}>Stay updated with important notices and updates</p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className={styles.filterTabs}>
                <button
                    onClick={() => setFilter('all')}
                    className={filter === 'all' ? styles.tabActive : styles.tab}
                >
                    All Announcements
                </button>
                <button
                    onClick={() => setFilter('high')}
                    className={filter === 'high' ? styles.tabActive : styles.tab}
                >
                    High Priority
                </button>
                <button
                    onClick={() => setFilter('medium')}
                    className={filter === 'medium' ? styles.tabActive : styles.tab}
                >
                    Medium Priority
                </button>
                <button
                    onClick={() => setFilter('low')}
                    className={filter === 'low' ? styles.tabActive : styles.tab}
                >
                    Low Priority
                </button>
            </div>

            {/* Announcements List */}
            <div className={styles.announcementsList}>
                {filteredAnnouncements.map(announcement => {
                    const PriorityIcon = getPriorityIcon(announcement.priority);
                    const priorityStyle = getPriorityColor(announcement.priority);

                    return (
                        <div
                            key={announcement.id}
                            className={`${styles.announcementCard} ${!announcement.read ? styles.unread : ''}`}
                        >
                            <div className={styles.cardLeft}>
                                <div
                                    className={styles.priorityBadge}
                                    style={{ background: priorityStyle.bg, color: priorityStyle.color }}
                                >
                                    <PriorityIcon size={20} />
                                </div>
                            </div>
                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.announcementTitle}>{announcement.title}</h3>
                                    {!announcement.read && <span className={styles.newBadge}>New</span>}
                                </div>
                                <p className={styles.announcementText}>{announcement.content}</p>
                                <div className={styles.cardFooter}>
                                    <div className={styles.metaInfo}>
                                        <span className={styles.metaItem}>
                                            <User size={14} />
                                            {announcement.author}
                                        </span>
                                        <span className={styles.metaItem}>
                                            <Calendar size={14} />
                                            {announcement.date}
                                        </span>
                                        <span className={styles.categoryBadge}>{announcement.category}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredAnnouncements.length === 0 && (
                <div className={styles.emptyState}>
                    <Bell size={48} className={styles.emptyIcon} />
                    <p className={styles.emptyText}>No announcements found</p>
                    <p className={styles.emptySubtext}>Check back later for updates</p>
                </div>
            )}
        </div>
    );
};

export default Announcements;
