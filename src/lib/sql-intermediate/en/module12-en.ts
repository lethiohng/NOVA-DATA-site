import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 12 (English): Data manipulation, date series, pivoting, type conversion, CASE WHEN and FILTER. Keys match lesson ids in module12.ts. */
export const module12En: Record<string, SqlLessonEn> = {
  "32": {
    title: "DML: INSERT, UPDATE, DELETE",
    objectives: [
      "Add new rows with INSERT ... VALUES.",
      "Change rows with a condition using UPDATE ... WHERE.",
      "Delete rows with a condition using DELETE ... WHERE and check the result with RETURNING.",
    ],
    prerequisites: "WHERE and conditions on several columns (SQL Basic course, lesson 11).",
    explanation: [
      "DML (Data Manipulation Language) is the group of commands that change data: INSERT adds rows, UPDATE changes rows, DELETE removes rows.",
      "UPDATE and DELETE must always have a WHERE. If you forget WHERE, the command applies to the whole table. Before running on real data, write a SELECT with the same condition to check first.",
      "RETURNING sends back the rows that were just inserted, updated or deleted, so you see the result immediately without a separate SELECT. On the practice server, every change is rolled back, so you can try safely.",
    ],
    example: {
      explain: [
        "WHERE machine_type = 'Press' limits the update to press machines.",
        "RETURNING shows the new ideal_cycle_sec value right after the change.",
      ],
    },
    factory: "After an improvement, the ideal cycle of press machines is increased by 5%, and the list of changed machines needs to be checked.",
    practice: [
      {
        question: "Increase ideal_cycle_sec by 5% for machines with machine_type = 'CNC'. Use UPDATE ... RETURNING to show the new machine_code and ideal_cycle_sec.",
        hint: "UPDATE machines SET ideal_cycle_sec = ideal_cycle_sec * 1.05 WHERE machine_type = 'CNC' RETURNING ...",
      },
      {
        question: "Add a new production line with line_id 5, line_code 'LINE-E', line_name 'Line E', department_id 1 and location 'Building 3'. Use INSERT ... RETURNING line_code, location.",
        hint: "INSERT INTO production_lines (line_id, line_code, line_name, department_id, location) VALUES (5, ...) RETURNING ...",
      },
      {
        question: "Delete machine downtime events (downtime_events) where duration_minutes is less than 6. Use DELETE ... RETURNING downtime_id.",
        hint: "DELETE FROM downtime_events WHERE duration_minutes < 6 RETURNING downtime_id;",
      },
    ],
    mistakes: [
      "Forgetting WHERE in UPDATE or DELETE, so the command applies to the whole table.",
      "Using = NULL in WHERE instead of IS NULL, so no rows are updated or deleted.",
      "Inserting a row without all required (NOT NULL) columns, or breaking a unique key such as an existing line_code.",
      "An INSERT without an ID can clash with the primary key when data is loaded with fixed IDs. The auto-increment counter is then out of date, so write the ID explicitly or synchronise the counter.",
    ],
    summary: [
      "INSERT adds rows, UPDATE changes rows, DELETE removes rows.",
      "UPDATE and DELETE always need WHERE.",
      "RETURNING shows the rows that changed.",
    ],
    next: "Lesson 33 generates a series of dates and times with GENERATE_SERIES.",
  },
  "33": {
    title: "GENERATE_SERIES: generate date and time series",
    objectives: [
      "Generate number and date series with GENERATE_SERIES.",
      "Use a date series to find days with no data.",
      "Join a date series to a data table with LEFT JOIN and COALESCE.",
    ],
    prerequisites: "LEFT JOIN (Intermediate course, lesson 3) and type casting ::date (SQL Basic course, lesson 31).",
    explanation: [
      "GENERATE_SERIES(start, end, step) creates a sequence of consecutive values. For numbers, use GENERATE_SERIES(1, 5). For dates, use the step INTERVAL '1 day'.",
      "Date series are very useful for reports: if you only GROUP BY date, days with no data go missing. Join the date series to the data with LEFT JOIN to keep every day.",
      "When a day has no data, SUM returns NULL. Use COALESCE(SUM(...), 0) to show 0.",
    ],
    example: {
      explain: [
        "The result has 4 rows: from 30/07/2026 to 02/08/2026.",
        "30/07 and 31/07 are in the series even though there is no production data for them.",
      ],
    },
    factory: "Managers need a daily output chart that includes every day, even days when a machine did not run, so the gaps are clearly visible.",
    practice: [
      {
        question: "Generate a number series from 1 to 5, with the alias so.",
        hint: "SELECT generate_series(1, 5) AS so;",
      },
      {
        question: "Generate a date series from 30/07/2026 to 02/08/2026 (column ngay), sorted by ngay.",
        hint: "Use generate_series with INTERVAL '1 day' and cast the result to ::date.",
      },
      {
        question: "For the date series from 30/07/2026 to 02/08/2026, calculate the good_qty output for each day (san_luong). Days with no data show 0. Sort by ngay.",
        hint: "WITH lich AS (date series) then LEFT JOIN with production_records on CAST(record_time AS date), using COALESCE(SUM(good_qty), 0).",
      },
    ],
    mistakes: [
      "Using GROUP BY by day without a date series, so days with no data disappear from the report.",
      "Using INNER JOIN instead of LEFT JOIN, which removes days with no data.",
      "Forgetting COALESCE, so days with no data show NULL instead of 0.",
    ],
    summary: [
      "GENERATE_SERIES creates a number or date series.",
      "Join the date series with LEFT JOIN so no days are missing.",
      "COALESCE(SUM(...), 0) shows 0 for empty days.",
    ],
    next: "Lesson 34 turns data from rows into columns using Conditional Aggregation (PIVOT).",
  },
  "34": {
    title: "PIVOT with Conditional Aggregation: turn rows into columns",
    objectives: [
      "Understand that PIVOT turns the values of one column into several result columns.",
      "Write a PIVOT with SUM(CASE WHEN ...) or COUNT FILTER.",
      "Give each group of values a clear column name.",
    ],
    prerequisites: "GROUP BY (SQL Basic course, lesson 25), CASE WHEN (module 10) and JOIN (module 7).",
    explanation: [
      "PostgreSQL does not have a standard PIVOT keyword like some other database systems. The common approach is Conditional Aggregation: for each value that should become a column, use SUM(CASE WHEN condition THEN value ELSE 0 END).",
      "Each new column corresponds to one condition. For example, shift 1 gets its own column, shift 2 gets its own column, and so on. The rows are still grouped as in a normal GROUP BY.",
      "You can use FILTER instead of CASE: SUM(value) FILTER (WHERE condition). Both give the same result; FILTER is easier to read when there is only one condition.",
    ],
    example: {
      explain: [
        "Each shift is one result row, and the two columns show the number of records without defects and with defects.",
        "The row data (each record) has been turned into columns (counts per group).",
      ],
    },
    factory: "The end-of-shift report needs each shift's output on the same row for each production line, so managers can compare shift 1, shift 2 and shift 3 directly.",
    practice: [
      {
        question: "For each production line (line_code), total good_qty by shift in three columns ca_1, ca_2, ca_3. Sort by line_code.",
        hint: "Join production_records with production_orders and production_lines, then use SUM(CASE WHEN shift_id = 1 THEN good_qty ELSE 0 END) for each shift.",
      },
      {
        question: "For each product_family, total total_qty by shift in three columns ca_1, ca_2, ca_3. Sort by product_family.",
        hint: "Join production_records with production_orders and products, then GROUP BY product_family.",
      },
    ],
    mistakes: [
      "Forgetting ELSE 0 in CASE, so unmatched groups return NULL and SUM skips them, which is misleading.",
      "Using duplicate or unclear column names, so readers cannot tell which column is which shift.",
      "Forgetting GROUP BY on the group column, so the result is a single row for the whole table.",
    ],
    summary: [
      "PIVOT in PostgreSQL is written with Conditional Aggregation.",
      "Each result column corresponds to one CASE condition.",
      "Use ELSE 0 to avoid NULL when aggregating.",
    ],
    next: "Lesson 35 converts and formats dates with CAST, TO_CHAR, TO_DATE and TO_TIMESTAMP.",
  },
  "35": {
    title: "Type Conversion: CAST, TO_CHAR, TO_DATE, TO_TIMESTAMP",
    objectives: [
      "Format a date as text with TO_CHAR.",
      "Read a date string in a given format with TO_DATE and TO_TIMESTAMP.",
      "Choose the right conversion for each reporting situation.",
    ],
    prerequisites: "CAST and :: (SQL Basic course, lesson 31) and GROUP BY.",
    explanation: [
      "TO_CHAR(value, format) turns a date or number into text using a pattern. For example 'YYYY-MM' gives year and month, and 'DD/MM/YYYY' gives a day-first date.",
      "TO_DATE(text, format) reads a text as a date using the exact pattern. TO_TIMESTAMP works the same way but for both date and time.",
      "When grouping by month, TO_CHAR(record_time, 'YYYY-MM') gives one group per month. This is easier to read than joining year and month manually.",
    ],
    example: {
      explain: [
        "TO_CHAR turns record_time into a year-month text, then GROUP BY groups by month.",
        "Each result row is one month with its total good output.",
      ],
    },
    factory: "The monthly report for the director needs clear month labels, and dates typed in from an Excel file, such as 15/09/2026, must be read in the correct format.",
    practice: [
      {
        question: "Total good_qty by month, with the month label in the format 'YYYY-MM' (column thang) and the total as san_luong. Sort by thang.",
        hint: "TO_CHAR(record_time, 'YYYY-MM') and GROUP BY that label.",
      },
      {
        question: "Read the text '15/09/2026' as a date using TO_DATE and alias it ngay.",
        hint: "TO_DATE('15/09/2026', 'DD/MM/YYYY').",
      },
      {
        question: "Convert the date '2026-09-15' to text in the format 'DD/MM/YYYY' using TO_CHAR (column ngay_viet).",
        hint: "Read the text with TO_DATE first, then format it with TO_CHAR.",
      },
    ],
    mistakes: [
      "Using the wrong format pattern, for example 'MM/DD/YYYY' for a day-first date, so the day is read incorrectly.",
      "Confusing MM (month) with mm (minutes). In TO_CHAR, MM is month and MI is minutes.",
      "Grouping by a timestamp column instead of the formatted text, so every second becomes its own group.",
    ],
    summary: [
      "TO_CHAR turns a date or number into text using a pattern.",
      "TO_DATE and TO_TIMESTAMP read text using a pattern.",
      "Choose a format pattern that matches the input data.",
    ],
    next: "Lesson 36 writes nested CASE WHEN for more complex grouping.",
  },
  "36": {
    title: "Advanced CASE WHEN: nested CASE and multiple conditions",
    objectives: [
      "Write a CASE WHEN with several conditions checked in order.",
      "Nest one CASE inside another CASE.",
      "Put the conditions in the right order so no branch is skipped.",
    ],
    prerequisites: "Basic CASE WHEN (module 10, lesson 24).",
    explanation: [
      "CASE WHEN checks conditions from top to bottom. When one condition is true, its result is chosen and the other branches do not run. So the more specific condition must come first.",
      "You can nest a CASE inside a branch of another CASE. This is useful when classifying by two criteria, for example by shift and then by output level.",
      "Always include an ELSE to handle the remaining cases. Without ELSE, rows that match no branch get NULL.",
    ],
    example: {
      explain: [
        "The condition ng_qty = 0 is checked first, so rows without defects always go into the first branch.",
        "A row that matches no branch gets the value in ELSE.",
      ],
    },
    factory: "Managers want to classify each record by shift and by good output, to see which shift often has low output.",
    practice: [
      {
        question: "For the first 10 records by record_id, add a label muc_loi: 'Không lỗi' when ng_qty = 0, 'Lỗi ít' when ng_qty <= 2, otherwise 'Lỗi nhiều'.",
        hint: "Write the CASE with conditions ordered from specific to general, and include ELSE.",
      },
      {
        question: "For the first 10 records by record_id, add a label nhan: if shift_id = 1 then 'Ca 1 - đạt cao' when good_qty >= 300, otherwise 'Ca 1 - thường'; if not shift 1 then 'Ca khác'.",
        hint: "Place a nested CASE inside the branch for shift_id = 1.",
      },
    ],
    mistakes: [
      "Putting a general condition before a specific one, so the specific branch is never chosen.",
      "Forgetting ELSE, which gives unexpected NULL values for rows that match no branch.",
      "Nesting too many CASE expressions, which makes the statement hard to read. For complex logic, consider moving it into a CTE.",
    ],
    summary: [
      "CASE checks conditions from top to bottom and stops at the first true branch.",
      "A CASE can be nested inside a branch of another CASE.",
      "Always include ELSE to avoid unwanted NULL values.",
    ],
    next: "Lesson 37 uses FILTER to combine several aggregate functions in one statement.",
  },
  "37": {
    title: "FILTER with several aggregate functions",
    objectives: [
      "Use FILTER for conditional aggregation on each function, such as COUNT, SUM and AVG.",
      "Write several metrics in one GROUP BY statement.",
      "Compare FILTER with CASE to choose the more readable style.",
    ],
    prerequisites: "GROUP BY, aggregate functions and CASE WHEN (SQL Basic course and module 10).",
    explanation: [
      "FILTER (WHERE condition) placed after an aggregate function counts only the rows that meet that condition. For example, COUNT(*) FILTER (WHERE ng_qty > 0) counts the records that have defects.",
      "Each function can have its own FILTER in the same SELECT, so one statement can calculate several different metrics under different conditions.",
      "FILTER is equivalent to SUM(CASE WHEN condition THEN value ELSE 0 END), but shorter when each function has only one condition.",
    ],
    example: {
      explain: [
        "Each shift has the number of records with defects and the total good output, calculated in the same statement.",
        "FILTER keeps the condition attached to the aggregate function it applies to.",
      ],
    },
    factory: "The quality report by production line needs the number of records with defects, the good output of shift 2 and the average output of shift 1, all on one row per line.",
    practice: [
      {
        question: "For each production line (line_code), count the records with ng_qty > 0 (so_ban_ghi_co_ng), total the good_qty of shift 2 (tot_ca_2) and average the total_qty of shift 1 (tb_ca_1). Use FILTER. Sort by line_code.",
        hint: "Write COUNT(*) FILTER (WHERE ...), SUM(...) FILTER (WHERE shift_id = 2) and AVG(...) FILTER (WHERE shift_id = 1), then GROUP BY line_code.",
      },
      {
        question: "For each product_family, count the records with ng_qty > 0 (ban_ghi_co_ng) and total the ng_qty for shifts 2 and 3 only (ng_ca_2_3). Sort by product_family.",
        hint: "Use COUNT(*) FILTER (WHERE ng_qty > 0) and SUM(ng_qty) FILTER (WHERE shift_id IN (2, 3)).",
      },
    ],
    mistakes: [
      "Putting FILTER in the wrong place, for example using one WHERE for the whole statement instead of FILTER on each function, so every metric is limited to the same condition.",
      "Using COUNT(*) FILTER but forgetting that COUNT(*) counts rows, not non-NULL values. Use COUNT(column) when you need to count real values.",
      "Forgetting GROUP BY, so the metrics are calculated over the whole table.",
    ],
    summary: [
      "FILTER attaches a condition to one aggregate function.",
      "One statement can calculate several metrics with different conditions.",
      "Use GROUP BY so each group has one result row.",
    ],
    next: "This is the last lesson of the SQL Intermediate course.",
  },
};
