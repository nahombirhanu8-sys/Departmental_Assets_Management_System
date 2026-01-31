/**
 * @typedef {Object} StudentData
 * @property {number} [id]
 * @property {string} [firstName]
 * @property {string} [lastName]
 * @property {string} [studentNumber]
 * @property {string} [email]
 * @property {import('./AppUser').AppUserData} [user]
 */

export class Student {
    /**
     * @param {StudentData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.firstName = data.firstName || '';
        this.lastName = data.lastName || '';
        this.studentNumber = data.studentNumber || '';
        this.email = data.email || '';
        // Avoid circular dependency import issues by checking if data.user exists but not instantiating strictly if not needed
        // or accept that modules might be partial during load. 
        // For simplicity in JS, we often don't instantiate the circular parent/child to avoid infinite recursion if the JSON is fully populated.
        this.user = data.user || null;
    }
}
