import { beforeEach, describe, expect, it, vi } from 'vitest';

const firebase = vi.hoisted(() => {
  return {
    currentUser: null as null | {
      uid: string;
      displayName: string;
      email: string;
      photoURL: null;
      emailVerified: boolean;
    },
    authListeners: [] as Array<(user: unknown) => void>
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
    firebase.authListeners.push(callback);
    callback(firebase.currentUser);
    return () => undefined;
  }),
  signInWithEmailAndPassword: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  signOut: vi.fn(async () => undefined),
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
import store from '../../../base/store.js';
import { accEmail, accName, closeSign, openSign, userAuth } from '../../../base/redux/session.js';
import { openDrawer } from '../../../base/api/drawer.js';
import '../../../base/webcomponents/drawer/drawer.js';

type DrawerEl = HTMLElement & { updateComplete: Promise<unknown> };

const ada = {
  uid: '1',
  displayName: 'Ada',
  email: 'ada@example.com',
  photoURL: null,
  emailVerified: true
};

function authChanged(user: typeof ada | null): void {
  firebase.currentUser = user;
  for (const listener of firebase.authListeners) listener(user);
}

function title(drawer: DrawerEl): string {
  return drawer.shadowRoot!.querySelector('.who')!.textContent!.trim();
}

function accountMenu(drawer: DrawerEl): HTMLElement {
  return drawer.shadowRoot!.querySelector('.setLog') as HTMLElement;
}

function loginForm(drawer: DrawerEl): HTMLElement {
  return drawer.shadowRoot!.querySelector('.spec') as HTMLElement;
}

async function finishClose(drawer: DrawerEl): Promise<void> {
  const sheet = drawer.shadowRoot!.querySelector('.userDrawer') as HTMLElement;
  await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  await drawer.updateComplete;
  for (let i = 0; i < 3; i++) {
    sheet.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform', bubbles: true }));
    await drawer.updateComplete;
    await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
  }
}

describe('drawer sign-out', () => {

  beforeEach(() => {
    firebase.currentUser = null;
    document.body.replaceChildren();
    store.dispatch(userAuth(false));
    store.dispatch(closeSign());
    store.dispatch(accName(''));
    store.dispatch(accEmail(''));
    initialize({
      config: {
        apiKey: 'test',
        authDomain: 'test.firebaseapp.com',
        projectId: 'test'
      }
    });
  });

  it('closes an open drawer on external sign-out and shows login after the close', async () => {
    const drawer = document.createElement('user-drawer') as DrawerEl;
    document.body.append(drawer);
    await drawer.updateComplete;

    authChanged(ada);
    await drawer.updateComplete;
    openDrawer();
    await drawer.updateComplete;
    expect(drawer.hasAttribute('drawer')).toBe(true);
    expect(title(drawer)).toBe('Ada');
    expect(accountMenu(drawer).hasAttribute('on')).toBe(true);

    authChanged(null);
    await drawer.updateComplete;

    expect(drawer.hasAttribute('drawer')).toBe(false);
    expect(title(drawer)).toBe('Ada');
    expect(accountMenu(drawer).hasAttribute('on')).toBe(true);

    await finishClose(drawer);

    expect(title(drawer)).toBe('Login');
    expect(accountMenu(drawer).hasAttribute('on')).toBe(false);
    expect(loginForm(drawer).hasAttribute('on')).toBe(true);
  });

  it('does not close a logged-out drawer when auth first reports signed out', async () => {
    const drawer = document.createElement('user-drawer') as DrawerEl;
    document.body.append(drawer);
    await drawer.updateComplete;

    openDrawer();
    await drawer.updateComplete;
    expect(drawer.hasAttribute('drawer')).toBe(true);
    expect(title(drawer)).toBe('Login');

    authChanged(null);
    await drawer.updateComplete;

    expect(drawer.hasAttribute('drawer')).toBe(true);
    expect(title(drawer)).toBe('Login');
    expect(loginForm(drawer).hasAttribute('on')).toBe(true);
    expect(accountMenu(drawer).hasAttribute('on')).toBe(false);
  });

  it('shows login when the drawer reopens before a logout close finishes', async () => {
    const drawer = document.createElement('user-drawer') as DrawerEl;
    document.body.append(drawer);
    await drawer.updateComplete;

    authChanged(ada);
    await drawer.updateComplete;
    store.dispatch(openSign());
    await drawer.updateComplete;
    expect(title(drawer)).toBe('Ada');

    authChanged(null);
    await drawer.updateComplete;
    expect(drawer.hasAttribute('drawer')).toBe(false);
    expect(title(drawer)).toBe('Ada');

    openDrawer();
    await drawer.updateComplete;

    expect(drawer.hasAttribute('drawer')).toBe(true);
    expect(title(drawer)).toBe('Login');
    expect(accountMenu(drawer).hasAttribute('on')).toBe(false);
    expect(loginForm(drawer).hasAttribute('on')).toBe(true);
  });

});
