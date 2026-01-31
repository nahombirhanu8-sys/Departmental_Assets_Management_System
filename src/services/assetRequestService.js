import api from '../api/api.js';
import { AssetRequest } from '../models/AssetRequest';

export const assetRequestService = {
    // Get requests for the current logged-in user (Staff/Student)
    getMyRequests: async () => {
        try {
            const data = await api.get('/requests/my');
            return data.map(request => new AssetRequest(request));
        } catch (error) {
            console.error('Error fetching my requests:', error);
            throw error;
        }
    },

    // Get all requests (Admin only)
    getAllRequests: async () => {
        try {
            const data = await api.get('/requests/all');
            return data.map(request => new AssetRequest(request));
        } catch (error) {
            console.error('Error fetching all requests:', error);
            throw error;
        }
    },

    // Get pending requests (Store Manager only)
    getPendingRequests: async () => {
        try {
            const data = await api.get('/requests/pending');
            return data.map(request => new AssetRequest(request));
        } catch (error) {
            console.error('Error fetching pending requests:', error);
            throw error;
        }
    },

    // Create a new asset request
    // Backend expects params: assetId, quantity, reason (opt), expectedReturnDate (opt)
    createAssetRequest: async (requestData) => {
        try {
            const params = new URLSearchParams();
            params.append('assetId', requestData.assetId);
            params.append('quantity', requestData.quantity);
            if (requestData.reason) params.append('reason', requestData.reason);
            if (requestData.expectedReturnDate) params.append('expectedReturnDate', requestData.expectedReturnDate);

            // Using post with query params as per controller definition
            const data = await api.post(`/requests?${params.toString()}`);
            return new AssetRequest(data);
        } catch (error) {
            console.error('Error creating asset request:', error);
            throw error;
        }
    },

    // Track request by tracking number (Public/Shared)
    trackRequest: async (trackingNumber) => {
        try {
            const data = await api.get(`/requests/track/${trackingNumber}`);
            return new AssetRequest(data);
        } catch (error) {
            console.error('Error tracking request:', error);
            throw error;
        }
    },

    // Approve request (Store Manager)
    approveRequest: async (id) => {
        try {
            const data = await api.put(`/requests/${id}/approve`);
            return new AssetRequest(data);
        } catch (error) {
            console.error('Error approving asset request:', error);
            throw error;
        }
    },

    // Reject request (Store Manager)
    rejectRequest: async (id, reason) => {
        try {
            const params = new URLSearchParams();
            if (reason) params.append('reason', reason);

            const data = await api.put(`/requests/${id}/reject?${params.toString()}`);
            return new AssetRequest(data);
        } catch (error) {
            console.error('Error rejecting asset request:', error);
            throw error;
        }
    }
};

export default assetRequestService;
