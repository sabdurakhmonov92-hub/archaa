export interface InlineButton {
  text: string;
  url?: string;
  callback_data?: string;
  web_app?: { url: string };
}

export interface InlineKeyboardMarkup {
  inline_keyboard: InlineButton[][];
}

export function buildOpenAppKeyboard(
  label: string,
  miniappUrl: string,
  startParam?: string,
): InlineKeyboardMarkup {
  const url = startParam
    ? `${miniappUrl}${miniappUrl.includes("?") ? "&" : "?"}startapp=${encodeURIComponent(startParam)}`
    : miniappUrl;
  return {
    inline_keyboard: [[{ text: label, web_app: { url } }]],
  };
}
