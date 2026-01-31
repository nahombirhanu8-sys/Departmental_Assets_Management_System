import React from 'react';
import styles from './StudentProfile.module.css';

const StudentProfile = () => (
    <div className={styles.container}>
        <h2 className={styles.title}>Student Profile</h2>

        <div className={styles.stack}>
            <div className={styles.headerRow}>
                <div className={styles.avatar}>SU</div>
                <div>
                    <h3 className={styles.name}>Student User</h3>
                    <p className={styles.muted}>ID: ST-2025-999</p>
                </div>
            </div>

            <div className={styles.grid}>
                <div>
                    <label className={styles.label}>Full Name</label>
                    <input disabled value="Student User" className={styles.input} />
                </div>
                <div>
                    <label className={styles.label}>Department</label>
                    <input disabled value="Computer Engineering" className={styles.input} />
                </div>
                <div>
                    <label className={styles.label}>Email</label>
                    <input disabled value="student@bdu.edu.et" className={styles.input} />
                </div>
            </div>
        </div>
    </div>
);

export default StudentProfile;
