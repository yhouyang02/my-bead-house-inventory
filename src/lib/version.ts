import Constants from 'expo-constants';

/**
 * App version from app.json (`expo.version`), the single source of truth.
 * `0.0.0` means "not versioned yet": development builds before the first beta.
 * See docs/RELEASING.md.
 */
export const UNVERSIONED = '0.0.0';

export const appVersion: string = Constants.expoConfig?.version ?? UNVERSIONED;

export const isUnversioned = appVersion === UNVERSIONED;
