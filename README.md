# pwa-auth

Turnkey Firebase sign-in UI. Drop in the tags. [Demo](https://pwa-authentic.firebaseapp.com).

Six tags. They share one sign-in. MIT.

## Install

```bash
npm install pwa-auth
```

`lit` and `firebase` come along automatically as peer dependencies (npm 7+).

```javascript
import 'pwa-auth';
```

That turns on all six tags. One tag at a time:

```javascript
import 'pwa-auth/icon';
import 'pwa-auth/drawer';
import 'pwa-auth/login';
import 'pwa-auth/settings';
import 'pwa-auth/verified';
import 'pwa-auth/reset';
```

A page with no build step. Lit and Firebase are already in this file.

```html
<script type="module" src="./node_modules/pwa-auth/source/pwa-auth.js"></script>
```

`import 'pwa-auth/production'` is that same file.

| Import | What you get |
| --- | --- |
| `pwa-auth` | All six tags, and the functions below |
| `pwa-auth/icon` | `<user-icon>` only. Class `UserIcon` |
| `pwa-auth/drawer` | `<user-drawer>` only. Class `UserDrawer` |
| `pwa-auth/login` | `<user-login>` only. Class `UserLogin` |
| `pwa-auth/settings` | `<user-settings>` only. Class `UserSettings` |
| `pwa-auth/verified` | `<user-verified>` only. Class `UserVerified` |
| `pwa-auth/reset` | `<email-reset>` only. Class `EmailReset` |
| `pwa-auth/production` | The single file. Same functions as `pwa-auth` |

Works in current Chrome, Edge, Firefox, and Safari. The fields fit any layout, from a phone to a desktop.

## Tags

```html
<user-icon subscribe></user-icon>
<user-drawer subscribe></user-drawer>
<user-login>
  <p slot="content">Signed in.</p>
</user-login>
<user-settings></user-settings>
<user-verified></user-verified>
<email-reset active></email-reset>
```

| Tag | What you set | What it sets | Slots |
| --- | --- | --- | --- |
| `user-icon` | `subscribe` starts the label on Subscribe. `empty` is the picture when there is no photo and no initials. `firebase-config` is the Firebase JSON | | |
| `user-drawer` | `subscribe` starts on sign-up. `hide-google` removes Continue with Google. `url` is the Settings link; leave it off to stay on this page. `firebase-config` as above. Put the tag where it should open. It unrolls down from that spot and does not push the page | `drawer` while open. `sliding` while it moves | `before`, and the default slot, for your own links |
| `user-login` | `subscribe` and `hide-google`, same as the drawer. `firebase-config` as above | | `content` replaces the form after sign-in |
| `user-settings` | `empty` is the picture when the account has none. `firebase-config` as above. Signed out, one line and no fields. Tabs are Photo, Profile, Password, and Delete. Photo is first. Profile is the name, then the email, then verification | | |
| `user-verified` | `firebase-config` as above. The check shows only when the visitor is signed in and the email is verified. Signed out or unverified, it renders nothing | | |
| `email-reset` | `active`, or the form stays blank. Then it emails a reset link for the address in the field | | |

## Events

Listen on `window`. `pwa-drawer-toggle` and `pwa-settings` also fire on `user-drawer`. Cancel `pwa-settings` to keep the drawer open. `userEmailChanged` is the old name for `pwa-email-changed`.

A user is `{ uid, displayName, email, photoURL, emailVerified }` or `null`.

| Event | Detail |
| --- | --- |
| `pwa-auth-changed` | `{ user }` on every sign-in change. `user` is `null` when signed out |
| `pwa-login` | `{ user }` |
| `pwa-logout` | `{ user: null }` |
| `pwa-signup` | `{ user }` |
| `pwa-account-deleted` | `{ uid }` |
| `pwa-profile-updated` | `{ uid, displayName, photoURL }` |
| `pwa-email-changed` | `{ email }` |
| `pwa-password-changed` | `{ uid }` |
| `pwa-reset-sent` | `{ email }`. Same event if no account uses that address |
| `pwa-verification-sent` | `{ email }` |
| `pwa-email-verified` | `{ user }` when the address becomes verified |
| `pwa-auth-error` | `{ code, message }` |
| `pwa-drawer-toggle` | `{ open }` |
| `pwa-settings` | `{ url }`. `url` is empty when Settings stays on this page |
| `userEmailChanged` | `{ email }`. Old name |

`eventName` is those strings in one object. `PwaEventMap` pairs each name with its event.

## Functions

```javascript
import { initialize, getCurrentUser, onUserChanged, openDrawer, closeDrawer } from 'pwa-auth';
```

| Function | Returns |
| --- | --- |
| `initialize({ config, app, actionCodeSettings })` | The Firebase app. Pass `config`, or an `app` you already started. `actionCodeSettings` is the link in the verification email |
| `getCurrentUser()` | The user object, or `null` |
| `onUserChanged(fn)` | Calls `fn` with the user object. Returns a function that stops the calls |
| `openDrawer()` | Opens the drawer |
| `closeDrawer()` | Closes the drawer |
| `toggleDrawer()` | Opens it if shut, closes it if open |
| `sendVerification()` | `true` if the verification email went out, `false` if it was already verified |
| `isEmailVerified()` | `true` or `false` after a reload |
| `logOut()` | Signs out |
| `reauthenticate(password)` | `true` if that password matches the current account |
| `logAccount()` | Counts a new account, if Analytics is on |
| `logAccountDelete()` | Counts a deleted account, if Analytics is on |
| `deleteDocument(collection, id)` | Deletes that Firestore document |
| `pwaDrawerToggle()` | Closes the drawer |

Also exported: `firebaseConfig`, `application`, `db`, `storage`, `auth`. `user` is only a snapshot from startup. Use `getCurrentUser()`.

## Look

Set these on the element. `--pwa_background` replaces the older background names `--pwa_drawer_background_color`, `--pwa_settings_background_color`, and `--section_background_color`.

| Variable | What it does | Default |
| --- | --- | --- |
| `--pwa_inset` | Space between the element's edge and its fields | `0` |
| `--pwa_max_width` | Widest the form gets. Centered | `400px` |
| `--pwa_slide` | Animation length. `0s` when the visitor prefers less motion | `2s` |
| `--pwa_background` | Background | white |
| `--pwa_input_background_color` | Field fill | white |
| `--pwa_drawer_text_color` | Text | `#1c2430` |
| `--pwa_label_text_color` | Labels | `#1c2430` |
| `--pwa_header_color` | Settings title | `#1c2430` |
| `--pwa_line_color` | Section dividers | `#e3daca` |
| `--pwa_border_color` | Outlined control borders | `#8d8870` |
| `--pwa_input_border_color` | Field border. Dark enough to see on white | `--pwa_border_color`, `#8d8870` |
| `--pwa_radius` | Control corners | `6px` |
| `--pwa_focus` | Focus outline | `#1c2430` |
| `--pwa_nav_button_color` | Quiet text | `#4e5b6a` |
| `--pwa_nav_highlight_color` | Selected tab text | `#1c2430` |
| `--pwa_nav_on_background` | Selected tab and notice | `#f2f2f2` |
| `--pwa_action_text_color` | Button text | white |
| `--pwa_action_background_color` | Green buttons and links | `#2a6b45` |
| `--pwa_action_border_color` | Button border | `#214f34` |
| `--pwa_close_color` | Errors | `#9a3b32` |
| `--pwa_close_mark` | Drawer close icon | the drawer text, `#1c2430` |
| `--pwa_close_background` | Drawer close button | white |
| `--pwa_close_hover` | Drawer close, pointer over it | `#f2f2f2` |
| `--pwa_close_active` | Drawer close, pressed | `#e7e2d6` |
| `--pwa_close_border` | Drawer close border | `1px solid` `--pwa_border_color` |
| `--pwa_close_radius` | Drawer close corners | `--pwa_radius`, `6px` |
| `--pwa_close_size` | Drawer close tap target | `44px` |
| `--pwa_verified_color` | Verified check | the button green |
| `--pwa_tap` | Shortest a control can be | `44px` |
| `--pwa_icon_background_color` | Icon button | `#2a6b45` |
| `--pwa_icon_hover_color` | Icon button, pointer over it | `#214f34` |
| `--pwa_icon_border` | Icon button border | `0` |
| `--pwa_icon_height` | Signed-out button height | `44px` |
| `--pwa_icon_padding` | Signed-out button padding | `0 18px` |
| `--pwa_icon_radius` | Signed-out button corners | `--pwa_radius`, `6px` |
| `--pwa_icon_font` | Signed-out button font | `"Avenir Next", "Segoe UI", system-ui, sans-serif` |
| `--pwa_icon_diameter` | Signed-in button size | `44px` |
| `--pwa_drawer_position` | Drawer placement. `sticky` or `fixed` if you need that | `relative` |
| `--pwa_drawer_border` | Line under the drawer | `0` |
| `--pwa_drawer_z-index` | Drawer stacking | `5` |
| `--pwa_drawer_border-radius` | Drawer corners | `0 0 18px 18px` |

```css
user-drawer, user-login, user-settings, email-reset {
  --pwa_inset: 16px;
  --pwa_max_width: 400px;
}
```

The drawer unrolls downward and its buttons ride the bottom edge. Nothing animates on page load. Less motion makes that instant. Signing out keeps the open menu until that roll finishes. Focus returns to the account button without scrolling the page. Put the tag between the header and the content. If that parent is a grid, give `user-drawer` that row. `<user-drawer>` defaults to `z-index: 5` (configurable via `--pwa_drawer_z-index`), so a fixed header should use a higher `z-index`. [The roll](docs/drawer-slide.md).

## Accessibility

| What | How |
| --- | --- |
| Open and close | The icon is a button. `aria-expanded` says if the drawer is open. `aria-controls` points at it. Focus moves to Close. Escape closes and focus returns to the button without scrolling the page |
| Closed pieces | A shut drawer, a hidden form, and a hidden settings tab are inert. They are not in the tab order |
| Fields | Each field has a label, autocomplete, and `aria-invalid`. The error is a live region the field names with `aria-describedby` |
| Settings tabs | Arrow keys move across the four tabs |
| Focus | `--pwa_focus` draws the outline. Default text, the green buttons, and the field border meet WCAG AA |
| Motion | `prefers-reduced-motion` sets `--pwa_slide` to `0s` |

## Firebase

Turn on Email/Password. Turn on Google if that button stays. A profile photo is one Storage object, `pwa-auth/{uid}/photo`, replaced on each upload. Only an image file, up to 5 MB, is accepted. The element then keeps the EXIF orientation, scales the long side to at most 1024px, and uploads a JPEG at 0.8 quality. Remove photo clears it. Let the signed-in person read and write that folder. The elements do not write Firestore. The upload control stays disabled until Firebase has a signed-in user.

1. `initialize()` is the one to use.

```javascript
import { initialize } from 'pwa-auth';

initialize({
  config: {
    apiKey: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    authDomain: 'xxxxxxx.xxxxxxx.xxx',
    projectId: 'xxxxxxx',
    storageBucket: 'xxxxxxx.xxxxxxx.xxx',
    messagingSenderId: 'xxxxxxxxxxx',
    appId: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
  }
});
```

2. Or put that same JSON in `firebase-config` on `user-icon`, `user-drawer`, `user-login`, or `user-settings`.

3. Or set `window.process.env.FIREBASE_CONFIG` to that JSON string before pwa-auth loads. If `window.process` is already there, add the value on it.

Use one of these. Once Firebase is connected, another one leaves it as it is.

On iPhone Safari, Google sign-in needs your own domain as `authDomain`. [Google sign-in on iPhone and Safari](docs/google-sign-in-safari.md).

## Analytics (GA4)

Include `measurementId` in the Firebase config you pass to `initialize`, `<user-drawer>`, or `FIREBASE_CONFIG`. `pwa-auth` starts Firebase Analytics when the browser supports it.

| Event | When |
| --- | --- |
| `create_account` | Sign-up. Also `logAccount()` |
| `delete_account` | Account deletion. Also `logAccountDelete()` |

Mark `create_account` as a Key Event in GA4 (**Admin → Events**) to count sign-ups as conversions.

Other `pwa-*` events stay on `window`. Forward them to GA4:

```javascript
for (const name of ['pwa-login', 'pwa-logout', 'pwa-email-verified']) {
  window.addEventListener(name, () => gtag('event', name));
}
```

`logEvent` from `firebase/analytics` does the same job.

## License

MIT. See [license](license). Third-party notices are in [LICENSES.txt](LICENSES.txt).
