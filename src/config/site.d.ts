export type LegalKey = 'privacy' | 'cookies' | 'terms';

export declare const SITE_URL: string;
export declare const LEGAL_ROUTES: Readonly<Record<LegalKey, string>>;
export declare const SHORTCUTS_ROUTE: string;
export declare const LEGAL_KEYS: readonly LegalKey[];
export declare const CONTACT_EMAIL: string;
export declare const LEGACY_LEGAL_PATHS: Readonly<Record<string, LegalKey>>;
export declare function absoluteUrl(path: string): string;
export declare function normalizePath(pathname: string): string;
export declare function legalKeyForPath(pathname: string): LegalKey | null;
export declare function resolveInternalHref(href: string): string;
