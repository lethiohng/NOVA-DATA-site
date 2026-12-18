import type { LessonText, ModuleText } from "../types";
import { enModule1 } from "./module1";
import { enModule2 } from "./module2";
import { enModule3 } from "./module3";
import { enModule4 } from "./module4";
import { enModule5 } from "./module5";
import { enModule6 } from "./module6";
import { enModule7 } from "./module7";
import { enModule8 } from "./module8";

export { enExercises } from "./exercises";

/* English text for the course, keyed by module number and lesson ID. Attached to the Vietnamese data in ../index.ts and ../db.ts. */

export const EN_MODULES: Record<number, ModuleText> = {
  1: { title: "Introduction to Power BI", description: "Get to know Power BI, its interface and the BI workflow.", output: "First report" },
  2: {
    title: "Data Connection",
    description: "Connect and import data from Excel and CSV, and understand data types.",
    output: "Import the factory dataset",
  },
  3: {
    title: "Power Query",
    description: "Clean, transform and standardise data; combine the monthly files.",
    output: "Clean dataset (Production_Cleaned)",
  },
  4: {
    title: "Data Modeling",
    description: "Relationships, cardinality, star schema and the Date table.",
    output: "Complete data model",
  },
  5: {
    title: "DAX Fundamentals",
    description: "Calculated columns, measures and basic DAX functions.",
    output: "Production KPI set",
  },
  6: {
    title: "Data Visualization",
    description: "Charts, KPI cards, slicers and interactive reports.",
    output: "Production Dashboard",
  },
  7: {
    title: "Report Design & Analysis",
    description: "Design a professional dashboard and analyse the data.",
    output: "Finished dashboard",
  },
  8: {
    title: "Publish & Final Project",
    description: "Publish, share and complete the final course project.",
    output: "Portfolio Project",
  },
};

export const EN_LESSONS: Record<string, LessonText> = {
  ...enModule1,
  ...enModule2,
  ...enModule3,
  ...enModule4,
  ...enModule5,
  ...enModule6,
  ...enModule7,
  ...enModule8,
};
