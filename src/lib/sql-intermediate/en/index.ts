import type { SqlLessonEn } from "@/lib/sql-lesson-en";
import { module07En } from "./module07-en";
import { module08En } from "./module08-en";
import { module09En } from "./module09-en";
import { module10En } from "./module10-en";
import { module11En } from "./module11-en";
import { module12En } from "./module12-en";

/* English texts for SQL Intermediate lessons, keyed by lesson id ("1" to "37"). */
export const INTERMEDIATE_EN: Record<string, SqlLessonEn> = {
  ...module07En,
  ...module08En,
  ...module09En,
  ...module10En,
  ...module11En,
  ...module12En,
};

/* English module titles where the Vietnamese source title is not already English. */
export const INTERMEDIATE_MODULE_TITLES_EN: Record<number, string> = {
  12: "Data Manipulation and Reporting Techniques",
};
