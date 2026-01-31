/**
 * @typedef {Object} RoleData
 * @property {number} [id]
 * @property {string} [name]
 */

export class Role {
    /**
     * @param {RoleData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.name = data.name || '';
    }
}
