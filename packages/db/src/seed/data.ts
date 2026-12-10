import type { Language, WishRole } from "@sa/contracts";
import {
  SEED_QUESTIONS,
  SEED_WORDS,
  SEED_TEMPLATES,
  SEED_TREE_TYPES,
  SEED_TEAMS,
} from "./questions-words-trees.js";
import { WISHES_UZ } from "./wishes-uz.js";
import { WISHES_RU } from "./wishes-ru.js";

export interface SeedWish {
  wishId: number;
  role: WishRole;
  lang: Language;
  text: string;
}

const ROLES: WishRole[] = ["ona", "ota", "dost", "ustoz", "rahbar"];

function buildAllWishes(): SeedWish[] {
  const result: SeedWish[] = [];
  let id = 1;
  for (const role of ROLES) {
    for (const text of WISHES_UZ[role]) {
      result.push({ wishId: id++, role, lang: "uz", text });
    }
    for (const text of WISHES_RU[role]) {
      result.push({ wishId: id++, role, lang: "ru", text });
    }
  }
  return result;
}

export const SEED_WISHES: SeedWish[] = buildAllWishes();

export {
  SEED_QUESTIONS,
  SEED_WORDS,
  SEED_TEMPLATES,
  SEED_TREE_TYPES,
  SEED_TEAMS,
  WISHES_UZ,
  WISHES_RU,
};
