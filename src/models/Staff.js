import { OrganizationalUnit } from './OrganizationalUnit';

/**
 * @typedef {Object} StaffData
 * @property {number} [id]
 * @property {string} [firstName]
 * @property {string} [lastName]
 * @property {string} [email]
 * @property {string} [phoneNumber]
 * @property {string} [position]
 * @property {import('./OrganizationalUnit').OrganizationalUnitData} [organizationalUnit]
 * @property {string} [status]
 * @property {Array} [transactions]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 * @property {import('./AppUser').AppUserData} [user]
 */

export class Staff {
    /**
     * @param {StaffData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.firstName = data.firstName || '';
        this.lastName = data.lastName || '';
        this.email = data.email || '';
        this.phoneNumber = data.phoneNumber || '';
        this.position = data.position || '';
        this.organizationalUnit = data.organizationalUnit ? new OrganizationalUnit(data.organizationalUnit) : null;
        this.status = data.status || 'ACTIVE';
        this.transactions = data.transactions || []; // Keeping as array of data/objects to avoid heavy circular deps with Transaction
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
        this.user = data.user || null;
    }
}
