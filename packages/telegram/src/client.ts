import type { InlineKeyboardMarkup } from "./markup.js";

export interface SendMessageParams {
  chat_id: number | string;
  text: string;
  parse_mode?: "HTML" | "MarkdownV2";
  reply_markup?: InlineKeyboardMarkup;
  disable_web_page_preview?: boolean;
}

export interface TelegramApiResponse<T = unknown> {
  ok: boolean;
  result?: T;
  error_code?: number;
  description?: string;
  parameters?: { retry_after?: number };
}

export class TelegramBotClient {
  private readonly baseUrl: string;

  constructor(botToken: string) {
    this.baseUrl = `https://api.telegram.org/bot${botToken}`;
  }

  async call<T = unknown>(method: string, body: Record<string, unknown>): Promise<TelegramApiResponse<T>> {
    const res = await fetch(`${this.baseUrl}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    return (await res.json()) as TelegramApiResponse<T>;
  }

  async sendMessage(params: SendMessageParams): Promise<TelegramApiResponse> {
    return this.call("sendMessage", params as unknown as Record<string, unknown>);
  }

  async createInvoiceLink(params: {
    title: string;
    description: string;
    payload: string;
    currency: "XTR";
    prices: Array<{ label: string; amount: number }>;
  }): Promise<TelegramApiResponse<string>> {
    return this.call<string>("createInvoiceLink", params as unknown as Record<string, unknown>);
  }

  async setWebhook(url: string, secretToken: string): Promise<TelegramApiResponse<boolean>> {
    return this.call<boolean>("setWebhook", {
      url,
      secret_token: secretToken,
      allowed_updates: ["message", "callback_query", "pre_checkout_query"],
    });
  }
}
