import api from '../api/api.js';
import { Transaction } from '../models/Transaction';

export const transactionService = {
    getAllTransactions: async () => {
        try {
            const data = await api.get('/transactions');
            return data.map(transaction => new Transaction(transaction));
        } catch (error) {
            console.error('Error fetching transactions:', error);
            throw error;
        }
    },

    getTransactionById: async (id) => {
        try {
            const data = await api.get(`/transactions/${id}`);
            return new Transaction(data);
        } catch (error) {
            console.error('Error fetching transaction:', error);
            throw error;
        }
    },

    createTransaction: async (transactionData) => {
        try {
            const data = await api.post('/transactions', transactionData);
            return new Transaction(data);
        } catch (error) {
            console.error('Error creating transaction:', error);
            throw error;
        }
    },

    updateTransaction: async (id, transactionData) => {
        try {
            const data = await api.put(`/transactions/${id}`, transactionData);
            return new Transaction(data);
        } catch (error) {
            console.error('Error updating transaction:', error);
            throw error;
        }
    },

    deleteTransaction: async (id) => {
        try {
            return await api.delete(`/transactions/${id}`);
        } catch (error) {
            console.error('Error deleting transaction:', error);
            throw error;
        }
    }
};

export default transactionService;
