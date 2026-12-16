import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Group 2 (English): Advanced data processing, modules 4 to 6. Keys match lesson ids in group02.ts. */
export const group02En: Record<string, SqlLessonEn> = {
  "7": {
    title: "Conditional aggregation and FILTER",
    objectives: [
      "Calculate aggregates over a subset using CASE WHEN or FILTER.",
      "Turn row data into columns (pivot) with conditional aggregation.",
      "Calculate rates such as NG rate correctly: total defects divided by total sample.",
    ],
    prerequisites: "CASE WHEN and conditional aggregation (Intermediate course, module 10).",
    explanation: [
      "Conditional aggregation puts CASE WHEN inside an aggregate function: SUM(CASE WHEN ... THEN ... END). PostgreSQL also has the FILTER clause: SUM(column) FILTER (WHERE condition), which is shorter and easier to read.",
      "A true PIVOT does not exist in PostgreSQL. Instead, each value that should become a column is written as an aggregate with FILTER. This keeps the result on one row per group.",
      "An NG rate must be calculated as total NG divided by total sample, not as the average of per-record rates. Averaging rates gives the wrong answer when records have different sizes.",
    ],
    example: {
      explain: [
        "The NG rate is calculated from the totals, not from an average of rates.",
        "100.0 is put first so the division does not cut off the decimal part.",
      ],
    },
    factory: "The quality manager wants to compare the NG rate across production lines and see how much good output each shift contributes.",
    practice: [
      {
        question: "NG rate by production line (line_code, ng_rate rounded to 2 decimals), calculated as total ng_qty divided by total total_qty.",
        hint: "JOIN production_orders and production_lines, then GROUP BY line_code.",
      },
      {
        question: "One row per production line with two columns: tot_ca1 is the total good_qty for shift_id = 1, tot_ca2 is the total for shift_id = 2, using FILTER.",
        hint: "SUM(r.good_qty) FILTER (WHERE r.shift_id = 1) AS tot_ca1.",
      },
    ],
    mistakes: [
      "Using AVG of ng_rate per record instead of total NG divided by total sample, which gives a skewed result.",
      "Integer division drops the decimal part, so the NG rate becomes 0.",
      "Forgetting the condition inside FILTER, so the aggregate includes data you did not want.",
    ],
    summary: [
      "Conditional aggregation uses CASE WHEN or FILTER.",
      "Pivot with several FILTER aggregates on one row per group.",
      "Rate = total numerator / total denominator, not an average of rates.",
    ],
  },
  "8": {
    title: "JSON/JSONB, ARRAY and UNNEST",
    objectives: [
      "Build a JSONB object with jsonb_build_object.",
      "Collect values into an array with ARRAY_AGG.",
      "Split an array into rows with UNNEST.",
    ],
    prerequisites: "JOIN and GROUP BY. No prior knowledge of JSON is needed.",
    explanation: [
      "JSONB is a data type that stores structured data. jsonb_build_object creates an object from name and value pairs, which is useful for packaging a summary to send to another system.",
      "ARRAY_AGG collects the values in a group into an array. DISTINCT and ORDER BY inside ARRAY_AGG keep the array free of duplicates and sorted.",
      "UNNEST does the reverse: it splits an array into several rows. Combined with CROSS JOIN LATERAL, each source row is repeated for each element of its array.",
    ],
    example: {
      explain: [
        "Each product has a tom_tat column that is a JSON object with two keys.",
        "To read one key, use the ->> operator, for example tom_tat ->> 'tong_tot'.",
      ],
    },
    factory: "The dashboard system receives each product as a JSON object. The defect codes found also need to be collected into a list for each product.",
    practice: [
      {
        question: "For each product, collect the defect codes recorded into one sorted array without duplicates (product_code, ma_loi), counting only inspections with a defect_type_id.",
        hint: "ARRAY_AGG(DISTINCT d.defect_code ORDER BY d.defect_code), joining quality_inspections with production_orders, products and defect_types.",
      },
      {
        question: "Split the defect code array of each product into rows (product_code, ma_loi), sorted by product_code then ma_loi.",
        hint: "Build the array in a subquery grouped by product_id, then CROSS JOIN LATERAL UNNEST.",
      },
    ],
    mistakes: [
      "Using -> instead of ->> when you need a text value; the result is JSON rather than plain text.",
      "Forgetting DISTINCT when collecting an array, so one defect code appears several times.",
      "Using UNNEST without LATERAL when the array is in the same row, which causes an error.",
    ],
    summary: [
      "jsonb_build_object packages data as JSON.",
      "ARRAY_AGG collects values into an array; UNNEST splits an array into rows.",
      "CROSS JOIN LATERAL joins each row to the elements of its array.",
    ],
  },
  "9": {
    title: "Finding duplicates, choosing the latest record and handling NULL",
    objectives: [
      "Find missing or blank data using IS NULL and TRIM.",
      "Detect duplicate records using GROUP BY and HAVING COUNT(*) > 1.",
      "Choose the latest record for each group using DISTINCT ON.",
    ],
    prerequisites: "NULL, COALESCE and HAVING (Intermediate course module 10 and the Basic course).",
    explanation: [
      "Real data often has three kinds of missing value: NULL, an empty string and an invalid value. An empty string is not NULL, so IS NULL does not catch it; you must also check TRIM(column) = ''.",
      "Duplicates often appear when an order has several inspection records. Count by key, then filter with HAVING COUNT(*) > 1 to find keys that repeat.",
      "DISTINCT ON (column) keeps one row for each value of the column; the row kept is the first one in ORDER BY. This is a short way to get the latest record per group in PostgreSQL.",
    ],
    example: {
      explain: [
        "For each order, only one inspection is kept: the one with the latest inspected_at.",
        "DISTINCT ON must be used with an ORDER BY that starts with the same key column.",
      ],
    },
    factory: "Missing production line location data would make the regional report wrong. The missing entries need to be listed so they can be filled in before the report runs.",
    practice: [
      {
        question: "List the production lines with a missing location: location is NULL or contains only spaces (line_code).",
        hint: "WHERE location IS NULL OR TRIM(location) = ''.",
      },
      {
        question: "Find the orders with more than one quality inspection (order_code, so_lan), sorted by so_lan descending then order_code.",
        hint: "JOIN quality_inspections with production_orders, GROUP BY order_code, HAVING COUNT(*) > 1.",
      },
    ],
    mistakes: [
      "Checking only IS NULL and missing empty strings, so the report still has missing data.",
      "Using DISTINCT ON with an ORDER BY that does not start with the key column, which PostgreSQL rejects.",
      "Writing WHERE COUNT(*) > 1 instead of HAVING, because WHERE cannot read aggregate functions.",
    ],
    summary: [
      "When looking for missing data, check both NULL and empty strings.",
      "HAVING COUNT(*) > 1 finds duplicate keys.",
      "DISTINCT ON gets the latest record for each group.",
    ],
  },
  "10": {
    title: "Checking invalid data and reconciling totals",
    objectives: [
      "Write data-quality rules as WHERE conditions.",
      "Count the rows that break a rule for a quality report.",
      "Reconcile the totals of two sources to find differences.",
    ],
    prerequisites: "COUNT, GROUP BY and JOIN (Basic and Intermediate courses).",
    explanation: [
      "Each business rule is a condition. For example: total_qty must equal good_qty plus ng_qty; defect_qty must not be greater than sample_qty. A violating row is a row where the condition is false.",
      "Counting violating rows returns one number. The number 0 is a good result, and it is still one result row for the report.",
      "Reconciliation compares the same quantity calculated from two sources or two different ways. A difference other than 0 is a sign that needs checking.",
    ],
    example: {
      explain: [
        "The WHERE condition selects the records that break the rule total equals good plus defects.",
        "A result of 0 means no record breaks the rule.",
      ],
    },
    factory: "Before putting figures on the dashboard, the BI team checks the number of invalid records and reconciles the output of each order.",
    practice: [
      {
        question: "Count the quality inspections that break the rule defect_qty greater than sample_qty (so_ban_ghi_sai).",
        hint: "COUNT(*) with WHERE defect_qty > sample_qty.",
      },
      {
        question: "Reconcile each order: order_code, planned_qty and the actual total total_qty (tong_thuc_te), showing only orders where the actual total differs from the plan.",
        hint: "Aggregate total_qty by order_id in a CTE, join with production_orders, then filter the rows that differ.",
      },
    ],
    mistakes: [
      "Using <> but forgetting NULL: comparing with NULL gives NULL, so the row is silently skipped.",
      "Counting after a JOIN that multiplies rows, so the reconciliation result is wrong.",
      "Treating a result of 0 rows as a query error, when it may simply mean the data is clean.",
    ],
    summary: [
      "Each business rule is a violation condition in WHERE.",
      "Count violating rows for a data-quality report.",
      "Reconcile two sources with a CTE and JOIN, then filter the differences.",
    ],
  },
  "11": {
    title: "Dates and times: period cuts, shifts and night shifts across midnight",
    objectives: [
      "Group data by day, week or month using DATE_TRUNC.",
      "Assign shifts by hour, including night shifts that cross midnight.",
      "Understand why a wrap-around hour range (for example 22 to 6) is needed when a shift crosses a day.",
    ],
    prerequisites: "Date and time functions and EXTRACT (Intermediate course, module 10).",
    explanation: [
      "DATE_TRUNC('day', time) brings every moment in the same day to the same starting point. Change 'day' to 'week' or 'month' to group by another period.",
      "A night shift starts at 22:00 the previous day and ends at 06:00 the next day. The hour condition must be an OR (hour >= 22 or hour < 6), not AND, because no hour is both greater than 22 and less than 6.",
      "When grouping by calendar day, a night shift is split across two days. Agree on a rule for assigning shifts, for example by the day the shift started.",
    ],
    example: {
      explain: [
        "Each record is assigned to the day of its recorded time.",
        "GROUP BY 1 is a short way to write GROUP BY the first expression in SELECT.",
      ],
    },
    factory: "The shift manager wants output by week, and needs to know how many records fall into the night shift to plan staffing.",
    practice: [
      {
        question: "Good output by week (tuan, tong_tot), sorted by week.",
        hint: "DATE_TRUNC('week', record_time) and GROUP BY that expression.",
      },
      {
        question: "Count the records that fall into the night shift, that is record_time from 22:00 up to but not including 06:00 (so_ban_ghi_ca_dem).",
        hint: "WHERE EXTRACT(HOUR FROM record_time) >= 22 OR EXTRACT(HOUR FROM record_time) < 6.",
      },
    ],
    mistakes: [
      "Using AND for the night shift hour range, so the condition is never true.",
      "Grouping by calendar day when the night shift crosses midnight, which splits one shift into two.",
      "Forgetting ORDER BY when using LIMIT, so the 5 rows can differ between runs.",
    ],
    summary: [
      "DATE_TRUNC groups time by period.",
      "A night shift needs an OR condition on the hour.",
      "Agree on a shift assignment rule when a shift crosses a day.",
    ],
  },
  "12": {
    title: "Event duration and detecting gaps",
    objectives: [
      "Calculate the duration of an event from its start and end times.",
      "Use LAG to find the gap between two consecutive events.",
      "Filter unusual gaps in a time series.",
    ],
    prerequisites: "LAG and window functions (lesson 4 of this course) and date and time calculations (lesson 11).",
    explanation: [
      "The difference between two times is a duration. EXTRACT(EPOCH FROM (end_time - start_time)) / 60 gives the number of minutes.",
      "A gap is the time between the end of one event and the start of the next event on the same machine. LAG(end_time) OVER (PARTITION BY machine ORDER BY start_time) gets the end time of the previous event.",
      "A negative gap means two events overlap, so the data needs checking. The first row for each machine has no previous event, so its gap is NULL.",
    ],
    example: {
      explain: [
        "The duration is recalculated from the times and can be checked against the duration_minutes column in the data.",
        "The result is rounded to one decimal place for readability.",
      ],
    },
    factory: "The maintenance team wants to know how long a machine ran normally between two stops.",
    practice: [
      {
        question: "For each machine, the gap in minutes between the end of the previous downtime and the start of the next one (machine_id, khoang_cach_phut, rounded to 1 decimal). Drop the first row of each machine.",
        hint: "Calculate LAG(end_time) in a subquery, then filter khoang_cach_phut IS NOT NULL in the outer query.",
      },
      {
        question: "Total downtime per machine (machine_code, tong_phut, rounded to 1 decimal), keeping only machines with a total over 60 minutes.",
        hint: "JOIN machines, GROUP BY machine_code, HAVING SUM(duration_minutes) > 60.",
      },
    ],
    mistakes: [
      "Subtracting times as numbers instead of using EXTRACT(EPOCH), which gives wrong results when the interval crosses a day.",
      "Forgetting PARTITION BY machine, so the gap uses events from a different machine.",
      "Ignoring negative gaps, so overlapping events are not detected.",
    ],
    summary: [
      "EXTRACT(EPOCH FROM ...) gives a duration in seconds or minutes.",
      "LAG by machine finds the gaps between events.",
      "A negative gap is a sign that the data needs checking.",
    ],
  },
};
