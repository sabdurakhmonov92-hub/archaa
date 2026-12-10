interface TgWebApp {
  initData: string;
  initDataUnsafe?: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
    };
    start_param?: string;
  };
  ready: () => void;
  expand: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  openTelegramLink?: (url: string) => void;
  openInvoice?: (url: string, cb?: (status: string) => void) => void;
  HapticFeedback?: {
    impactOccurred: (style: "light" | "medium" | "heavy") => void;
    notificationOccurred: (type: "success" | "warning" | "error") => void;
  };
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TgWebApp };
  }
}

export function getTelegramWebApp(): TgWebApp | null {
  return typeof window !== "undefined" ? (window.Telegram?.WebApp ?? null) : null;
}

export function initTelegramWebApp(): void {
  const tg = getTelegramWebApp();
  if (!tg) return;
  try {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.("#041311");
    tg.setBackgroundColor?.("#041311");
  } catch {
    // Ignore outside Telegram
  }
}

export function getStartParam(): string | null {
  const tg = getTelegramWebApp();
  if (tg?.initDataUnsafe?.start_param) {
    return tg.initDataUnsafe.start_param;
  }
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    return params.get("startapp") ?? params.get("start");
  }
  return null;
}

export function hapticImpact(style: "light" | "medium" | "heavy" = "light"): void {
  try {
    getTelegramWebApp()?.HapticFeedback?.impactOccurred(style);
  } catch {
    // No-op on web fallback
  }
}

export function shareViaTelegram(shareUrl: string, text: string): void {
  const full = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
  const tg = getTelegramWebApp();
  if (tg?.openTelegramLink) {
    tg.openTelegramLink(full);
  } else {
    window.open(full, "_blank", "noopener,noreferrer");
  }
}

export function openStarsInvoice(invoiceUrl: string, onComplete?: (status: string) => void): void {
  const tg = getTelegramWebApp();
  if (tg?.openInvoice) {
    tg.openInvoice(invoiceUrl, onComplete);
  } else {
    window.open(invoiceUrl, "_blank", "noopener,noreferrer");
    onComplete?.("web_opened");
  }
}
