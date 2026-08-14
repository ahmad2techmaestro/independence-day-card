/**
 * CARD_URL — set this to the final deployed URL of this card before
 * going live (e.g. "https://shahahmadraza.dev" or your hosting URL).
 *
 * Left empty on purpose: until deployed there is no real URL, so the
 * app falls back to the current page location at runtime rather than
 * shipping a fake/placeholder link. Update this constant once you have
 * a real deployment target.
 */
export const CARD_URL = "";

/**
 * Resolves the URL this card should advertise (QR code, Share, Copy Link).
 * Uses CARD_URL when set, otherwise falls back to the current location.
 */
export function getCardUrl() {
  if (CARD_URL) return CARD_URL;
  if (typeof window !== "undefined" && window.location?.href) {
    return window.location.href;
  }
  return "";
}
