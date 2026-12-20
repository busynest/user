import { describe, expect, it, vi } from 'vitest';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn((config: object) => ({ name: '[DEFAULT]', options: config }))
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({
    currentUser: null,
    useDeviceLanguage() { return undefined; }
  })),
  onAuthStateChanged: vi.fn(() => () => undefined),
  signInWithEmailAndPassword: vi.fn(),
  sendPasswordResetEmail: vi.fn(),
  sendEmailVerification: vi.fn(),
  signOut: vi.fn(),
  GoogleAuthProvider: class GoogleAuthProvider {},
  signInWithPopup: vi.fn(),
  signInWithRedirect: vi.fn(async () => undefined),
  getRedirectResult: vi.fn(async () => null)
}));

vi.mock('firebase/firestore', () => ({ getFirestore: vi.fn(() => ({})) }));
vi.mock('firebase/storage', () => ({ getStorage: vi.fn(() => ({})) }));
vi.mock('firebase/analytics', () => ({
  getAnalytics: vi.fn(() => ({})),
  isSupported: vi.fn(async () => false),
  logEvent: vi.fn()
}));

import { inputStyle } from '../../../base/webcomponents/form/css/input.js';
import { buttonStyle } from '../../../base/webcomponents/form/css/button.js';
import { noticeStyle } from '../../../base/webcomponents/form/css/notice.js';
import { toggleStyle as formToggleStyle } from '../../../base/webcomponents/form/css/toggle.js';
import { exitStyle } from '../../../base/webcomponents/drawer/css/exit.js';
import { lineStyle } from '../../../base/webcomponents/drawer/css/paragraph.js';
import { drawerStyle } from '../../../base/webcomponents/drawer/css/drawer.js';
import { UserDrawer } from '../../../base/webcomponents/drawer/drawer.js';
import { EmailVerify } from '../../../base/webcomponents/settings/input/verify.js';
import { animation } from '../../../base/webcomponents/css/animation.js';
import { navigation } from '../../../base/webcomponents/settings/css/navigation.js';
import { iconStyles } from '../../../base/webcomponents/icon/css/icon.js';
import { UserIcon } from '../../../base/webcomponents/icon/icon.js';

const radius = 'var(--pwa_radius, 6px)';
const controlBorder = '1px solid var(--pwa_border_color, #8d8870)';

function rule(cssText: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = cssText.match(new RegExp(`${escaped}\\s*\\{[^}]*\\}`));
  expect(match, selector).toBeTruthy();
  return match![0];
}

function drawerCss(): string {
  return UserDrawer.styles.map((style) => style.cssText).join('\n');
}

function verifyCss(): string {
  return EmailVerify.styles.map((style) => style.cssText).join('\n');
}

function iconCss(): string {
  return UserIcon.styles.map((style) => style.cssText).join('\n');
}

describe('drawer control borders', () => {

  it('rounds fields and outlined buttons with --pwa_radius', () => {
    const input = rule(inputStyle.cssText, 'select');
    expect(input).toContain(`border-radius:            ${radius}`);
    expect(input).toContain('border:                   1px solid var(--pwa_input_border_color, var(--pwa_border_color, #8d8870))');

    const action = rule(buttonStyle.cssText, '.action-button');
    expect(action).toContain(`border-radius:        ${radius}`);
    expect(action).toContain('border-width:         1px');
    expect(action).toContain('border-color:         var(--pwa_action_border_color, #214f34)');

    const google = rule(buttonStyle.cssText, '.google');
    expect(google).toContain(`border-radius:        ${radius}`);
    expect(google).toContain('border:               1px solid var(--pwa_google_border_color, var(--pwa_border_color, #8d8870))');
    expect(google.includes('#747775')).toBe(false);

    const saving = rule(buttonStyle.cssText, '.saving');
    expect(saving).toContain(`border-radius:      ${radius}`);
    expect(saving).toContain(`border:             ${controlBorder}`);

    const submit = rule(buttonStyle.cssText, '.submit');
    expect(submit).toContain(`border-radius:      ${radius}`);
    expect(submit).toContain('border:             1px solid var(--pwa_action_border_color, #214f34)');
  });

  it('matches Close and signed-in drawer controls to the same border and radius', () => {
    const close = rule(exitStyle.cssText, '.close');
    expect(close).toContain(`border-radius:          var(--pwa_close_radius, ${radius})`);
    expect(close).toContain(`border:                 var(--pwa_close_border, ${controlBorder})`);

    const links = rule(lineStyle.cssText, '.setLog > button.settings');
    expect(links).toContain(`border:         ${controlBorder}`);
    expect(links).toContain(`border-radius:  ${radius}`);

    const leave = rule(lineStyle.cssText, '.setLog > button');
    expect(leave).toContain(`border:         ${controlBorder}`);
    expect(leave).toContain(`border-radius:  ${radius}`);

    const slotted = rule(drawerCss(), 'slot > button');
    expect(slotted).toContain(`border:                   ${controlBorder}`);
    expect(slotted).toContain(`border-radius:            ${radius}`);

    const notice = rule(noticeStyle.cssText, '.notice');
    expect(notice).toContain(`border:               ${controlBorder}`);
    expect(notice).toContain(`border-radius:        ${radius}`);

    const verify = rule(verifyCss(), '.notice');
    expect(verify).toContain(`border:               ${controlBorder}`);
    expect(verify).toContain(`border-radius:        ${radius}`);
  });

  it('keeps section dividers and the drawer shell on their own tokens', () => {
    const exit = rule(exitStyle.cssText, '.exit');
    expect(exit).toContain('border-bottom:          1px solid var(--pwa_line_color, #e3daca)');

    const toggle = rule(formToggleStyle.cssText, '.new');
    expect(toggle).toContain('border-top:         1px solid var(--pwa_line_color, #e3daca)');

    const googleBand = rule(buttonStyle.cssText, '.google-band');
    expect(googleBand).toContain('border-top:           1px solid var(--pwa_line_color, #e3daca)');
    expect(googleBand).toContain('padding-top:          14px');
    expect(googleBand).toContain('margin-top:           6px');
    expect(googleBand).toContain('width:                100%');

    const shell = rule(drawerStyle.cssText, '.userDrawer');
    expect(shell).toContain('border-radius:          var(--pwa_drawer_border-radius, 0 0 18px 18px)');
    expect(shell.includes(radius)).toBe(false);

    const wrapper = rule(drawerStyle.cssText, '.drawer-face > .spec > .wrapper');
    expect(wrapper).toContain('margin: 6px 0 12px');
    expect(wrapper.includes('margin: 20px 0 12px')).toBe(false);

    const content = rule(animation.cssText, '.content');
    expect(content).toContain('padding:                                8px 0 0');
  });

  it('rounds settings tabs, the login card, and the signed-out icon with --pwa_radius', () => {
    const tab = rule(navigation.cssText, 'nav > ul > li > button');
    expect(tab).toContain(`border-radius:    ${radius} ${radius} 0 0`);

    const wrapper = rule(animation.cssText, '.wrapper');
    expect(wrapper).toContain(`border-radius:                          ${radius}`);
    expect(wrapper.includes('border-radius:                          8px')).toBe(false);

    const inner = rule(animation.cssText, '.inner');
    expect(inner).toContain(`border-radius:                          0 0 ${radius} ${radius}`);
    expect(inner.includes('14px')).toBe(false);

    const drawerInner = rule(animation.cssText, ':host(user-drawer) .inner');
    expect(drawerInner).toContain('border-radius:                          0');

    const login = iconStyles.cssText.match(/(?:^|\n)\s*\.login\s*\{[^}]*\}/);
    expect(login).toBeTruthy();
    expect(login![0]).toContain(`border-radius:            var(--pwa_icon_radius, ${radius})`);

    const avatar = iconStyles.cssText.match(/(?:^|\n)\s*\.icon\s*\{[^}]*\}/);
    expect(avatar).toBeTruthy();
    expect(avatar![0]).toContain('border-radius:            50%');

    expect(iconCss()).toContain(`:host { border-radius: var(--pwa_icon_radius, ${radius}); }`);
    expect(iconCss().includes('border-radius: 10px')).toBe(false);
  });

});
