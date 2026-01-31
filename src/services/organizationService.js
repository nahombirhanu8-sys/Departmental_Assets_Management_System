import api from '../api/api.js';
import { OrganizationalUnit } from '../models/OrganizationalUnit';

export const organizationService = {
  // Get all organizational units (departments)
  getAllUnits: async () => {
    try {
      const data = await api.get('/organizational-units');
      return data.map(item => new OrganizationalUnit(item));
    } catch (error) {
      console.error('Error fetching organizational units:', error);
      throw error;
    }
  },

  // Get unit by ID
  getUnitById: async (id) => {
    try {
      const data = await api.get(`/organizational-units/${id}`);
      return new OrganizationalUnit(data);
    } catch (error) {
      console.error('Error fetching organizational unit:', error);
      throw error;
    }
  },

  // Create new organizational unit
  createUnit: async (unitData) => {
    try {
      const data = await api.post('/organizational-units', unitData);
      return new OrganizationalUnit(data);
    } catch (error) {
      console.error('Error creating organizational unit:', error);
      throw error;
    }
  },

  // Update organizational unit
  updateUnit: async (id, unitData) => {
    try {
      const data = await api.put(`/organizational-units/${id}`, unitData);
      return new OrganizationalUnit(data);
    } catch (error) {
      console.error('Error updating organizational unit:', error);
      throw error;
    }
  },

  // Delete organizational unit
  deleteUnit: async (id) => {
    try {
      return await api.delete(`/organizational-units/${id}`);
    } catch (error) {
      console.error('Error deleting organizational unit:', error);
      throw error;
    }
  },

  // Get units by type (e.g., department, faculty, etc.)
  getUnitsByType: async (type) => {
    try {
      const data = await api.get(`/organizational-units?type=${type}`);
      return data.map(item => new OrganizationalUnit(item));
    } catch (error) {
      console.error('Error fetching units by type:', error);
      throw error;
    }
  },

  // Get unit hierarchy
  getUnitHierarchy: async () => {
    try {
      const data = await api.get('/organizational-units/hierarchy');
      // If hierarchy returns tree structure, might need recursive mapping, assuming list for now or mapped partially
      return data;
    } catch (error) {
      console.error('Error fetching unit hierarchy:', error);
      throw error;
    }
  }
};

export default organizationService;