import { OrganizationalUnit } from './OrganizationalUnit';
// Import Maintenance and Transaction to map lists if provided
import { Maintenance } from './Maintenance';
import { Transaction } from './Transaction';

/**
 * @typedef {Object} AssetData
 * @property {number} [id]
 * @property {string} [name]
 * @property {string} [description]
 * @property {import('./OrganizationalUnit').OrganizationalUnitData} [organizationalUnit]
 * @property {string} [type]
 * @property {number} [value]
 * @property {string} [status]
 * @property {import('./Maintenance').MaintenanceData[]} [maintenances]
 * @property {import('./Transaction').TransactionData[]} [transactions]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 * @property {import('./OrganizationalUnit').OrganizationalUnitData} [ownedBy]
 */

export class Asset {
    /**
     * @param {AssetData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.name = data.name || '';
        this.description = data.description || '';
        this.organizationalUnit = data.organizationalUnit ? new OrganizationalUnit(data.organizationalUnit) : null;
        this.type = data.type || '';
        this.type = data.type || '';
        this.value = data.value || 0;
        this.quantity = data.quantity !== undefined ? data.quantity : 0;
        this.status = data.status || 'ACTIVE';
        this.maintenances = data.maintenances ? data.maintenances.map(m => new Maintenance(m)) : [];
        this.transactions = data.transactions ? data.transactions.map(t => new Transaction(t)) : [];
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
        this.ownedBy = data.ownedBy ? new OrganizationalUnit(data.ownedBy) : null;
    }
}
