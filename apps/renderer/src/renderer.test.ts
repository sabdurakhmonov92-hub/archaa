import { describe, it, expect } from "vitest";
import {
  buildFontStripSvg,
  buildGreetingCardSvg,
  buildTemplateGridSvg,
  renderCardPng,
  renderSvgToPng,
} from "./server.js";

describe("apps/renderer card generator", () => {
  it("renders valid SVG and PNG bytes for single card, 12-grid, and 3-font strip", async () => {
    const svg = buildGreetingCardSvg({
      templateSlug: "samarkand-tile",
      recipientName: "Aziza",
      role: "dost",
      wishText: "Yangi 2027-yil muborak! Barcha orzularingiz amalga oshsin!",
      font: "classic",
      lang: "uz",
    });
    expect(svg).toContain("Aziza");
    expect(svg).toContain("<svg");

    const png = await renderCardPng({
      templateSlug: "emerald-gold",
      recipientName: "Азиза",
      role: "ona",
      wishText: "С Новым 2027 годом! Крепкого здоровья и счастья!",
      font: "calligraphy",
      lang: "ru",
    });
    expect(png[0]).toBe(0x89);
    expect(png.length).toBeGreaterThan(2000);

    const gridPng = await renderSvgToPng(buildTemplateGridSvg("uz"), 1080);
    expect(gridPng[0]).toBe(0x89);

    const fontPng = await renderSvgToPng(
      buildFontStripSvg({
        templateSlug: "ruby-post",
        recipientName: "Sardor",
        role: "dost",
        wishText: "Yangi yilingiz baxt va omadga to'la bo'lsin!",
        lang: "uz",
      }),
      1044,
    );
    expect(fontPng[0]).toBe(0x89);
  }, 30000);
});
