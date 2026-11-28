/**
 * Central brand identity. Change the app name or domain here and it propagates to
 * every display surface that imports these constants (titles, metadata, footer,
 * wordmarks, structured data, etc.).
 *
 * NOTE: the `kannanao.local` auth email domain is kept on purpose: every member/admin
 * login is stored against it in Supabase auth, so renaming it locks everyone out.
 */

/** The user-facing app name. */
export const APP_NAME = 'Tangodachi';

/** The wordmark: cherry-blossom emoji + name. */
export const APP_NAME_WITH_EMOJI = `🌸 ${APP_NAME}`;

/** Bare registrable domain, no scheme (e.g. for display and host matching). */
export const APP_DOMAIN = 'tangodachi.app';

/** Apex origin, no `www`. Used by the middleware apex→www redirect. */
export const APP_URL_APEX = `https://${APP_DOMAIN}`;

/** Canonical origin (with `www`). Used for metadata, sitemap, robots, OG, structured data. */
export const APP_URL = `https://www.${APP_DOMAIN}`;
