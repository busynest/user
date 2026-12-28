import { CSSResultArray, LitElement } from 'lit';
import { AppState } from '../../store.js';
declare const UserVerified_base: (new (...args: any[]) => {
    _storeUnsubscribe: import("redux").Unsubscribe;
    connectedCallback(): void;
    disconnectedCallback(): void;
    stateChanged(_state: {
        session: {
            login: boolean;
            drawer: boolean;
            registerOne: boolean;
            registerTwo: boolean;
            settings: string;
            verified: boolean;
            name: string;
            email: string;
            photoURL: string;
        };
    }): void;
    readonly isConnected: boolean;
}) & typeof LitElement;
export declare class UserVerified extends UserVerified_base {
    private login;
    private verified;
    constructor();
    connectedCallback(): void;
    stateChanged(state: AppState): void;
    static get styles(): CSSResultArray;
    protected render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'user-verified': UserVerified;
    }
}
export {};
//# sourceMappingURL=verified.d.ts.map