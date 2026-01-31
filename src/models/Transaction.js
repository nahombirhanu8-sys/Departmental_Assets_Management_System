import { Asset } from './Asset';
import { Staff } from './Staff';

/**
 * @typedef {Object} TransactionData
 * @property {number} [id]
 * @property {string} [transactionType]
 * @property {string} [description]
 * @property {import('./Asset').AssetData} [asset]
 * @property {import('./Staff').StaffData} [employee]
 * @property {string} [transactionDate]
 * @property {string} [status]
 * @property {string} [notes]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

export class Transaction {
    /**
     * @param {TransactionData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.transactionType = data.transactionType || '';
        this.description = data.description || '';
        this.asset = data.asset ? new Asset(data.asset) : null;
        this.employee = data.employee ? new Staff(data.employee) : null;
        this.transactionDate = data.transactionDate || null;
        this.status = data.status || 'PENDING';
        this.notes = data.notes || '';
        this.expectedReturnDate = data.expectedReturnDate || null;
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
    }
}
