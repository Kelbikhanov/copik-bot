/**
 * Telegram Web App helpers.
 * Safe to call outside Telegram — returns fallbacks.
 */

export function getTelegramWebApp(): typeof window.Telegram.WebApp | null {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp;
  }
  return null;
}

/** Get shop slug from Telegram startParam or URL query */
export function getShopSlug(): string | null {
  // 1. Telegram startParam
  const tg = getTelegramWebApp();
  if (tg?.initDataUnsafe?.start_param) {
    return tg.initDataUnsafe.start_param;
  }

  // 2. URL query ?shop=slug
  const params = new URLSearchParams(window.location.search);
  return params.get('shop');
}

/** Get Telegram user info if available */
export function getTelegramUser() {
  const tg = getTelegramWebApp();
  return tg?.initDataUnsafe?.user ?? null;
}

/** Expand Mini App to full height */
export function expandApp() {
  getTelegramWebApp()?.expand();
}

/** Trigger haptic feedback */
export function haptic(type: 'light' | 'medium' | 'heavy' = 'medium') {
  getTelegramWebApp()?.HapticFeedback?.impactOccurred(type);
}

/** Trigger success/error notification */
export function hapticNotification(type: 'success' | 'error' | 'warning') {
  getTelegramWebApp()?.HapticFeedback?.notificationOccurred(type);
}

/** Close Mini App */
export function closeApp() {
  getTelegramWebApp()?.close();
}

/** Check if running inside Telegram */
export function isInTelegram(): boolean {
  return !!getTelegramWebApp()?.initData;
}
