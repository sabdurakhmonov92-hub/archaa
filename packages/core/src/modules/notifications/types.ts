import type { Language } from "@sa/contracts";

export type NotificationPriority = "P1" | "P2" | "P3";

export interface NotificationDispatchInput {
  userId: string;
  tgId: number;
  priority: NotificationPriority;
  template: string;
  lang: Language;
  vars: Record<string, string | number>;
}
