import { Asset } from './Asset';

/**
 * @typedef {Object} MaintenanceData
 * @property {number} [id]
 * @property {string} [maintenanceType]
 * @property {string} [description]
 * @property {import('./Asset').AssetData} [asset]
 * @property {string} [maintenanceDate]
 * @property {number} [cost]
 * @property {string} [status]
 * @property {string} [nextMaintenanceDate]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

export class Maintenance {
    /**
     * @param {MaintenanceData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.maintenanceType = data.maintenanceType || '';
        this.description = data.description || '';
        // Avoid deep recursion if not needed, or check if asset is just an ID
        this.asset = data.asset ? new Asset(data.asset) : null;
        this.maintenanceDate = data.maintenanceDate || null;
        this.cost = data.cost || 0.0;
        this.status = data.status || 'SCHEDULED';
        this.nextMaintenanceDate = data.nextMaintenanceDate || null;
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
    }
}
