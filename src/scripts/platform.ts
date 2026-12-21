// Device detection, as specified in website-buttons.md.
import { APPSTORE_URL, PLAY_LINK } from '../config';

export type Platform = 'android' | 'ios' | 'desktop';

export function getPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'android';
  // iPadOS reports itself as a Mac; touch support gives it away.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  return 'desktop';
}

/** The store for this phone, or null on desktop. */
export function storeUrl(platform: Platform = getPlatform()): string | null {
  if (platform === 'android') return PLAY_LINK;
  if (platform === 'ios') return APPSTORE_URL;
  return null;
}
