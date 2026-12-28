import { beforeEach, describe, expect, it, vi } from 'vitest';

const firebase = vi.hoisted(() => {
  const listeners = new Set<(user: unknown) => void>();

  function make(emailVerified: boolean) {
    return {
      uid: '1',
      displayName: 'Ada',
      email: 'ada@example.com',
      photoURL: null as string | null,
      emailVerified,
      reload: vi.fn(async () => undefined)
    };
  }

  return {
    listeners,
    currentUser: null as null | ReturnType<typeof make>,
    make,
    emit(user: null | ReturnType<typeof make>) {
      firebase.currentUser = user;
      firebase.listeners.forEach((callback) => callback(user));
    }
  };
});

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn((config: object) => ({ name: '[DEFAULT]', options: config }))
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({
    get currentUser() { return firebase.currentUser; },
    useDeviceLanguage() { return undefined; }
  })),
  onAuthStateChanged: vi.fn((_auth: unknown, callback: (user: unknown) => void) => {
    firebase.listeners.add(callback);
    callback(firebase.currentUser);
    return () => { firebase.listeners.delete(callback); };
  }),
  signInWithEmailAndPassword: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  signOut: vi.fn(),
  GoogleAuthProvider: class GoogleAuthProvider {},
  signInWithPopup: vi.fn(),
  signInWithRedirect: vi.fn(async () => undefined),
  getRedirectResult: vi.fn(async () => null)
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  doc: vi.fn(),
  deleteDoc: vi.fn()
}));

vi.mock('firebase/storage', () => ({
  getStorage: vi.fn(() => ({})),
  deleteObject: vi.fn(),
  listAll: vi.fn(async () => ({ items: [], prefixes: [] })),
  ref: vi.fn()
}));

vi.mock('firebase/analytics', () => ({
  getAnalytics: vi.fn(() => ({})),
  isSupported: vi.fn(async () => false),
  logEvent: vi.fn()
}));

import { initialize } from '../../../base/firebase/authentication.js';
import '../../../base/firebase/interface.js';
import '../../../base/webcomponents/verified/verified.js';
import '../../../base/webcomponents/drawer/drawer.js';

type LitEl = HTMLElement & { updateComplete: Promise<unknown> };

function mark(el: HTMLElement) {
  return el.shadowRoot!.querySelector('[part="verified"]') as HTMLElement | null;
}

describe('user-verified', () => {

  beforeEach(() => {
    firebase.currentUser = null;
    document.body.replaceChildren();
    initialize({
      config: {
        apiKey: 'test',
        authDomain: 'test.firebaseapp.com',
        projectId: 'test'
      }
    });
    firebase.emit(null);
  });

  it('renders nothing when signed out', async () => {
    const el = document.createElement('user-verified') as LitEl;
    document.body.append(el);
    await el.updateComplete;
    expect(el.hidden).toBe(true);
    expect(mark(el)).toBeNull();
    expect(el.shadowRoot!.textContent?.trim()).toBe('');
  });

  it('renders nothing when signed in and unverified', async () => {
    firebase.emit(firebase.make(false));
    const el = document.createElement('user-verified') as LitEl;
    document.body.append(el);
    await el.updateComplete;
    expect(el.hidden).toBe(true);
    expect(mark(el)).toBeNull();
  });

  it('renders the verified check when signed in and verified', async () => {
    firebase.emit(firebase.make(true));
    const el = document.createElement('user-verified') as LitEl;
    document.body.append(el);
    await el.updateComplete;
    expect(el.hidden).toBe(false);
    const check = mark(el);
    expect(check).toBeTruthy();
    expect(check!.getAttribute('aria-label')).toBe('Email verified');
    expect(check!.getAttribute('role')).toBe('img');
  });

  it('shows the check in the drawer header only when verified', async () => {
    firebase.emit(firebase.make(false));
    const drawer = document.createElement('user-drawer') as LitEl;
    document.body.append(drawer);
    await drawer.updateComplete;
    const host = drawer.shadowRoot!.querySelector('h2 user-verified') as LitEl;
    expect(host).toBeTruthy();
    expect(host.getAttribute('exportparts')).toBe('verified');
    await host.updateComplete;
    expect(mark(host)).toBeNull();

    firebase.emit(firebase.make(true));
    await drawer.updateComplete;
    await host.updateComplete;
    expect(mark(host)?.getAttribute('aria-label')).toBe('Email verified');
  });

});
