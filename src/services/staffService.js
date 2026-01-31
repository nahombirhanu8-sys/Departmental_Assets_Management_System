import api from '../api/api.js';
import { Staff } from '../models/Staff';

export const staffService = {
    getAllStaff: async () => {
        try {
            const data = await api.get('/staff');
            return data.map(staff => new Staff(staff));
        } catch (error) {
            console.error('Error fetching staff:', error);
            throw error;
        }
    },

    getStaffById: async (id) => {
        try {
            const data = await api.get(`/staff/${id}`);
            return new Staff(data);
        } catch (error) {
            console.error('Error fetching staff member:', error);
            throw error;
        }
    },

    createStaff: async (staffData) => {
        try {
            const data = await api.post('/staff', staffData);
            return new Staff(data);
        } catch (error) {
            console.error('Error creating staff member:', error);
            throw error;
        }
    },

    updateStaff: async (id, staffData) => {
        try {
            const data = await api.put(`/staff/${id}`, staffData);
            return new Staff(data);
        } catch (error) {
            console.error('Error updating staff member:', error);
            throw error;
        }
    },

    deleteStaff: async (id) => {
        try {
            return await api.delete(`/staff/${id}`);
        } catch (error) {
            console.error('Error deleting staff member:', error);
            throw error;
        }
    }
};

export default staffService;
