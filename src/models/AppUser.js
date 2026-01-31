import { OrganizationalUnit } from './OrganizationalUnit';
import { Role } from './Role';
import { Staff } from './Staff';
import { Student } from './Student';

/**
 * @typedef {Object} AppUserData
 * @property {number} [id]
 * @property {string} [username]
 * @property {boolean} [enabled]
 * @property {import('./OrganizationalUnit').OrganizationalUnitData} [organizationalUnit]
 * @property {import('./Role').RoleData[]} [roles]
 * @property {import('./Staff').StaffData} [staff]
 * @property {import('./Student').StudentData} [student]
 */

export class AppUser {
    /**
     * @param {AppUserData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.username = data.username || '';
        this.enabled = data.enabled !== undefined ? data.enabled : true;
        this.organizationalUnit = data.organizationalUnit ? new OrganizationalUnit(data.organizationalUnit) : null;
        this.roles = data.roles ? data.roles.map(r => new Role(r)) : [];
        this.staff = data.staff ? new Staff(data.staff) : null;
        this.student = data.student ? new Student(data.student) : null;
    }
}
