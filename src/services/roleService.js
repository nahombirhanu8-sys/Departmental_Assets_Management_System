import api from '../api/api.js';
import { Role } from '../models/Role';

export const roleService = {
    getAllRoles: async () => {
        try {
            const data = await api.get('/roles');
            return data.map(role => new Role(role));
        } catch (error) {
            console.error('Error fetching roles:', error);
            throw error;
        }
    },

    getRoleById: async (id) => {
        try {
            const data = await api.get(`/roles/${id}`);
            return new Role(data);
        } catch (error) {
            console.error('Error fetching role:', error);
            throw error;
        }
    }
};

export default roleService;
