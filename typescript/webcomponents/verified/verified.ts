import { CSSResultArray, LitElement, css, html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { connect } from 'pwa-helpers/connect-mixin.js';

import { store, AppState } from '../../store.js';
import { applyFirebaseConfig } from '../../firebase/attribute.js';
import { verifiedMark, verifiedStyle } from '../form/verified.js';

@customElement('user-verified')
export class UserVerified extends connect(store)(LitElement) {

  @state() private login = false;
  @state() private verified = false;

  constructor() { super(); }

  override connectedCallback(): void {
    applyFirebaseConfig(this);
    super.connectedCallback();
  }

  stateChanged(state: AppState) {
    this.login = Boolean(state.session.login);
    this.verified = Boolean(state.session.verified);
    this.hidden = !(this.login && this.verified);
  }

  static get styles(): CSSResultArray {
    return [
      verifiedStyle,
      css`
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

  protected render() {
    if (!this.login || !this.verified) return html``;
    return verifiedMark;
  }

}

declare global {
  interface HTMLElementTagNameMap {
    'user-verified': UserVerified;
  }
}
