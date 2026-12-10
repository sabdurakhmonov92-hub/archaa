import type { Language, WishRole } from "@sa/contracts";

export interface RenderGreetingInput {
  templateSlug: string;
  recipientName: string;
  role: WishRole;
  wishText: string;
  font: "classic" | "modern" | "calligraphy";
  lang: Language;
}
