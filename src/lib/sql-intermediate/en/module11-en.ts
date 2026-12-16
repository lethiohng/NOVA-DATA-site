import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 11 (English): Window functions. Keys match lesson ids in module11.ts. */
export const module11En: Record<string, SqlLessonEn> = {
  "26": {
    title: "What is a window function? OVER and PARTITION BY",
    objectives: [
      "Tell the difference between a window function and GROUP BY.",
      "Use OVER to calculate over a group while keeping every row.",
      "Use PARTITION BY to split rows into groups inside a window.",
    ],
    prerequisites: "GROUP BY and aggregate functions (SQL Basic course, module 06).",
    explanation: [
      "GROUP BY collapses rows into one row per group. A window function calculates over a group but keeps all the rows.",
      "OVER () calculates over the whole table. OVER (PARTITION BY column) calculates separately for each group defined by that column.",
      "Example: SUM(good_qty) OVER (PARTITION BY machine_id) shows, on every record, the total output of that machine.",
    ],
    example: {
      explain: [
        "Each row is still one production record.",
        "The tong_may column shows the total output of that machine, repeated on each of its rows.",
      ],
    },
    factory: "Every record needs the machine's total output shown alongside it, so you can see its share of the contribution.",
    practice: [
      {
        question: "Get order_id, machine_id, good_qty and the total good_qty per order (alias tong_don) for the first 10 records.",
        hint: "SUM(good_qty) OVER (PARTITION BY order_id) AS tong_don, ORDER BY record_id LIMIT 10.",
      },
      {
        question: "Get full_name, role and the number of employees with the same role (COUNT(*) OVER (PARTITION BY role) AS so_cung_role) for all employees.",
        hint: "COUNT(*) OVER (PARTITION BY role).",
      },
    ],
    mistakes: [
      "Confusing a window with GROUP BY and expecting fewer rows in the result.",
      "Forgetting PARTITION BY, so the calculation runs over the whole table instead of each group.",
    ],
    summary: [
      "A window function keeps every row.",
      "OVER defines the window of calculation.",
      "PARTITION BY splits the rows into groups.",
    ],
    next: "Lesson 27 ranks rows with ROW_NUMBER, RANK and DENSE_RANK.",
  },
  "27": {
    title: "ROW_NUMBER, RANK and DENSE_RANK",
    objectives: [
      "Number rows with ROW_NUMBER.",
      "Understand how RANK and DENSE_RANK handle tied rows differently.",
      "Rank within groups using PARTITION BY.",
    ],
    prerequisites: "Window functions (lesson 26) and ORDER BY (SQL Basic course).",
    explanation: [
      "ROW_NUMBER() numbers rows 1, 2, 3... and ignores ties. Two equal rows still get different numbers.",
      "RANK() gives tied rows the same number and then skips the next number (1, 1, 3). DENSE_RANK() gives the same number but does not skip (1, 1, 2).",
      "Combine PARTITION BY to rank within each group, for example each production line. The ORDER BY inside OVER decides the ranking order.",
    ],
    example: {
      explain: [
        "Within each machine, records are sorted by good_qty from highest to lowest.",
        "stt = 1 is the record with the highest output for that machine.",
      ],
    },
    factory: "Rank production lines by output to find the leading line and the line that needs support.",
    practice: [
      {
        question: "For each machine, get the record with the highest good_qty (use ROW_NUMBER in a CTE and filter stt = 1). Get machine_id, record_id, good_qty.",
        hint: "The CTE numbers rows with ROW_NUMBER() OVER (PARTITION BY machine_id ORDER BY good_qty DESC); the main query uses WHERE stt = 1.",
      },
      {
        question: "Rank employees by hire date (hire_date ascending) within each role using RANK. Get full_name, role, hang.",
        hint: "RANK() OVER (PARTITION BY role ORDER BY hire_date).",
      },
    ],
    mistakes: [
      "Using ROW_NUMBER when there are ties and you need to keep both rows; in that case use RANK.",
      "Not being able to filter the top N because the window is not placed in a CTE or subquery.",
    ],
    summary: [
      "ROW_NUMBER gives a unique number.",
      "RANK and DENSE_RANK handle ties.",
      "Filter the top N with a CTE.",
    ],
    next: "Lesson 28 compares a row with the rows before and after it using LAG and LEAD.",
  },
  "28": {
    title: "LAG and LEAD: compare with the previous and next row",
    objectives: [
      "Get the value of the previous row with LAG.",
      "Get the value of the next row with LEAD.",
      "Calculate the difference between consecutive rows.",
    ],
    prerequisites: "Window functions and ORDER BY (lessons 26 and 27).",
    explanation: [
      "LAG(column, n) gets the value of the column n rows earlier within the same window. LEAD gets the value n rows later.",
      "You must have ORDER BY inside OVER so the database knows which row comes before and which comes after.",
      "The first row has a LAG of NULL (and the last row has a LEAD of NULL). You can set a default value as the third argument.",
    ],
    example: {
      explain: [
        "truoc is the good_qty of the previous record for the same machine.",
        "chenh_lech is the change from the last record.",
      ],
    },
    factory: "Compare the current shift's output with the previous shift to spot abnormal changes.",
    practice: [
      {
        question: "For each order (order_id), get record_id, good_qty and the good_qty of the previous row (LAG) ordered by record_time, for the first 10 rows.",
        hint: "LAG(good_qty) OVER (PARTITION BY order_id ORDER BY record_time), LIMIT 10.",
      },
      {
        question: "Get order_code, planned_qty and the planned_qty of the next order (LEAD) ordered by start_time, for the first 5 rows.",
        hint: "LEAD(planned_qty) OVER (ORDER BY start_time).",
      },
    ],
    mistakes: [
      "Forgetting ORDER BY inside OVER, so LAG returns an arbitrary row.",
      "Not handling the first row, where LAG is NULL, when calculating the difference.",
    ],
    summary: [
      "LAG takes the previous row, LEAD takes the next row.",
      "ORDER BY is needed to define the sequence.",
    ],
    next: "Lesson 29 calculates running totals and moving averages with a frame.",
  },
  "29": {
    title: "Running totals and moving averages: ROWS BETWEEN",
    objectives: [
      "Calculate a running total with SUM OVER and ORDER BY.",
      "Understand the ROWS BETWEEN frame to limit the window.",
      "Calculate a 7-row moving average.",
    ],
    prerequisites: "LAG/LEAD and windows (lessons 26 to 28).",
    explanation: [
      "SUM(column) OVER (ORDER BY sequence) gives the running total from the start up to the current row.",
      "ROWS BETWEEN n PRECEDING AND CURRENT ROW limits the window to the n rows before and the current row. It is used for moving averages.",
      "Rows must be sorted correctly by time for running totals and moving averages to make sense.",
    ],
    example: {
      explain: [
        "The derived table calculates output per day.",
        "SUM OVER (ORDER BY ...) adds up from the first day to the current day.",
      ],
    },
    factory: "Track the cumulative output for the month and the 7-day average to see the trend.",
    practice: [
      {
        question: "Calculate the running total of good_qty ordered by record_id for the first 10 records (alias luy_ke).",
        hint: "SUM(good_qty) OVER (ORDER BY record_id), LIMIT 10.",
      },
      {
        question: "Calculate the moving average of good_qty over the last 3 records (current row and 2 rows before) ordered by record_id, for the first 10 rows.",
        hint: "AVG(good_qty) OVER (ORDER BY record_id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW).",
      },
    ],
    mistakes: [
      "Forgetting ORDER BY, so the running total is not in time order.",
      "Miscounting rows in ROWS BETWEEN: 6 PRECEDING plus the current row is 7 rows.",
    ],
    summary: [
      "SUM OVER (ORDER BY) gives a running total.",
      "ROWS BETWEEN limits a sliding window.",
    ],
    next: "Lesson 30 gets the first and last values in a group with FIRST_VALUE and LAST_VALUE.",
  },
  "30": {
    title: "FIRST_VALUE and LAST_VALUE",
    objectives: [
      "Get the first value in a window with FIRST_VALUE.",
      "Get the last value with LAST_VALUE and understand why a full frame is needed.",
      "Apply these to grouped sequences of data.",
    ],
    prerequisites: "Windows and frames (lessons 26 and 29).",
    explanation: [
      "FIRST_VALUE(column) returns the first value in the window, in ORDER BY sequence.",
      "LAST_VALUE(column) returns the last value, but by default the frame only goes to the current row, so you usually need ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.",
      "These functions are useful when comparing a row with the first or last value of its group, such as the start and end state of a shift.",
    ],
    example: {
      explain: [
        "Each order has one first value, repeated on every row of that order.",
        "The current good_qty is compared with the first record of the order.",
      ],
    },
    factory: "Compare the output of each reading with the first reading of the same production order.",
    practice: [
      {
        question: "For each machine, get the good_qty of the last record by record_time (LAST_VALUE with a full frame), for the first 10 rows.",
        hint: "LAST_VALUE(good_qty) OVER (PARTITION BY machine_id ORDER BY record_time ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING).",
      },
      {
        question: "For each production line (line_id), get the planned_qty of the first order by start_time (FIRST_VALUE), for all orders.",
        hint: "FIRST_VALUE(planned_qty) OVER (PARTITION BY line_id ORDER BY start_time).",
      },
    ],
    mistakes: [
      "Using LAST_VALUE with the default frame, which returns the current row instead of the last row of the group.",
      "Forgetting ORDER BY, so FIRST_VALUE is undefined.",
    ],
    summary: [
      "FIRST_VALUE gets the first value of a group.",
      "LAST_VALUE needs a full frame.",
    ],
    next: "Lesson 31 is the summary: get the latest record of each group.",
  },
  "31": {
    title: "Latest record of each group",
    objectives: [
      "Get the latest record of each group using ROW_NUMBER.",
      "Understand how to use DISTINCT ON in PostgreSQL.",
      "Combine window functions with a CTE to answer a reporting question.",
    ],
    prerequisites: "ROW_NUMBER (lesson 27) and CTE (module 09).",
    explanation: [
      "'The latest status of each machine' is a very common pattern. The approach: number the records in each group by time, descending, then keep number 1.",
      "PostgreSQL has DISTINCT ON (column) ORDER BY ... which gets the first row of each group. It is shorter, but only works in PostgreSQL.",
      "This is the module summary: it combines CTEs, window functions and filtering to answer a real question.",
    ],
    example: {
      explain: [
        "Within each machine, records are numbered from the newest (1) to older ones.",
        "WHERE stt = 1 keeps exactly the latest record of each machine.",
      ],
    },
    factory: "Managers need the latest status and output of each machine to make decisions immediately.",
    practice: [
      {
        question: "For each order (order_id), get record_id and record_time of the latest record by record_time (use a CTE and ROW_NUMBER).",
        hint: "WITH ... ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY record_time DESC) ..., WHERE stt = 1.",
      },
      {
        question: "For each production line (line_id), get the production order with the latest start_time (use DISTINCT ON in PostgreSQL).",
        hint: "SELECT DISTINCT ON (line_id) line_id, order_code, start_time FROM production_orders ORDER BY line_id, start_time DESC.",
      },
    ],
    mistakes: [
      "Forgetting DESC in ORDER BY, which gets the oldest record instead of the latest.",
      "With DISTINCT ON, the ORDER BY must start with the same column as DISTINCT ON.",
    ],
    summary: [
      "Number rows within groups and keep number 1 to get the latest record.",
      "DISTINCT ON is a short form in PostgreSQL.",
      "This is the pattern for a current-status report.",
    ],
    next: "You have finished the SQL Intermediate course. The combined exercises (Challenge) can be done next.",
  },
};
