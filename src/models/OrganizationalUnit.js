import { OrganizationalUnitType } from './OrganizationalUnitType';

/**
 * @typedef {Object} OrganizationalUnitData
 * @property {number} [id]
 * @property {string} [name]
 * @property {string} [code]
 * @property {string} [description]
 * @property {string} [status]
 * @property {OrganizationalUnitData} [parent]
 * @property {OrganizationalUnitData} [ownedBy]
 * @property {import('./OrganizationalUnitType').OrganizationalUnitTypeData} [unitType]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

export class OrganizationalUnit {
    /**
     * @param {OrganizationalUnitData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.name = data.name || '';
        this.code = data.code || '';
        this.description = data.description || '';
        this.status = data.status || '';
        this.parent = data.parent ? new OrganizationalUnit(data.parent) : null;
        this.ownedBy = data.ownedBy ? new OrganizationalUnit(data.ownedBy) : null;
        this.unitType = data.unitType ? new OrganizationalUnitType(data.unitType) : null;
        this.createdAt = data.createdAt || null;
        this.updatedAt = data.updatedAt || null;
    }
}
