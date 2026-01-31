import api from '../api/api.js';
import { Asset } from '../models/Asset';

export const assetService = {
  // Get all assets
  getAllAssets: async () => {
    try {
      const data = await api.get('/assets');
      return data.map(asset => new Asset(asset));
    } catch (error) {
      console.error('Error fetching assets:', error);
      throw error;
    }
  },

  // Get asset by ID
  getAssetById: async (id) => {
    try {
      const data = await api.get(`/assets/${id}`);
      return new Asset(data);
    } catch (error) {
      console.error('Error fetching asset:', error);
      throw error;
    }
  },

  // Create new asset
  createAsset: async (assetData) => {
    try {
      const data = await api.post('/assets', assetData);
      return new Asset(data);
    } catch (error) {
      console.error('Error creating asset:', error);
      throw error;
    }
  },

  // Update asset
  updateAsset: async (id, assetData) => {
    try {
      const data = await api.put(`/assets/${id}`, assetData);
      return new Asset(data);
    } catch (error) {
      console.error('Error updating asset:', error);
      throw error;
    }
  },

  // Delete asset
  deleteAsset: async (id) => {
    try {
      return await api.delete(`/assets/${id}`);
    } catch (error) {
      console.error('Error deleting asset:', error);
      throw error;
    }
  },

  // Get assets by department
  getAssetsByDepartment: async (departmentId) => {
    try {
      const data = await api.get(`/assets?departmentId=${departmentId}`);
      return data.map(asset => new Asset(asset));
    } catch (error) {
      console.error('Error fetching assets by department:', error);
      throw error;
    }
  },

  // Get assets by status
  getAssetsByStatus: async (status) => {
    try {
      const data = await api.get(`/assets?status=${status}`);
      return data.map(asset => new Asset(asset));
    } catch (error) {
      console.error('Error fetching assets by status:', error);
      throw error;
    }
  },

  // Request asset assignment
  requestAsset: async (assetId, requestData) => {
    try {
      // Backend expects query parameters: assetId, quantity, reason
      const params = new URLSearchParams({
        assetId: assetId,
        quantity: requestData.quantity,
        reason: requestData.reason
      });
      if (requestData.expectedReturnDate) {
        params.append('expectedReturnDate', requestData.expectedReturnDate);
      }
      return await api.post(`/requests?${params.toString()}`);
    } catch (error) {
      console.error('Error requesting asset:', error);
      throw error;
    }
  },

  // Return asset
  returnAsset: async (assetId, returnData) => {
    try {
      return await api.post(`/assets/${assetId}/return`, returnData);
    } catch (error) {
      console.error('Error returning asset:', error);
      throw error;
    }
  },

  // Report damage
  reportDamage: async (assetId, damageReport) => {
    try {
      return await api.post(`/assets/${assetId}/damage`, damageReport);
    } catch (error) {
      console.error('Error reporting damage:', error);
      throw error;
    }
  }
};

export default assetService;