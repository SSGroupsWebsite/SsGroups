// Sign-in cookie lifetime: shared by the server client and proxy.js.

/** Set at sign-in: the sign-in cookies last only for the browser session. */
export const SESSION_ONLY = "sns_session_only";

/**
 * Session-only sign-in cookies get no expiry date, so the browser
 * drops them when it closes. An empty value means a cookie is being removed,
 * and then its expiry has to stay.
 */
export function cookieLifetime(value, options, sessionOnly) {
  if (!sessionOnly || !value) return options;
  const { maxAge, expires, ...rest } = options || {};
  return rest;
}
