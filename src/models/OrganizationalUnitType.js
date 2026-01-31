/**
 * @typedef {Object} OrganizationalUnitTypeData
 * @property {number} [id]
 * @property {string} [publicId]
 * @property {string} [name]
 * @property {string} [description]
 * @property {number} [status]
 * @property {string} [createTime]
 * @property {string} [updateTime]
 */

export class OrganizationalUnitType {
    /**
     * @param {OrganizationalUnitTypeData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.publicId = data.publicId || null;
        this.name = data.name || '';
        this.description = data.description || '';
        this.status = data.status !== undefined ? data.status : 1;
        this.createTime = data.createTime || null;
        this.updateTime = data.updateTime || null;
    }
}
