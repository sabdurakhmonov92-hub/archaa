import type { DbClients } from "../pool.js";
import {
  SEED_QUESTIONS,
  SEED_TEAMS,
  SEED_TEMPLATES,
  SEED_TREE_TYPES,
  SEED_WISHES,
  SEED_WORDS,
} from "./data.js";

export async function runSeed(db: DbClients): Promise<{
  questions: number;
  words: number;
  wishes: number;
  templates: number;
  trees: number;
  teams: number;
}> {
  // Default campaign 2027
  await db.global.query(
    `INSERT INTO campaigns (campaign_id, name, phase, opens_at, year_summary_at)
     VALUES (2027, 'Sirli Archa 2027', 'open', '2026-12-31T19:00:00Z', '2026-12-27T19:00:00Z')
     ON CONFLICT (campaign_id) DO NOTHING`,
  );

  // Default feature flags
  const flagKeys = ["greetings", "teams", "santa", "pair", "groups", "shop"];
  for (const flagKey of flagKeys) {
    await db.global.query(
      `INSERT INTO feature_flags (flag_key, enabled, rollout_pct, degradation_level)
       VALUES ($1, TRUE, 100, 'L0')
       ON CONFLICT (flag_key) DO NOTHING`,
      [flagKey],
    );
  }

  for (const q of SEED_QUESTIONS) {
    await db.global.query(
      `INSERT INTO questions (question_id, category, difficulty, text_uz, text_ru, options_uz, options_ru, active)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, TRUE)
       ON CONFLICT (question_id) DO UPDATE SET
         category = EXCLUDED.category,
         difficulty = EXCLUDED.difficulty,
         text_uz = EXCLUDED.text_uz,
         text_ru = EXCLUDED.text_ru,
         options_uz = EXCLUDED.options_uz,
         options_ru = EXCLUDED.options_ru`,
      [
        q.questionId,
        q.category,
        q.difficulty,
        q.textUz,
        q.textRu,
        JSON.stringify(q.optionsUz),
        JSON.stringify(q.optionsRu),
      ],
    );
  }

  for (const w of SEED_WORDS) {
    await db.global.query(
      `INSERT INTO words (word_id, label_uz, label_ru, tone)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (word_id) DO UPDATE SET
         label_uz = EXCLUDED.label_uz,
         label_ru = EXCLUDED.label_ru,
         tone = EXCLUDED.tone`,
      [w.wordId, w.labelUz, w.labelRu, w.tone],
    );
  }

  for (const wish of SEED_WISHES) {
    await db.global.query(
      `INSERT INTO wishes (wish_id, role, lang, text)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (wish_id) DO UPDATE SET
         role = EXCLUDED.role,
         lang = EXCLUDED.lang,
         text = EXCLUDED.text`,
      [wish.wishId, wish.role, wish.lang, wish.text],
    );
  }

  for (const tpl of SEED_TEMPLATES) {
    await db.global.query(
      `INSERT INTO greeting_templates (slug, title_uz, title_ru, style_label, accent_color, bg_gradient, is_premium)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (slug) DO UPDATE SET
         title_uz = EXCLUDED.title_uz,
         title_ru = EXCLUDED.title_ru,
         style_label = EXCLUDED.style_label,
         accent_color = EXCLUDED.accent_color,
         bg_gradient = EXCLUDED.bg_gradient,
         is_premium = EXCLUDED.is_premium`,
      [
        tpl.slug,
        tpl.titleUz,
        tpl.titleRu,
        tpl.styleLabel,
        tpl.accentColor,
        tpl.bgGradient,
        tpl.isPremium,
      ],
    );
  }

  for (const tree of SEED_TREE_TYPES) {
    await db.global.query(
      `INSERT INTO tree_types (slug, name_uz, name_ru, subtitle_uz, subtitle_ru, price_stars, is_free, accent_color, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (slug) DO UPDATE SET
         name_uz = EXCLUDED.name_uz,
         name_ru = EXCLUDED.name_ru,
         subtitle_uz = EXCLUDED.subtitle_uz,
         subtitle_ru = EXCLUDED.subtitle_ru,
         price_stars = EXCLUDED.price_stars,
         is_free = EXCLUDED.is_free,
         accent_color = EXCLUDED.accent_color,
         sort_order = EXCLUDED.sort_order`,
      [
        tree.slug,
        tree.nameUz,
        tree.nameRu,
        tree.subtitleUz,
        tree.subtitleRu,
        tree.priceStars,
        tree.isFree,
        tree.accentColor,
        tree.sortOrder,
      ],
    );
  }

  for (const team of SEED_TEAMS) {
    await db.global.query(
      `INSERT INTO global_teams (team_id, kind, name, region, score, members_count)
       VALUES ($1, $2, $3, $4, 0, 0)
       ON CONFLICT (team_id) DO UPDATE SET
         kind = EXCLUDED.kind,
         name = EXCLUDED.name,
         region = EXCLUDED.region`,
      [team.teamId, team.kind, team.name, team.region],
    );
  }

  return {
    questions: SEED_QUESTIONS.length,
    words: SEED_WORDS.length,
    wishes: SEED_WISHES.length,
    templates: SEED_TEMPLATES.length,
    trees: SEED_TREE_TYPES.length,
    teams: SEED_TEAMS.length,
  };
}
