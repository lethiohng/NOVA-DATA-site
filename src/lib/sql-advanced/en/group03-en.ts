import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Group 3 (English): Database and performance, modules 7 to 9. Keys match lesson ids in group03.ts. */
export const group03En: Record<string, SqlLessonEn> = {
  "13": {
    title: "Fact, Dimension and Star Schema",
    objectives: [
      "Tell fact tables (measures, events) apart from dimension tables (descriptive context).",
      "Identify the grain of a fact table.",
      "Build a star-style query: one fact joined to several dimensions.",
    ],
    prerequisites: "JOIN across several tables and GROUP BY (this course, lesson 1).",
    explanation: [
      "A fact table records measurable events, such as the good output and defects of a production record. Dimension tables describe the context: production line, product, shift, date.",
      "The grain is the level of detail of one fact row. For example, one row is one production record, or one row is the total per day, line and product. Define the grain before calculating, because summing at the wrong grain multiplies the figures.",
      "A star schema has one fact in the middle with dimensions around it. A snowflake schema splits dimensions into smaller tables, for example a line linked to a plant. For BI, the star is usually easier to query.",
    ],
    example: {
      explain: [
        "production_records acts as the fact; the line and product tables are the dimensions.",
        "The grain of the result is day, line and product: one row for each combination.",
      ],
    },
    factory: "The BI team needs a flat table to load into the dashboard: each row is the output of one day, one production line and one product.",
    practice: [
      {
        question: "Build a flat star-style table: ngay (date type), line_code, product_code, good_qty and ng_qty, grouped by day, line and product. Show the first 10 rows.",
        hint: "CAST(record_time AS date) AS ngay, SUM(good_qty), SUM(ng_qty), GROUP BY 1, 2, 3.",
      },
      {
        question: "Check the grain: count the rows of the summary table by day, line and product (so_dong).",
        hint: "Put the GROUP BY query in a subquery, then COUNT(*) outside.",
      },
    ],
    mistakes: [
      "Summing measures at the wrong grain. Summing an already daily-aggregated table into monthly totals is fine, but joining a dimension onto a fact at the wrong level multiplies rows.",
      "Not stating the grain at design time, so later queries calculate different things.",
      "Putting descriptive attributes (names, codes) in the fact table instead of the dimension, which makes the table large and hard to change.",
    ],
    summary: [
      "A fact holds measures; a dimension holds descriptive context.",
      "Define the grain before aggregating.",
      "Star schema: one fact joined to several dimensions.",
    ],
  },
  "14": {
    title: "Data history and Slowly Changing Dimensions",
    objectives: [
      "Understand why a dimension needs history when an attribute changes.",
      "Use a validity range (valid from, valid to) to find the correct version at a point in time.",
      "Tell SCD type 1 (overwrite) and type 2 (keep history) apart.",
    ],
    prerequisites: "Fact and dimension (previous lesson) and the BETWEEN condition.",
    explanation: [
      "Example: production line LINE-A moved from Building 1 to Building 2 on 1 July. If you only overwrite the location with the new value, the Q1 report will show the wrong location.",
      "SCD type 1 overwrites the old value and keeps no history. SCD type 2 adds a new row with a validity range (valid from and valid to), so the old version is kept.",
      "To find the version valid on date X, filter for X between valid from and valid to. The NOVA data set has no history table, so this lesson builds sample data with VALUES.",
    ],
    example: {
      explain: [
        "15 March 2025 falls in the range of the Building 1 version, so the result is Building 1.",
        "The end date 9999-12-31 is a convention for the version that is currently valid.",
      ],
    },
    factory: "The Q1 output report must show the line's location at that time, not its current location.",
    practice: [
      {
        question: "Using the sample history of LINE-A (Building 1 from 2025-01-01 to 2025-06-30, Building 2 from 2025-07-01 to 9999-12-31), find the location of LINE-A on 2025-08-01 (vi_tri).",
        hint: "Keep the VALUES table as in the example and filter DATE '2025-08-01' BETWEEN hieu_luc_tu AND hieu_luc_den.",
      },
      {
        question: "Count the history versions for each line (line_code, so_phien_ban), using the sample history with LINE-A (2 versions) and LINE-B (1 version: Building 2 from 2025-01-01 to 9999-12-31).",
        hint: "Write a VALUES list with 3 rows, then GROUP BY line_code.",
      },
    ],
    mistakes: [
      "Using SCD type 1 for data that needs historical reporting, so past figures change when the attribute changes.",
      "Using < and > instead of BETWEEN with inclusive bounds, which drops the days equal to the start or end date.",
      "Having no convention for the current version (an empty or distant end date), so the query misses rows.",
    ],
    summary: [
      "SCD type 2 keeps history using validity ranges.",
      "Find the right version with a date-in-range condition.",
      "Historical reports must use the version that was valid at that time.",
    ],
  },
  "15": {
    title: "B-tree indexes, composite indexes and EXPLAIN",
    objectives: [
      "Understand why a B-tree index speeds up searching and sorting.",
      "Create a composite index with the right column order.",
      "Read a query plan with EXPLAIN.",
    ],
    prerequisites: "WHERE, ORDER BY and LIMIT (Basic course).",
    explanation: [
      "A B-tree index is a sorted structure that helps PostgreSQL find rows by equality or range without reading the whole table.",
      "A composite index has several columns, for example (machine_id, record_time). The first column should be the one filtered with equality, and the next column is the one used for sorting or range filtering.",
      "EXPLAIN shows the plan: a full table scan (Seq Scan) or using an index (Index Scan). EXPLAIN ANALYZE actually runs the query and adds the real timing.",
    ],
    example: {
      explain: [
        "With the index (machine_id, record_time), PostgreSQL gets the records of machine 3 in time order and stops after 10 rows.",
        "Without an index, the plan would scan the whole table and then sort it.",
      ],
    },
    factory: "The machine monitoring screen must show the 10 latest records of one machine within milliseconds, even when the table has millions of rows.",
    practice: [
      {
        question: "List the 10 latest records of the machine with machine_id = 1 (record_id, record_time, good_qty), written to suit the index (machine_id, record_time).",
        hint: "WHERE machine_id = 1 ORDER BY record_time DESC LIMIT 10.",
      },
      {
        question: "Count the records of the first day that has data (so_ban_ghi). Write the condition as a time range, without putting a function on the record_time column.",
        hint: "record_time >= first_day AND record_time < first_day + 1, where first_day is MIN(record_time)::date.",
      },
    ],
    mistakes: [
      "Putting the sort column before the equality-filter column in a composite index, so PostgreSQL cannot use it fully.",
      "Putting a function on the column, such as CAST(record_time AS date) = ..., which stops the index from being used.",
      "Creating too many indexes: each index makes INSERT and UPDATE slower.",
    ],
    summary: [
      "A B-tree index speeds up filtering and sorting.",
      "The column order in a composite index matters.",
      "EXPLAIN reads the query plan; EXPLAIN ANALYZE measures the real time.",
    ],
  },
  "16": {
    title: "Partial indexes, EXISTS and writing queries that are easy to optimise",
    objectives: [
      "Create a partial index that covers only the rows meeting a condition.",
      "Choose EXISTS or NOT EXISTS instead of IN when checking existence.",
      "Write conditions that let PostgreSQL use an index.",
    ],
    prerequisites: "B-tree indexes (previous lesson) and the EXISTS subquery (Intermediate course, module 8).",
    explanation: [
      "A partial index stores only the rows that meet the WHERE condition used when it is created. For example, an index for inspections with result = 'NG' is smaller and faster than an index for all inspections.",
      "EXISTS stops as soon as it finds one matching row, so it suits checking existence. NOT EXISTS is the negated version.",
      "Do not put a function on the filtered column. Write the condition as a range or a direct comparison so the index can still be used.",
    ],
    example: {
      explain: [
        "Each order needs only one NG inspection to appear in the result.",
        "A suitable partial index: CREATE INDEX ... ON quality_inspections (order_id) WHERE result = 'NG'.",
      ],
    },
    factory: "The quality page needs to list quickly the orders that have ever had an NG result, for investigation.",
    practice: [
      {
        question: "List the orders that have at least one NG inspection (order_code), using EXISTS.",
        hint: "As in the example, filter result = 'NG' in the EXISTS subquery.",
      },
      {
        question: "Count the orders with no NG inspection (so_don), using NOT EXISTS.",
        hint: "NOT EXISTS with the same subquery, then COUNT(*).",
      },
    ],
    mistakes: [
      "Using NOT IN with a subquery that contains NULL: the result becomes empty. NOT EXISTS is safer.",
      "Creating a partial index but writing the query with a different condition, so PostgreSQL does not use the index.",
      "Using DISTINCT to remove duplicates instead of EXISTS, which makes the query slower.",
    ],
    summary: [
      "A partial index stores only the rows that are needed.",
      "EXISTS and NOT EXISTS check existence efficiently.",
      "Keep filtered columns free of functions.",
    ],
  },
  "17": {
    title: "Views and reporting views",
    objectives: [
      "Understand that a view is a named query that stores no data.",
      "Write the query that defines a production and quality report view.",
      "Use a view like a table in a further query.",
    ],
    prerequisites: "JOIN, GROUP BY and CTE (the first lessons of this course).",
    explanation: [
      "A view is a query saved under a name. Each time the view is used, PostgreSQL runs the original query again, so the data is always up to date.",
      "A view saves dashboards and end users from rewriting complex JOINs and calculations. You only need to make sure the definition has the right grain.",
      "For a slow query that does not need always-fresh data, use a materialized view (next lesson).",
    ],
    example: {
      explain: [
        "This SELECT is the definition of the bao_cao_san_luong view if written as CREATE VIEW.",
        "One row per production line, with the grain kept clear.",
      ],
    },
    factory: "Dashboards need the same NG rate definition. A view lets every report use one shared formula.",
    practice: [
      {
        question: "Write the query that defines the production line report (line_code, good_qty, ng_qty, ty_le_ng), as in the example.",
        hint: "As in the example, group by line_code.",
      },
      {
        question: "Using the report above (CTE bao_cao): get the production lines whose ty_le_ng is higher than the average ty_le_ng of all lines (line_code).",
        hint: "WHERE ty_le_ng > (SELECT AVG(ty_le_ng) FROM bao_cao).",
      },
    ],
    mistakes: [
      "Thinking a view stores data: a view only stores the query, so a slow view is still slow.",
      "Defining a view without stating its grain, so later users aggregate it incorrectly.",
      "Putting ORDER BY in a view and expecting the order to be kept when the view is queried; the order is not guaranteed.",
    ],
    summary: [
      "A view is a named query that always runs on current data.",
      "One shared view definition keeps reports consistent.",
      "State the grain of the view.",
    ],
  },
  "18": {
    title: "Materialized views, INSERT ON CONFLICT and transactions",
    objectives: [
      "Use a materialized view to store results and refresh them on a schedule.",
      "Write a KPI snapshot with INSERT ... ON CONFLICT so rows are not duplicated.",
      "Understand COMMIT and ROLLBACK to keep data consistent (ACID).",
    ],
    prerequisites: "Views (previous lesson) and GROUP BY.",
    explanation: [
      "A materialized view stores the query result as real data. You need REFRESH MATERIALIZED VIEW to update it, which suits reports that run on a schedule, such as every night.",
      "INSERT ... ON CONFLICT (key) DO UPDATE writes a daily snapshot: if the day already exists it is updated, and if not it is inserted. So running the job again does not create duplicate rows.",
      "A transaction (BEGIN, COMMIT, ROLLBACK) groups several operations into one unit. ACID guarantees that either all of them succeed or none is written. While another transaction holds a lock on a row, other operations must wait.",
    ],
    example: {
      explain: [
        "This result is the content of a daily KPI snapshot.",
        "When it is written to a snapshot table, the key is the day, so ON CONFLICT (day) updates exactly that day's row.",
      ],
    },
    factory: "Every night the system closes the day's KPIs. If the job runs again, the figures must be updated, not doubled.",
    practice: [
      {
        question: "Create the KPI snapshot for the first 7 days (ngay, good_qty, ng_qty), sorted by day.",
        hint: "As in the example: GROUP BY day, ORDER BY day, LIMIT 7.",
      },
      {
        question: "Calculate the daily NG rate (ngay, ng_rate rounded to 2 decimals) for the first 7 days, as total NG divided by total sample.",
        hint: "ROUND(100.0 * SUM(ng_qty) / SUM(total_qty), 2).",
      },
    ],
    mistakes: [
      "Forgetting REFRESH, so the materialized view shows old data.",
      "Using a plain INSERT for a daily snapshot: running it again causes a key clash or duplicated data.",
      "Running several operations without BEGIN and COMMIT, so one failed step leaves the data half-written.",
    ],
    summary: [
      "A materialized view stores results and needs REFRESH.",
      "INSERT ... ON CONFLICT writes snapshots without duplicates.",
      "Transactions keep data consistent under ACID.",
    ],
  },
};
