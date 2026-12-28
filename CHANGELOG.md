Change Log
==========
All notable changes to pwa-auth.js will be documented in this file.

# [3.8.12] - 2026-12-28

## Added
- Standalone `<user-verified>` drop-in checkmark. The signed-in `<user-drawer>` header uses it, and `README.md` documents the tag.

## Changed
- Runtime dependencies include `@reduxjs/toolkit` 2.17.0. The bundle uses Rollup 5.2.1.
- The development server pins `koa` 3.3.1 for GHSA-hmmp-q352-cg4j. The lockfile is refreshed, and `npm audit` reports 0 vulnerabilities.

# [3.8.11] - 2026-12-28

## Changed
- The signed-in `<user-drawer>` header shows a small checkmark when the email is verified. The menu no longer shows verification UI.
- `README.md` documents Analytics (GA4): `measurementId`, the built-in `create_account` and `delete_account` events, and forwarding `pwa-*` events.

# [3.8.10] - 2026-12-25

## Changed
- An empty `slot="before"` or default `<slot>` in `<user-drawer>` no longer shows a fallback link. Settings stays first, then Log out, unless the host puts links in those slots.

# [3.8.9] - 2026-12-20

## Changed
- Drawer fields, Close, Google, and the other outlined controls share `--pwa_radius`, default `6px`, and `--pwa_border_color`, default `#8d8870`.
- Settings tabs, the standalone login card, and the signed-out icon use `--pwa_radius`.
- The gap under the drawer header is `14px`. Continue with Google sits under the same divider line as the form switch links.

# [3.8.8] - 2026-12-20

## Changed
- Signing out closes an open `<user-drawer>`. The account menu stays until that roll finishes. Reopening before the close finishes shows login or sign-up.
- The sign-up form no longer shows the password hint. A short password is still rejected.
- An open or sliding `<user-drawer>` uses `--pwa_drawer_z-index`, default `5`. A fixed header should use a higher `z-index`.

# [3.8.7] - 2026-12-19

## Changed
- Runtime dependencies include `@reduxjs/toolkit` 2.16.0. The TypeScript build uses `tslib` 2.9.1.
- The bundle uses Rollup 5, and the compiler is TypeScript 7. Firebase 13 is the development and CI Firebase version.
- CI and publish run on Node 26. Unused Rollup plugins are removed, npm overrides are gone, and `npm audit` reports 0 vulnerabilities.

# [3.8.6] - 2026-12-19

## Fixed
- On iPhone PWAs, the drawer no longer shows a blank band above its header. The leftover status-bar top padding is removed.

# [3.8.5] - 2026-11-21

## Fixed
- Signing in while the drawer is open no longer leaves the log-out button on screen. The close measures the account menu after it lays out.

# [3.8.4] - 2026-11-21

## Changed
- Firebase 13 is now an accepted peer. Firebase 12 is still supported.

# [3.8.3] - 2026-11-21

## Changed
- Login and sign-up switches keep the drawer's top pinned, so only the bottom edge moves. The inner border inside the drawer is removed.

# [3.8.2] - 2026-11-21

## Changed
- The drawer now slides as one sheet, so the inner page no longer drifts against the drawer edge on slower devices.

# [3.8.1] - 2026-11-14

## Added
- A guide for Google sign-in on iPhone Safari: `docs/google-sign-in-safari.md`.

## Changed
- A profile photo stays under 500 KB. The first try is still a 1024px JPEG at quality 0.8. Larger files try lower quality, then a shorter edge. A file that is still 500 KB or more is not uploaded.

# [3.8.0] - 2026-11-06

## Changed
- Settings tabs are Photo, Profile, Password, and Delete. Photo stays first. Profile shows the name, then the email, then verification.

# [3.7.8] - 2026-11-04

## Changed
- The build is `tsc` only. `removeComments` is false, so the compiler emits the `@deprecated` notes on `user` and `userEmailChanged`. `typescript/keep-deprecated.js` is gone.

# [3.7.7] - 2026-11-02

## Changed
- `email-reset` starts empty. Typing an address on a sign-in form no longer fills it. Forgot password on the login form still uses the address in that form.

# [3.7.5] - 2026-11-02

## Added
- A noscript list of similar sign-in products at the end of the site: FirebaseUI, Clerk, Auth0, Supabase Auth UI, Amplify Authenticator, and the archived PWABuilder pwa-auth.

## Changed
- The README and the site open with “Turnkey Firebase sign-in UI. Drop in the tags.” Each HTML page has a title, description, and Open Graph tags.
- UI flags and the account fields the elements read live in one Redux slice, `session`. The unused `development/` folder is gone.
- `intro.md` and `firebase.md` are in `docs/`.

# [3.7.4] - 2026-11-02

## Added
- A demonstration page for each element: drawer, icon, login, reset, and settings.

## Changed
- Profile photo upload on the Icon tab. The preview is a circle. A non-image, or a file over 5 MB, is rejected. The element compresses the photo to a JPEG whose long side is at most 1024px and stores it at `pwa-auth/{uid}/photo`. On iPhone the file chooser opens on the control.

# [3.7.3] - 2026-11-02

## Changed
- Settings tabs roll from the fold. The leaving panel rolls up and the arriving panel rolls down, both on `--pwa_slide` (`2s` `ease-in-out`).

# [3.7.2] - 2026-11-02

## Accessibility
- Keyboard, focus, and ARIA on the sign-in elements. The account button names the drawer, focus moves to Close and returns on Escape, and closed pieces stay out of the tab order. axe-core is clean on the website and the demonstration with the drawer shut and open.

# [3.6.0] - 2026-11-01

## Added
- Continue with Google on the sign-in and sign-up forms. The first Google sign-in creates the Firebase user. A phone, or a blocked popup, uses a redirect. `hide-google` removes the button.

## [Unreleased]

### Fixed
- Drawer login and sign-up slide past each other again. The closed form is absolute, and the transform is 2s.

### Changed
- The drawer rolls open and closed on `--pwa_slide` (`2s` `ease-in-out`). `max-height` runs `0px` ↔ the measured height, and the sheet translates with it so the bottom edge and the controls stay together.

### Added
- `sendEmailVerification` after sign-up, then `pwa-verification-sent` `{ email }`
- `emailVerified` on the public user, and `pwa-email-verified` when a reload sees it become true
- unverified notice on the Profile tab, with Resend verification email, a busy state, and a 45s cooldown
- `sendVerification()` and `isEmailVerified()`
- optional `actionCodeSettings` on `initialize()`, including a continue URL

Sign-in is not blocked when the email is unverified. The host gates on `emailVerified`.

- Social Login Flow
- animated login mascot

# [3.5.0] - 2026-10-29

## Added
- window events: pwa-auth-changed, pwa-login, pwa-logout, pwa-signup, pwa-account-deleted, pwa-profile-updated, pwa-email-changed, pwa-password-changed, pwa-auth-error
- element event: pwa-drawer-toggle { open }
- getCurrentUser(), onUserChanged(), openDrawer(), closeDrawer(), toggleDrawer()
- initialize({ app, config }) and the firebase-config attribute
- vitest for event shape and onUserChanged unsubscribe
- reauthenticate(password) before email, password, and delete

## Changed
- userEmailChanged still fires on window and is deprecated
- types resolve for pwa-auth and pwa-auth/production
- the default entry stays base/export/pwa-auth.js. pwa-auth/production is the Rollup bundle
- lit and firebase are peer dependencies, sideEffects is true, and files lists the publish set
- alerts use short sentences; pwa-auth-error still carries the code
- drawer traps focus, closes on Escape, and exposes ::part
- 320px action buttons wrap
- unused font, face icon, settings icon, alertEmail, and the reset phone field are retired
- hosting headers sit inside hosting; Firestore rules allow only the signed-in owner
- lit and firebase are peers plus devDependencies, not both a dependency and a peer
- storage imports use firebase/storage
- sign-in forms use novalidate so a short email reaches pwa-auth-error
- sign-in uses signInWithEmailAndPassword. Sign-in and sign-up require 6 characters
- drawer max-height is 1.4s ease-in-out. The sheet transforms are 1.5s and 2.2s. The form transform is 2s
- delete removes Storage files and the auth user. The host deletes users/{uid}
- prepublishOnly runs the build. Pushing master runs the publish workflow

# [3.4.11] - 2026-10-28

## Changed
- sign-in uses signInWithEmailAndPassword and requires 6 character passwords
- email, password, and delete ask for the current password and reauthenticate
- delete also removes the Firestore users/{uid} document when it exists
- closed settings sections are not painted
- website config is one window.process assignment
- default npm entry is the Rollup bundle, and publish runs tsc then rollup

# [3.4.10] - 2026-10-28

## Added
- --pwa_tap 44px on drawer, sign-in, settings, and delete controls
- 320px fit for those controls

## Changed
- demonstration page and component chrome use the paper and forest palette
- readme matches the elements, exports, and build path

## Changed
- dependencies aligned with published 3.4.9 (lit, @reduxjs/toolkit; firebase ^12.15.0)
- account delete removes pwa-auth/{uid} files, then logAccountDelete, then the auth user
- sign-in and sign-up read fields on submit
- email change uses verifyBeforeUpdateEmail
- user-login subscribe opens the matching form
- pwa-styles.css uses the variable names the components read

## Removed
- redux-thunk
- drawer slice and images list, retired to typescript/deprecated

# [3.4.8] - 2026-01-21

## Changed
- user-drawer: style anchor tags for before/within slots

## Removed
- user-settings, Box shading

# [3.4.7] - 2026-01-21

## Changed
- public pwaDrawerToggle function
- drawer anchor tags close drawer once clicked

# [3.4.6] - 2026-01-21

## Changed
- user-drawer : public url attribute

# [3.4.5] - 2026-01-21

## Changed
- Button Height set to 40px

## Removed
- Box shading

# [3.3.9] - 2025-11-16

## Changed
- Export Function


# [3.3.8] - 2025-11-09

## Changed
- Upgrade Slide Animations

# [3.3.3] - 2025-10-16

## Changed
- Read Me - update

# [3.3.1] - 2025-10-13

## Added
- webcomponent: `<user-auth>`: static login page

## Changed
- transition animation to page change
- decouple login toggle from redux or duplicate

# [3.2.4] - 2025-10-08

## Added
- Export Redux State to Public
- webcomponent: Login Widget

# [3.2.3] - 2025-10-08

## Added
- Rollup Project Bundle

# [3.2.1] - 2025-10-07

## Changed
- Pipline Logic

# [3.1.1] - 2025-10-07

## Changed
- Two Source Options: ES Modules / Global Scope
- NPM Package Export Names

# [3.0.5] - 2025-10-07

## Changed
- NPM Package to publish from src-javascript with declaration files.

# [3.0.3] - 2025-10-07

## Changed
- NPM Package to publish from src-typescript with declaration files.

# [3.0.1] - 2025-10-06

## Changed
- Project Bundle set to ES Module 
- Eport Redux state from main application package

# [2.0.8] - 2025-09-08

## Changed
- Read Me Instructions Updated
- photo-uploader : design

# [2.0.7] - 2025-09-07

## Added
- Individual Custom Element Package Modules

## Changed
- CSS Custom Properties Default

## Notes
* Both - Client-side and Server-side - Object - Libraries
- in browser: window
- in node.js: global
- in web workers: self
- ECMA Script 2020+: globalThis

# [2.0.6] - 2025-09-07

## Changed
- start.js: default no-image storage, default no-image hyperlink
- default image changed to svg
- user-icon, user-settings: Empty Artwork URL, Property

# [2.0.5] - 2025-09-06

## Changed
- user-icon: login button - line-height configuration
- (Public) Folder to (Website) Project Folder

## Added
- Firebase Functions: - well-rounded, all use.
- Firebase Configuration Object Module
- Partial-Dynamic - an individual export, for each property, of configuration object
- window object

# [2.0.4] - 2025-08-31

## Changed
- updated readme file

## Goals
- Photo Editor
- Password Verifier
- Email Verifier

# [1.2.4] - 2025-08-31

## Changed
- user-icon: property namespace: subscribe
- user-drawer: property namespace: subscribe, settingsURL
- updated ReadMe File
- updated CSS Custom Properties

# [1.1.6] - 2025-08-25

## Changed
- Login Button Standard Height: Medium: 40px
- Drawer Animation: from 3d transition, to max-height mechanism

# [1.1.6] - 2025-08-25

## Changed
- Drawer - should be the custom element itself, not internal wrapper

# [1.0.8] - 2025-08-23

## Changed
- Read me file: updated information
- CSS Custom Variables: update color schemes
- Redux: check and update all connections
- Input: Password: update correctness

## Add
- Element Internals Standard
- Forgot Password Reset

## REMOVED
- Telephone Verification for version 1 simplicity

## [1.0.0] - 2025-08-04

## To Do
- Image Upload Minify
- Image Upload Save Mini-url

## Changed
- Redux/Toolkit Upgrade
- Lit Upgrade
- Demo Index Update
- Firebase Functions
- Custom Elements into Personal Folders
- Profile Section: Too many input, downsize
- Email Section to Verification Section
- Password Section to Security Section
- Remove id's, Replace with class
- CSS Custom Properties
- Drawer Input Design
- Firebase CDN or SDK
- firebase messaging service worker CDN
- Check Analytics Integration
- Input JavaScript Configuration - global let anywhere, or within slot
- Input CSS Custom Properties - global :root anywhere, or within slot
- Custom CSS Properties - namespase for each component
- Merge Duplicate Redux Files
- Visual Effects, CSS Active Content
- Folder Namespace as technology stack
- Redux Frontend / Backend State

### Added
- Firebase Element for Firebase SDK
- Google Firebase Analytics to Initialization
- Firebase Web App to Initialization
- Step Process #1 - Initialize Firebase Object
- Space Saving Freature: Menu Bar: Icon > Active > Text\
- Firebase TypeScript Object - Analytics
- Firebase TypeScript Object - Functions
- Analytics Bootup Logic Check, Fallback, Local, Offline
- Google Tag Manager Conversion - Integrateion
- Content-Photo-Element Uploader
- custom elements - input subdivision
- Firestore Database Structure
- Verify Email moved to custom event listener within firebase function onstate change
- Theme Color Detection
- CORS

### Removed
- Remove Storybook
- Remove Firebase Cloud Messaging (FCM) Integration

## [0.0.14] - 2019-03-24

### Added
- Upgraded to Typescript
- alert user to login when submitting form
- Verify user before submitting form
- Forms prevent default

### Changed
- `<user-drawer>`: create new account toggle,

## [0.0.13] - 2019-03-23

### Changed
- `<user-icon>`: background-color, margin
- `<user-settings>` > Profile Dashboard: new `<user-photo>` upload component, justified titles, 
- Demo updated

## [0.0.11] - 2019-03-22

### Changed
- `<user-drawer>`: drawer's top starts at 0px.
- `<user-icon>`: removed border to 0px.
- `<user-settings>` > Profile: display circular photo, upload photo design

## Fixed
- `<user-drawer>`: position, layers

## [0.0.6] - 2019-03-21

### Added
- update user's name
- update user's phone number
- update user's e-mail
- update user's photo
- email Verified Proccess, checkmark
- settings > profile: user dashbaord

### Removed
- `<user-drawer>`: Custom Drawer Header Text


# Footnotes
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](https://semver.org/).

Added - for new features.
Changed - for changes in existing functionality.
Deprecated - for soon-to-be removed features.
Removed - for now removed features.
Fixed - for any bug fixes.
Security - in case of vulnerabilities.