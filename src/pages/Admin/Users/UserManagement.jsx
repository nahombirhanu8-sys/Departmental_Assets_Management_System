import React, { useState, useEffect } from 'react';
import styles from './UserManagement.module.css';
import userService from '../../../services/userService';
import { organizationService } from '../../../services/organizationService';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [departments, setDepartments] = useState([]);

    // Form State
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'STAFF', // Default
        organizationalUnitId: '',
        firstName: '', // For Staff/Student details
        lastName: '',
        email: ''
    });

    useEffect(() => {
        fetchUsers();
        fetchDepartments();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchDepartments = async () => {
        try {
            const data = await organizationService.getAllUnits();
            setDepartments(data);
        } catch (error) {
            console.error("Failed to fetch departments", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Construct payload based on role logic if needed
            // For now, simpler payload, backend handles creating Staff/Student entities if we enhance it 
            // BUT actually, the backend generic createUser just creates AppUser. 
            // If we want detailed Staff/Student creation, we might need specific endpoints or complex payload.
            // Given the requirement "admin to add all users because i have no registration page", 
            // let's stick to creating the AppUser account first. 
            // Note: The backend `AppUserController` creates `AppUser`. Logic for `Staff` entity creation might be separate or triggered.
            // Let's send the basic AppUser data.

            await userService.createUser(formData);
            alert("User created successfully!");
            setShowModal(false);
            fetchUsers();
            // Reset form
            setFormData({
                username: '',
                password: '',
                role: 'STAFF',
                organizationalUnitId: '',
                firstName: '',
                lastName: '',
                email: ''
            });
        } catch (error) {
            alert("Failed to create user. username may be taken.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await userService.deleteUser(id);
                setUsers(users.filter(u => u.id !== id));
            } catch (error) {
                alert("Failed to delete user");
            }
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>User Management</h2>
                <button className={styles.addButton} onClick={() => setShowModal(true)}>
                    + Add New User
                </button>
            </div>

            {loading ? (
                <div className={styles.loading}>Loading users...</div>
            ) : (
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Roles</th>
                                <th>Org Unit</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.username}</td>
                                    <td>
                                        {user.roles && user.roles.map(r => r.name).join(', ')}
                                    </td>
                                    <td>{user.organizationalUnit ? user.organizationalUnit.name : '-'}</td>
                                    <td>
                                        <span className={user.enabled ? styles.active : styles.inactive}>
                                            {user.enabled ? 'Active' : 'Disabled'}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className={styles.deleteButton}
                                            onClick={() => handleDelete(user.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <div className={styles.modalHeader}>
                            <h3>Add New User</h3>
                            <button className={styles.closeButton} onClick={() => setShowModal(false)}>×</button>
                        </div>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <label>Username / Email</label>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Role</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                >
                                    <option value="STAFF">STAFF</option>
                                    <option value="STUDENT">STUDENT</option>
                                    <option value="STORE_MANAGER">STORE MANAGER</option>
                                    <option value="ADMIN">ADMIN</option>
                                </select>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Department (Org Unit)</label>
                                <select
                                    name="organizationalUnitId"
                                    value={formData.organizationalUnitId}
                                    onChange={handleInputChange}
                                >
                                    <option value="">-- None --</option>
                                    {departments.map(dept => (
                                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.modalActions}>
                                <button type="button" onClick={() => setShowModal(false)} className={styles.cancelButton}>Cancel</button>
                                <button type="submit" className={styles.submitButton}>Create User</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
