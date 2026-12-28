var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { LitElement, css, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { connect } from 'pwa-helpers/connect-mixin.js';
import { store } from '../../store.js';
import { applyFirebaseConfig } from '../../firebase/attribute.js';
import { verifiedMark, verifiedStyle } from '../form/verified.js';
let UserVerified = class UserVerified extends connect(store)(LitElement) {
    constructor() {
        super();
        this.login = false;
        this.verified = false;
    }
    connectedCallback() {
        applyFirebaseConfig(this);
        super.connectedCallback();
    }
    stateChanged(state) {
        this.login = Boolean(state.session.login);
        this.verified = Boolean(state.session.verified);
        this.hidden = !(this.login && this.verified);
    }
    static get styles() {
        return [
            verifiedStyle,
            css `
        :host {
          display:              inline-flex;
          align-items:          center;
          vertical-align:       middle;
        }

        :host([hidden]) {
          display:              none;
        }
      `
        ];
    }
    render() {
        if (!this.login || !this.verified)
            return html ``;
        return verifiedMark;
    }
};
__decorate([
    state(),
    __metadata("design:type", Object)
], UserVerified.prototype, "login", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], UserVerified.prototype, "verified", void 0);
UserVerified = __decorate([
    customElement('user-verified'),
    __metadata("design:paramtypes", [])
], UserVerified);
export { UserVerified };
//# sourceMappingURL=verified.js.map