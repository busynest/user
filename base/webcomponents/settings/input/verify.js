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
import { state } from 'lit/decorators.js';
import { connect } from 'pwa-helpers';
import store from '../../../store.js';
import { sendVerification } from '../../../api/verify.js';
import { userMessage } from '../../../firebase/message.js';
import { buttonStyle } from '../../form/css/button.js';
import { tapStyle } from '../../css/tap.js';
import { verifiedMark, verifiedStyle } from '../../form/verified.js';
/** Required - seconds before another verification email. Matches email-reset. */
const verifyWait = 45;
/** Required - sentence after Firebase accepts the message. */
const sentMessage = 'Check your inbox for the verification email.';
export class EmailVerify extends connect(store)(LitElement) {
    constructor() {
        super();
        this.login = false;
        this.verified = false;
        this.email = '';
        this.status = '';
        this.tone = '';
        this.busy = false;
        this.cooldown = 0;
        this.timer = 0;
        // Required - cancel native submit, then send the verification email
        this.resend = async (event) => {
            event.preventDefault();
            if (this.busy || this.cooldown > 0 || this.verified)
                return;
            this.busy = true;
            this.tone = '';
            this.status = '';
            try {
                const sent = await sendVerification();
                if (sent)
                    this.showSent();
            }
            catch (error) {
                this.showFirebase(error);
            }
            finally {
                this.busy = false;
            }
        };
    }
    disconnectedCallback() {
        this.clearWait();
        super.disconnectedCallback();
    }
    stateChanged(state) {
        this.login = Boolean(state.session.login);
        this.verified = Boolean(state.session.verified);
        this.email = state.session.email ?? '';
        this.hidden = !this.login;
        if (this.verified)
            this.clearWait();
    }
    static get styles() {
        return [
            buttonStyle,
            tapStyle,
            verifiedStyle,
            css `

        :host {
          display:            block;
          box-sizing:         border-box;
          width:              100%;
          min-width:          0;
          max-width:          min(100%, var(--pwa_max_width, 400px));
          margin-inline:      auto;
          padding-inline:     var(--pwa_inset, 0px);
        }

        .notice {
          margin:               4px 0 8px;
          padding:              14px 0 16px;
          color:                var(--pwa_label_text_color, #1c2430);
          background:           var(--pwa_nav_on_background, #f2f2f2);
          border:               1px solid var(--pwa_border_color, #8d8870);
          border-radius:        var(--pwa_radius, 6px);
        }

        .lead,
        .row {
          padding:              0;
          box-sizing:           border-box;
        }

        .lead {
          margin:               0;
          font-size:            0.95rem;
          line-height:          1.45;
        }

        .row {
          display:              flex;
          align-items:          center;
          justify-content:      center;
          gap:                  8px;
          flex-wrap:            wrap;
          margin:               0 0 8px;
        }

        .mail {
          font-weight:          600;
          overflow-wrap:        anywhere;
        }

        .notice.ok {
          color:                var(--pwa_action_background_color, #2a6b45);
        }

        /* Required - live region stays in the tree. Idle layout stays put. */
        .status {
          margin:               8px 0 0;
          color:                var(--pwa_label_text_color, #1c2430);
          font-size:            0.95rem;
          line-height:          1.4;
        }

        .status:not(.on) {
          position:             absolute;
          width:                1px;
          height:               1px;
          padding:              0;
          margin:               -1px;
          overflow:             hidden;
          clip:                 rect(0, 0, 0, 0);
          white-space:          nowrap;
          border:               0;
        }

        .status.error { color: var(--pwa_close_color, #9a3b32); }

        .status:focus { outline: 0; }

        .status:focus-visible {
          outline:              2px solid var(--pwa_focus, #1c2430);
          outline-offset:       2px;
        }

        button.action-button {
          display:              block;
          /* Required - pull across the notice border so the button matches the field column. */
          width:                calc(100% + 2px);
          max-width:            none;
          min-width:            0;
          margin:               12px -1px 0;
        }

        button.action-button:disabled {
          cursor:               default;
          opacity:              0.72;
        }

      `
        ];
    }
    lead() {
        if (this.email)
            return `${this.email} is not verified yet. You can still sign in.`;
        return 'This email is not verified yet. You can still sign in.';
    }
    buttonLabel() {
        if (this.busy)
            return 'Sending…';
        if (this.cooldown > 0)
            return `Send again in ${this.cooldown}s`;
        return 'Resend verification email';
    }
    render() {
        if (!this.login)
            return html ``;
        if (this.verified) {
            return html `
        <div class="notice ok" part="notice">
          <p class="row">
            <span class="mail">${this.email}</span>
            ${verifiedMark}
          </p>
        </div>
      `;
        }
        const described = 'pwa-verify-status';
        return html `
      <div class="notice" part="notice">

        <p class="row">
          <span class="mail">${this.email}</span>
          <span class="unverified" part="unverified">Not verified</span>
        </p>

        <p class="lead">${this.lead()}</p>

        <form novalidate @submit="${this.resend}">

          <p
            id="pwa-verify-status"
            part="status"
            class="status ${this.status ? 'on' : ''} ${this.tone}"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            tabindex="-1">${this.status}</p>

          <button
            type="submit"
            part="submit"
            class="action-button"
            aria-describedby="${described}"
            aria-busy="${this.busy ? 'true' : 'false'}"
            ?disabled="${this.busy || this.cooldown > 0}">${this.buttonLabel()}</button>

        </form>

      </div>
    `;
    }
    // Required - one sentence, then the same 45s wait as email-reset
    showSent() {
        this.tone = '';
        this.status = sentMessage;
        this.cooldown = verifyWait;
        this.armCooldown();
        void this.updateComplete.then(() => { this.focusStatus(); });
    }
    // Required - Firebase codes stay on the event. The sentence is the friendly one.
    showFirebase(error) {
        this.tone = 'error';
        this.status = userMessage(error);
        void this.updateComplete.then(() => { this.focusStatus(); });
    }
    focusStatus() {
        const status = this.renderRoot.querySelector('#pwa-verify-status');
        status?.focus();
    }
    clearWait() {
        window.clearInterval(this.timer);
        this.timer = 0;
        this.cooldown = 0;
    }
    armCooldown() {
        window.clearInterval(this.timer);
        this.timer = window.setInterval(() => {
            if (this.cooldown <= 1) {
                this.cooldown = 0;
                window.clearInterval(this.timer);
                this.timer = 0;
                return;
            }
            this.cooldown -= 1;
        }, 1000);
    }
}
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "login", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "verified", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "email", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "status", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "tone", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "busy", void 0);
__decorate([
    state(),
    __metadata("design:type", Object)
], EmailVerify.prototype, "cooldown", void 0);
customElements.define('email-verify', EmailVerify);
//# sourceMappingURL=verify.js.map