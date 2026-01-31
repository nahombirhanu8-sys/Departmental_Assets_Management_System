import { AppUser } from './AppUser';
import { Asset } from './Asset';
import { OrganizationalUnit } from './OrganizationalUnit';

/**
 * @typedef {Object} AssetRequestData
 * @property {number} [id]
 * @property {import('./AppUser').AppUserData} [requester]
 * @property {import('./Asset').AssetData} [asset]
 * @property {number} [quantity]
 * @property {string} [status]
 * @property {string} [reason]
 * @property {string} [requestDate]
 * @property {string} [decisionDate]
 * @property {import('./AppUser').AppUserData} [approver]
 * @property {import('./OrganizationalUnit').OrganizationalUnitData} [organizationalUnit]
 */

export class AssetRequest {
    /**
     * @param {AssetRequestData} data 
     */
    constructor(data = {}) {
        this.id = data.id || null;
        this.requester = data.requester ? new AppUser(data.requester) : null;
        this.asset = data.asset ? new Asset(data.asset) : null;
        this.quantity = data.quantity || 1;
        this.status = data.status || 'PENDING';
        this.reason = data.reason || '';
        this.requestDate = data.requestDate || null;
        this.decisionDate = data.decisionDate || null;
        this.approver = data.approver ? new AppUser(data.approver) : null;
        this.organizationalUnit = data.organizationalUnit ? new OrganizationalUnit(data.organizationalUnit) : null;
    }
}
