import api from '../api/api.js';
import { AppUser } from '../models/AppUser';

export const appUserService = {
    getAllUsers: async () => {
        try {
            const data = await api.get('/users');
            return data.map(user => new AppUser(user));
        } catch (error) {
            console.error('Error fetching users:', error);
            throw error;
        }
    },

    getUserById: async (id) => {
        try {
            const data = await api.get(`/users/${id}`);
            return new AppUser(data);
        } catch (error) {
            console.error('Error fetching user:', error);
            throw error;
        }
    },

    createUser: async (userData) => {
        try {
            const data = await api.post('/users', userData);
            return new AppUser(data);
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    },

    updateUser: async (id, userData) => {
        try {
            const data = await api.put(`/users/${id}`, userData);
            return new AppUser(data);
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    },

    deleteUser: async (id) => {
        try {
            return await api.delete(`/users/${id}`);
        } catch (error) {
            console.error('Error deleting user:', error);
            throw error;
        }
    }
};

export default appUserService;
