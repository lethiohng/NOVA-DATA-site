import type { SqlLessonEn } from "@/lib/sql-lesson-en";
import { group01En } from "./group01-en";
import { group02En } from "./group02-en";
import { group03En } from "./group03-en";
import { group04En } from "./group04-en";
import { group05En } from "./group05-en";

/* English texts for SQL Advanced lessons, keyed by lesson id ("1" to "31"). */
export const ADVANCED_EN: Record<string, SqlLessonEn> = {
  ...group01En,
  ...group02En,
  ...group03En,
  ...group04En,
  ...group05En,
};
