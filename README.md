# my-bead-house-inventory

A warehouse inventory app for small perler/fuse bead shops (拼豆店). Cross-platform (iOS and Android)
from a single codebase. All data stays on the device as plain-text CSV/JSON that can be exported and
imported. Free, no account, no server.

- **Stack:** Expo SDK 58 · React Native · TypeScript · Expo Router (native bottom tabs)
- **Screens:** Guide · Dashboard · Stock
- **UI languages:** Chinese (default) and English

See [docs/DESIGN.md](docs/DESIGN.md) for the product and data design.

## Run locally (Windows)

```bash
npm install
npx expo start
```

Install **Expo Go** on your phone, join the same Wi-Fi as your computer and scan the QR code in the
terminal. If the phone cannot connect, try `npx expo start --tunnel`.

Signing in to the Expo CLI on Windows: the browser login flow fails because `cmd.exe` truncates the
login URL at `&`. Use the password flow instead:

```bash
npx expo login --no-browser
```

## Checks

```bash
npm run typecheck
npm run lint
```

## Project conventions

- Code, comments, identifiers, commit messages and docs are written in **English**.
- The app UI is **bilingual (Chinese / English)**, Chinese by default. All user-facing strings live in
  `src/i18n/locales/` — never hard-code UI text in components.

## Versioning

[Semantic Versioning](https://semver.org/). No version number until the app is feature-complete,
`0.x.y` for small-scale betas, `1.0.0` for the first public release. Details and the release
checklist are in [docs/RELEASING.md](docs/RELEASING.md).

## Milestones

Every milestone ships its UI in both Chinese and English. A milestone is done when typecheck, lint
and tests pass and the new screens have been checked on a phone in both languages.

- [x] M0 Environment setup
- [x] M1 App skeleton (three tabs)
- [ ] M2 Data layer (CSV ledger, stock calculation, unit tests)
- [ ] M3 Stock screen (look up, stock in / stock out)
- [ ] M4 Dashboard (Stats / Table sliding switch, stock distribution bar chart)
- [ ] M5 Import / export, full MARD 221 palette
- [ ] M6 Guide screen
- [ ] M7 Polish and release 1.0 (adds Chinese README and docs)
