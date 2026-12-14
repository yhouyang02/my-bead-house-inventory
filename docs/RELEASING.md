# Versioning and releases

The project follows [Semantic Versioning 2.0.0](https://semver.org/): `MAJOR.MINOR.PATCH`.

## Version stages

| Stage | Version | Audience |
|---|---|---|
| Development (until feature-complete) | none (`0.0.0` placeholder) | developers only |
| Small-scale beta | `0.x.y` | a few test shops (TestFlight, APK / Play internal testing) |
| First public release | `1.0.0` | everyone (App Store, Play Store) |
| After 1.0 | `1.x.y`, `2.0.0`, ... | everyone |

- **Development:** no version number. `app.json` keeps the placeholder `0.0.0` because Expo needs a
  value; the app shows "开发版 / Development build" instead of a number. No tags or releases.
- **Beta (`0.x.y`):** the first beta is `0.1.0`. Bump MINOR for new features or data-format
  changes, PATCH for fixes. Breaking changes are allowed in 0.x but must be called out in the
  release notes, with an export/import path for existing data.
- **1.0.0:** the first wide public release. From here: MAJOR for breaking changes (for example an
  incompatible ledger format), MINOR for backward-compatible features, PATCH for fixes.

## Where the version lives

- **Source of truth:** `expo.version` in `app.json`. `package.json` `version` is kept identical.
- **App UI:** Guide screen footer, read through `src/lib/version.ts`.
- **Git:** an annotated tag `vX.Y.Z` on the release commit.
- **GitHub:** a GitHub Release named `vX.Y.Z` from that tag, with release notes. Betas are marked
  as pre-releases.
- **Store build numbers** (iOS `buildNumber`, Android `versionCode`) are separate from the
  user-facing version and are incremented by EAS on every build.

## Release checklist

1. Set the same version in `app.json` and `package.json`.
2. Update the changelog / release notes.
3. Run typecheck, lint and tests; check the build on a phone in Chinese and English.
4. Commit `Release vX.Y.Z`, tag `vX.Y.Z`, push the tag.
5. Build with EAS and distribute (TestFlight / Play / APK).
6. Publish the GitHub Release from the tag (pre-release for `0.x.y`).
