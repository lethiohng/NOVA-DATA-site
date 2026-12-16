import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 10 (English): Functions. Keys match lesson ids in module10.ts. */
export const module10En: Record<string, SqlLessonEn> = {
  "20": {
    title: "String Functions: UPPER, LOWER, TRIM, REPLACE, CONCAT",
    objectives: [
      "Standardise upper and lower case with UPPER and LOWER.",
      "Remove extra spaces with TRIM.",
      "Join and replace text with CONCAT and REPLACE.",
    ],
    prerequisites: "SELECT, WHERE and LIKE (SQL Basic course).",
    explanation: [
      "Manually entered data often has extra spaces or inconsistent capitalisation. UPPER and LOWER standardise the letter case, and TRIM removes spaces at the start and end.",
      "CONCAT joins several strings together. REPLACE swaps one part of a string for another.",
      "Standardising before comparing means that values which are the same are not treated as different.",
    ],
    example: {
      explain: [
        "TRIM removes the spaces and UPPER changes the text to capitals.",
        "CONCAT joins two strings; REPLACE changes LINE to L.",
      ],
    },
    factory: "Product codes come from several sources with spaces or lower-case letters. They need to be standardised before they can be matched.",
    practice: [
      {
        question: "Get product_code converted to upper case with leading and trailing spaces removed, aliased ma_chuan.",
        hint: "UPPER(TRIM(product_code)) AS ma_chuan.",
      },
      {
        question: "Get the full_name of employees, replacing 'Engineer' in the name with 'Kỹ sư' (use REPLACE, alias ten_moi).",
        hint: "REPLACE(full_name, 'Engineer', 'Kỹ sư').",
      },
    ],
    mistakes: [
      "Forgetting TRIM, so the spaces make comparisons fail.",
      "Thinking REPLACE changes only the first occurrence; it changes every match.",
    ],
    summary: [
      "Standardise letter case with UPPER and LOWER.",
      "Remove spaces with TRIM.",
      "Join and replace text with CONCAT and REPLACE.",
    ],
    next: "Lesson 21 works with dates and times using EXTRACT and DATE_TRUNC.",
  },
  "21": {
    title: "Date and Time Functions: EXTRACT, DATE_TRUNC, INTERVAL",
    objectives: [
      "Get the year, month or day from a timestamp with EXTRACT.",
      "Group time by day, week or month with DATE_TRUNC.",
      "Add and subtract time periods with INTERVAL.",
    ],
    prerequisites: "GROUP BY and aggregate functions (SQL Basic course).",
    explanation: [
      "A time column such as record_time holds both the date and the time. EXTRACT takes one part of it, for example the month or the hour.",
      "DATE_TRUNC rounds a timestamp down to the start of a period, for example the start of the day or the month. Use it to group report data by period.",
      "INTERVAL represents a span of time, for example '7 days', which you can add to or subtract from a timestamp.",
    ],
    example: {
      explain: [
        "DATE_TRUNC maps every moment within a day to the same point in time.",
        "GROUP BY that point adds up the output for each day.",
      ],
    },
    factory: "Output reports by day, week and month are needed to compare trends.",
    practice: [
      {
        question: "Get the number of production_records rows per month (use DATE_TRUNC('month', record_time)), for the first 5 months.",
        hint: "SELECT DATE_TRUNC('month', record_time) AS thang, COUNT(*) ... GROUP BY ... ORDER BY thang LIMIT 5.",
      },
      {
        question: "Get the number of production_records rows whose record_time falls within 7 days before the latest record_time (use INTERVAL '7 days').",
        hint: "Find MAX(record_time) with a subquery, then WHERE record_time >= max - INTERVAL '7 days'.",
      },
    ],
    mistakes: [
      "Grouping by the original time column instead of the rounded value, so every second becomes its own group.",
      "Confusing EXTRACT, which returns a number, with DATE_TRUNC, which returns a timestamp.",
    ],
    summary: [
      "EXTRACT gets one part of a timestamp.",
      "DATE_TRUNC groups by period.",
      "INTERVAL adds and subtracts time spans.",
    ],
    next: "Lesson 22 uses numeric functions: ROUND, CEIL, FLOOR, ABS.",
  },
  "22": {
    title: "Numeric Functions: ROUND, CEIL, FLOOR, ABS",
    objectives: [
      "Round numbers with ROUND and choose the number of decimal places.",
      "Distinguish CEIL (round up) from FLOOR (round down).",
      "Get an absolute value with ABS.",
    ],
    prerequisites: "SELECT and arithmetic (SQL Basic course).",
    explanation: [
      "ROUND(number, n) rounds to n decimal places. CEIL rounds up to the nearest whole number, and FLOOR rounds down.",
      "ABS returns the absolute value, which is useful when you calculate a difference and the sign does not matter.",
      "In manufacturing, rounding consistently keeps reported figures consistent.",
    ],
    example: {
      explain: [
        "ROUND keeps 2 decimal places.",
        "CEIL rounds up to 43, FLOOR rounds down to 42, and ABS changes -5 to 5.",
      ],
    },
    factory: "Standard cycle times and actual times need rounding so that they can be compared neatly in a report.",
    practice: [
      {
        question: "Get product_code and standard_cycle_sec rounded to 1 decimal place.",
        hint: "ROUND(standard_cycle_sec, 1).",
      },
      {
        question: "Get the absolute difference between planned_qty and 3000 for each order (use ABS).",
        hint: "ABS(planned_qty - 3000).",
      },
    ],
    mistakes: [
      "Confusing CEIL with ROUND: CEIL always rounds up.",
      "Rounding too early in a chain of calculations, which distorts the final result.",
    ],
    summary: [
      "ROUND rounds to n decimal places.",
      "CEIL rounds up, FLOOR rounds down.",
      "ABS gets the absolute value.",
    ],
    next: "Lesson 23 handles NULL with COALESCE and NULLIF.",
  },
  "23": {
    title: "Handling NULL: COALESCE and NULLIF",
    objectives: [
      "Replace NULL with a default value using COALESCE.",
      "Avoid division by zero using NULLIF.",
      "Read a query that handles NULL values.",
    ],
    prerequisites: "NULL and empty strings (SQL Basic course, lessons 7 and 8).",
    explanation: [
      "COALESCE(a, b, ...) returns the first value that is not NULL. Use it to show a replacement value when data is missing.",
      "NULLIF(a, b) returns NULL when a equals b, otherwise it returns a. Use it to turn 0 into NULL and avoid division-by-zero errors.",
      "Example: rate = total_loi / NULLIF(total_total, 0) returns NULL instead of an error when the total is 0.",
    ],
    example: {
      explain: [
        "A production line whose location is NULL or empty shows 'Chưa xác định'.",
        "COALESCE only replaces NULL; an empty string needs separate handling with NULLIF(location, '').",
      ],
    },
    factory: "The NG rate report must not fail when a shift has no products yet.",
    practice: [
      {
        question: "Get line_code and vi_tri (location, with NULL or empty text replaced by 'Chưa xác định').",
        hint: "COALESCE(NULLIF(location, ''), 'Chưa xác định').",
      },
      {
        question: "Calculate the NG rate for each machine: SUM(ng_qty) / NULLIF(SUM(total_qty), 0), rounded to 4 decimal places.",
        hint: "GROUP BY machine_id; use NULLIF to avoid dividing by 0.",
      },
    ],
    mistakes: [
      "Assuming COALESCE replaces empty strings; in fact it only replaces NULL.",
      "Forgetting NULLIF, so dividing by 0 breaks the whole statement.",
    ],
    summary: [
      "COALESCE replaces NULL with a default value.",
      "NULLIF prevents division by zero.",
    ],
    next: "Lesson 24 writes conditional branches with CASE WHEN.",
  },
  "24": {
    title: "CASE WHEN: Classifying by Condition",
    objectives: [
      "Write a CASE WHEN with several conditions and an ELSE.",
      "Use CASE to create a new classification column.",
      "Use CASE in GROUP BY or ORDER BY.",
    ],
    prerequisites: "WHERE and comparison operators (SQL Basic course).",
    explanation: [
      "CASE WHEN checks the conditions in order. The first condition that is true gives the result; if none is true, the ELSE value is returned.",
      "Use CASE to classify data, for example to label a standard cycle as fast, medium or slow.",
      "The order of the conditions matters: put the specific conditions first and the general ones last.",
    ],
    example: {
      explain: [
        "The conditions are checked from top to bottom.",
        "ELSE handles the remaining cases, for example cycles above 55.",
      ],
    },
    factory: "Products are classified by machining cycle to plan the production line.",
    practice: [
      {
        question: "Classify each production order: 'Lớn' if planned_qty >= 3500, 'Vừa' if from 3000 up to below 3500, otherwise 'Nhỏ'. Get order_code and nhom.",
        hint: "CASE WHEN planned_qty >= 3500 THEN 'Lớn' WHEN planned_qty >= 3000 THEN 'Vừa' ELSE 'Nhỏ' END.",
      },
      {
        question: "Count the products by cycle classification (Nhanh: below 45, Chậm: 55 or more, otherwise Vừa) using CASE in GROUP BY.",
        hint: "Put the CASE in both GROUP BY and SELECT, and count with COUNT(*).",
      },
    ],
    mistakes: [
      "Putting the general condition first, so the specific branch never runs.",
      "Forgetting ELSE, so rows that match nothing get NULL.",
    ],
    summary: [
      "CASE WHEN classifies data by condition.",
      "Conditions are checked in order.",
      "It can be used in GROUP BY.",
    ],
    next: "Lesson 25 combines CASE with aggregation to calculate several conditional metrics.",
  },
  "25": {
    title: "Conditional Aggregation: SUM(CASE WHEN) and COUNT FILTER",
    objectives: [
      "Calculate a conditional sum with SUM(CASE WHEN ...).",
      "Count with a condition using COUNT(*) FILTER (WHERE ...).",
      "Calculate several metrics in one GROUP BY.",
    ],
    prerequisites: "CASE WHEN (lesson 24) and GROUP BY (SQL Basic course).",
    explanation: [
      "SUM(CASE WHEN condition THEN value ELSE 0 END) adds up values with a condition in a single pass over the data.",
      "COUNT(*) FILTER (WHERE condition) counts the rows that meet a condition; it is a shorter form in PostgreSQL.",
      "This lets you calculate OK, NG and totals in one statement, without several queries.",
    ],
    example: {
      explain: [
        "Each production line gets one row with three different counts.",
        "FILTER counts only the rows that meet the condition in each column.",
      ],
    },
    factory: "The report has one row per production line showing the number of completed orders, running orders and total orders.",
    practice: [
      {
        question: "By machine_id: the total good_qty (SUM(good_qty)) and the total ng_qty for only the records where ng_qty > 0 (use SUM(CASE WHEN ng_qty > 0 THEN ng_qty ELSE 0 END)).",
        hint: "GROUP BY machine_id; two SUM columns, one of which uses CASE.",
      },
      {
        question: "By product_family: count the orders with status 'Completed' and the orders 'Running' using COUNT(*) FILTER.",
        hint: "Group by product_family by joining products with production_orders.",
      },
    ],
    mistakes: [
      "Forgetting ELSE 0 inside SUM(CASE), so NULL values make the total wrong.",
      "Using COUNT(column) with CASE without realising that NULL is skipped.",
    ],
    summary: [
      "SUM(CASE WHEN) is a conditional sum.",
      "COUNT FILTER is a conditional count.",
      "Several metrics can be calculated in one statement.",
    ],
    next: "Module 11 covers window functions: calculations over a group of rows while keeping each row.",
  },
};
