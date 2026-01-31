import React, { useState } from 'react';
import styles from './CourseMaterials.module.css';
import { BookOpen, Download, FileText, Video, File, Search } from 'lucide-react';

const CourseMaterials = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('all');

    const courses = [
        { id: 1, code: 'CE301', name: 'Data Structures & Algorithms' },
        { id: 2, code: 'CE302', name: 'Computer Networks' },
        { id: 3, code: 'CE303', name: 'Database Systems' },
        { id: 4, code: 'CE304', name: 'Operating Systems' },
    ];

    const materials = [
        { id: 1, courseId: 1, title: 'Syllabus - Data Structures', type: 'PDF', size: '2.4 MB', date: '2024-01-15', icon: FileText },
        { id: 2, courseId: 1, title: 'Lecture 1 - Introduction to Arrays', type: 'PDF', size: '1.8 MB', date: '2024-01-20', icon: FileText },
        { id: 3, courseId: 1, title: 'Video Lecture - Linked Lists', type: 'Video', size: '45 MB', date: '2024-01-25', icon: Video },
        { id: 4, courseId: 2, title: 'Syllabus - Computer Networks', type: 'PDF', size: '2.1 MB', date: '2024-01-15', icon: FileText },
        { id: 5, courseId: 2, title: 'Lecture 2 - OSI Model', type: 'PDF', size: '3.2 MB', date: '2024-01-22', icon: FileText },
        { id: 6, courseId: 3, title: 'Syllabus - Database Systems', type: 'PDF', size: '1.9 MB', date: '2024-01-15', icon: FileText },
        { id: 7, courseId: 3, title: 'SQL Tutorial - Part 1', type: 'PDF', size: '2.7 MB', date: '2024-01-28', icon: FileText },
        { id: 8, courseId: 4, title: 'Syllabus - Operating Systems', type: 'PDF', size: '2.3 MB', date: '2024-01-15', icon: FileText },
        { id: 9, courseId: 4, title: 'Process Management Notes', type: 'PDF', size: '1.5 MB', date: '2024-02-01', icon: FileText },
    ];

    const filteredMaterials = materials.filter(material => {
        const matchesCourse = selectedCourse === 'all' || material.courseId === parseInt(selectedCourse);
        const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCourse && matchesSearch;
    });

    const getCourseById = (courseId) => courses.find(c => c.id === courseId);

    return (
        <div className={styles.container}>
            <div className={styles.headerRow}>
                <div>
                    <h1 className={styles.pageTitle}>Course Materials</h1>
                    <p className={styles.subtitle}>Access your course documents, syllabi, and lecture notes</p>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filterBar}>
                <div className={styles.searchBox}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search materials..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className={styles.courseSelect}
                >
                    <option value="all">All Courses</option>
                    {courses.map(course => (
                        <option key={course.id} value={course.id}>{course.code} - {course.name}</option>
                    ))}
                </select>
            </div>

            {/* Materials List */}
            <div className={styles.materialsGrid}>
                {filteredMaterials.map(material => {
                    const course = getCourseById(material.courseId);
                    const Icon = material.icon;
                    return (
                        <div key={material.id} className={styles.materialCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.iconWrapper}>
                                    <Icon size={24} />
                                </div>
                                <div className={styles.materialInfo}>
                                    <h3 className={styles.materialTitle}>{material.title}</h3>
                                    <p className={styles.courseName}>{course.code} - {course.name}</p>
                                </div>
                            </div>
                            <div className={styles.cardFooter}>
                                <div className={styles.metadata}>
                                    <span className={styles.metaItem}>{material.type}</span>
                                    <span className={styles.metaItem}>{material.size}</span>
                                    <span className={styles.metaItem}>{material.date}</span>
                                </div>
                                <button className={styles.downloadBtn}>
                                    <Download size={18} />
                                    <span>Download</span>
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredMaterials.length === 0 && (
                <div className={styles.emptyState}>
                    <BookOpen size={48} className={styles.emptyIcon} />
                    <p className={styles.emptyText}>No materials found</p>
                    <p className={styles.emptySubtext}>Try adjusting your search or filter</p>
                </div>
            )}
        </div>
    );
};

export default CourseMaterials;
