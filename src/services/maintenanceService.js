import api from '../api/api.js';
import { Maintenance } from '../models/Maintenance';

export const maintenanceService = {
    getAllMaintenances: async () => {
        try {
            const data = await api.get('/maintenances');
            return data.map(maintenance => new Maintenance(maintenance));
        } catch (error) {
            console.error('Error fetching maintenances:', error);
            throw error;
        }
    },

    getMaintenanceById: async (id) => {
        try {
            const data = await api.get(`/maintenances/${id}`);
            return new Maintenance(data);
        } catch (error) {
            console.error('Error fetching maintenance:', error);
            throw error;
        }
    },

    createMaintenance: async (maintenanceData) => {
        try {
            const data = await api.post('/maintenances', maintenanceData);
            return new Maintenance(data);
        } catch (error) {
            console.error('Error creating maintenance:', error);
            throw error;
        }
    },

    updateMaintenance: async (id, maintenanceData) => {
        try {
            const data = await api.put(`/maintenances/${id}`, maintenanceData);
            return new Maintenance(data);
        } catch (error) {
            console.error('Error updating maintenance:', error);
            throw error;
        }
    },

    deleteMaintenance: async (id) => {
        try {
            return await api.delete(`/maintenances/${id}`);
        } catch (error) {
            console.error('Error deleting maintenance:', error);
            throw error;
        }
    }
};

export default maintenanceService;
