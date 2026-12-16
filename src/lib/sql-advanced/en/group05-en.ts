import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Group 5 (English): Additional lessons: advanced data modification (module 12), performance, partitioning and data quality (module 13). Keys match lesson ids in group05.ts. */
export const group05En: Record<string, SqlLessonEn> = {
  "23": {
    title: "Advanced UPSERT: INSERT ON CONFLICT with a condition",
    objectives: [
      "Use INSERT ... ON CONFLICT DO UPDATE to insert or update by a unique key.",
      "Use EXCLUDED to get the value that was being inserted.",
      "Limit the update with a WHERE inside DO UPDATE.",
    ],
    prerequisites: "INSERT, UPDATE and unique keys (SQL Intermediate course, lesson 32).",
    explanation: [
      "An UPSERT inserts a row if it does not exist and updates it if it does. In PostgreSQL, write INSERT ... ON CONFLICT (key_column) DO UPDATE SET ...",
      "Inside DO UPDATE, EXCLUDED is the row that was being inserted. For example, SET unit_cost = EXCLUDED.unit_cost takes the new price from that row.",
      "You can add a WHERE in DO UPDATE to update only when the value really differs, which avoids unnecessary overwrites. DO NOTHING skips the duplicate row without raising an error.",
    ],
    example: {
      explain: [
        "The code M-MAT-001 already exists, so the row is not inserted; its unit_cost is updated to 26000.",
        "If the code does not exist, the statement inserts a new row.",
      ],
    },
    factory: "The material price list is updated every day from the supplier. If the code exists, its price is updated; if it is a new code, it is added.",
    practice: [
      {
        question: "Update the unit_cost of material 'M-MAT-002' to 27000 using UPSERT. Use ON CONFLICT (material_code) DO UPDATE and RETURNING material_code, unit_cost. Fill in the other columns (material_name 'Vật liệu 002', unit 'kg').",
        hint: "INSERT ... VALUES (...) ON CONFLICT (material_code) DO UPDATE SET unit_cost = EXCLUDED.unit_cost RETURNING ...",
      },
      {
        question: "Try again with 'M-MAT-003' and price 27000, but only update when the new price differs from the old one. Use a WHERE inside DO UPDATE and RETURNING material_code, unit_cost.",
        hint: "Add WHERE materials.unit_cost <> EXCLUDED.unit_cost after DO UPDATE SET ...",
      },
    ],
    mistakes: [
      "Using ON CONFLICT on a column with no UNIQUE constraint, which makes PostgreSQL raise an error.",
      "Forgetting EXCLUDED and writing the old value again, so the new value is never applied.",
      "Using DO UPDATE when you only want to skip the duplicate row. In that case use DO NOTHING.",
    ],
    summary: [
      "INSERT ... ON CONFLICT (key) DO UPDATE for an upsert.",
      "EXCLUDED is the row that was being inserted.",
      "A WHERE inside DO UPDATE limits which rows are updated.",
    ],
  },
  "24": {
    title: "Temporary tables and staging: processing data in several steps",
    objectives: [
      "Create a temporary table with CREATE TEMP TABLE to hold intermediate data.",
      "Understand the role of staging: keep the original, then transform in a later step.",
      "Use a CTE as staging inside one statement when no temporary table is needed.",
    ],
    prerequisites: "CTE (SQL Intermediate, module 9) and GROUP BY.",
    explanation: [
      "When data has to go through several steps, store the intermediate results in a temporary table. A TEMP TABLE only exists for the working session and disappears when the session ends.",
      "Staging is the area that holds raw data after it is loaded, kept unchanged so it can be checked and reprocessed. The cleaning and calculation steps read from staging and do not change the original directly.",
      "On the practice server, every run is rolled back, so a temporary table can only be used within one statement. In real work, you run the steps in order within the same session. A CTE is the alternative when you only need to split steps inside one statement.",
    ],
    example: {
      explain: [
        "The staging step takes the shift 1 records as intermediate data.",
        "The aggregation step reads from staging; the original production_records table is unchanged.",
      ],
    },
    factory: "Production data from the MES system is loaded raw into staging first. Only then is it cleaned and output calculated, so differences can be reconciled if something is wrong.",
    practice: [
      {
        question: "Create the temporary table stg_ca1 holding record_id, order_id and good_qty for records with shift_id = 1, using CREATE TEMP TABLE ... AS SELECT.",
        hint: "CREATE TEMP TABLE stg_ca1 AS SELECT record_id, order_id, good_qty FROM production_records WHERE shift_id = 1;",
      },
      {
        question: "Use a CTE as staging: take the records with shift_id = 1 as the staging step, then total good_qty by order_id (tong_dat) for the first 5 orders by order_id.",
        hint: "WITH staging AS (SELECT ... WHERE shift_id = 1) then SELECT order_id, SUM(good_qty) ... GROUP BY order_id.",
      },
    ],
    mistakes: [
      "Cleaning the original data directly, so nothing is left to reconcile against when there is an error.",
      "Thinking a temporary table lasts forever. It only exists within the working session.",
      "Using a temporary table when a CTE is enough, which makes the process more complicated than needed.",
    ],
    summary: [
      "A temporary table holds intermediate results within the session.",
      "Staging keeps raw data so it can be checked and reprocessed.",
      "A CTE splits steps inside one statement.",
    ],
  },
  "25": {
    title: "UPDATE FROM and DELETE USING: updating and deleting based on another table",
    objectives: [
      "Update data with values taken from another table using UPDATE ... FROM.",
      "Delete rows based on a join condition with another table using DELETE ... USING.",
      "Use RETURNING to check the result.",
    ],
    prerequisites: "JOIN (SQL Intermediate, module 7) and UPDATE, DELETE (SQL Intermediate, lesson 32).",
    explanation: [
      "UPDATE ... FROM lets the UPDATE statement join to another table. The join condition goes in WHERE, so only the rows that need changing are changed.",
      "DELETE ... USING works the same way for DELETE: the extra table goes after USING, and the join condition goes in WHERE.",
      "Both need a clear join condition. Without one, the statement can multiply rows or change the wrong data.",
    ],
    example: {
      explain: [
        "The join condition l.line_id = m.line_id changes only the machines that belong to LINE-A.",
        "RETURNING shows the machines that were updated.",
      ],
    },
    factory: "After a production line code is changed, the cycle times of the machines in that line need updating, and downtime events with a reason no longer in use need deleting.",
    practice: [
      {
        question: "Increase ideal_cycle_sec by 10% for machines in the production line with line_code = 'LINE-B'. Use UPDATE ... FROM and RETURNING m.machine_code, m.ideal_cycle_sec.",
        hint: "UPDATE machines m SET ... FROM production_lines l WHERE l.line_id = m.line_id AND l.line_code = 'LINE-B' RETURNING ...",
      },
      {
        question: "Delete the downtime events (downtime_events) whose reason is in category 'Other'. Use DELETE ... USING downtime_reasons and RETURNING d.downtime_id.",
        hint: "DELETE FROM downtime_events d USING downtime_reasons r WHERE r.reason_id = d.reason_id AND r.category = 'Other' RETURNING d.downtime_id;",
      },
    ],
    mistakes: [
      "Forgetting the join condition in WHERE, so the statement multiplies rows or changes the whole table.",
      "Using the wrong alias for the other table in the join condition.",
      "Running UPDATE or DELETE without first checking with a SELECT using the same condition.",
    ],
    summary: [
      "UPDATE ... FROM changes data using values from another table.",
      "DELETE ... USING deletes rows by a join condition.",
      "Always have a clear join condition and use RETURNING to check.",
    ],
  },
  "26": {
    title: "Stored procedures and PL/pgSQL: packaging logic in the database",
    objectives: [
      "Create a simple function with CREATE FUNCTION and reuse it in queries.",
      "Understand the difference between FUNCTION (returns a value) and PROCEDURE (called with CALL).",
      "Recognise when to keep logic in the database and when to keep it in the application layer.",
    ],
    prerequisites: "SELECT, aggregate functions and CASE WHEN (Basic course and SQL Intermediate, module 10).",
    explanation: [
      "A user-defined function packages a calculation so it can be reused many times. For example, calculating the NG rate from the number of defects and the total quantity.",
      "A FUNCTION returns a value and is called in SELECT or WHERE. A PROCEDURE returns no value and is called with CALL. A procedure can contain several steps and control transactions.",
      "PL/pgSQL is PostgreSQL's procedural language, with variables, IF and loops. Logic in the database is shared easily, but it is harder to test and change than application code, so use it only when it is really needed.",
    ],
    example: {
      explain: [
        "The function takes a number of defects and a total quantity, and returns a percentage.",
        "NULLIF(tong, 0) avoids a division-by-zero error when the total is 0.",
      ],
    },
    factory: "Many reports need the same NG rate formula. Putting the formula in a function means every report uses one consistent calculation.",
    practice: [
      {
        question: "Create the function ty_le_loi(ng int, tong int) returning the percentage ROUND(100.0 * ng / NULLIF(tong, 0), 2), using CREATE OR REPLACE FUNCTION ... LANGUAGE sql.",
        hint: "Write the function as a single SELECT statement between $$.",
      },
      {
        question: "Create the procedure ghi_nhan_dung(ten text) with CREATE PROCEDURE ... LANGUAGE plpgsql, whose body is only BEGIN and END (nothing else is needed yet).",
        hint: "CREATE PROCEDURE ghi_nhan_dung(ten text) LANGUAGE plpgsql AS $$ BEGIN END $$;",
      },
    ],
    mistakes: [
      "Calling a PROCEDURE with SELECT instead of CALL.",
      "Forgetting NULLIF, which causes a division-by-zero error when the total is 0.",
      "Putting too much business logic in the database, which makes it hard to maintain and test.",
    ],
    summary: [
      "A FUNCTION returns a value and is used in SELECT and WHERE.",
      "A PROCEDURE is called with CALL and can have several steps.",
      "Put logic in the database when it must be shared, and consider how easy it is to maintain.",
    ],
  },
  "27": {
    title: "Table partitioning: splitting a large table by time",
    objectives: [
      "Understand that partitioning splits a large table into parts by a key.",
      "Create a table partitioned by time range using PARTITION BY RANGE.",
      "Know why queries with a time condition run faster on a partitioned table.",
    ],
    prerequisites: "WHERE with a date range (Basic course, lesson 15) and indexes (SQL Advanced, module 8).",
    explanation: [
      "Partitioning splits a large table into several child tables (partitions) by one column, usually a time column. The data is still queried as if it were a single table.",
      "With PARTITION BY RANGE (record_time), each partition holds a time range, for example one month. When a query has a time condition, PostgreSQL reads only the relevant partitions (partition pruning).",
      "Partitioning helps when a table is very large and old data is rarely queried, for example to delete a whole old month quickly by dropping one partition. For a table of tens of thousands of rows like this data set, the benefit is small, but the syntax and the way of thinking are exactly the same as for large data.",
    ],
    example: {
      explain: [
        "The date-range condition takes only the August data.",
        "On a table partitioned by month, PostgreSQL reads only the August partition.",
      ],
    },
    factory: "A production records table spanning many years becomes very large. Partitioning by month makes monthly reports fast and makes archiving old data easy.",
    practice: [
      {
        question: "Create the table production_records_part (record_id bigint, record_time timestamp, good_qty int, ng_qty int, total_qty int) partitioned by ranges of record_time using PARTITION BY RANGE (record_time).",
        hint: "CREATE TABLE production_records_part (...) PARTITION BY RANGE (record_time);",
      },
      {
        question: "Count the records in production_records whose record_time falls in September 2026 (from 2026-09-01 up to but not including 2026-10-01), with the alias so_ban_ghi_thang_9.",
        hint: "Use a range condition: record_time >= '2026-09-01' AND record_time < '2026-10-01'.",
      },
    ],
    mistakes: [
      "Choosing a partition column that is rarely used in query conditions, so partition pruning is not helpful.",
      "Putting a function on the partition column in WHERE, so PostgreSQL cannot skip unneeded partitions.",
      "Creating partitions with gaps in the time range, which causes an error for rows outside the covered range.",
    ],
    summary: [
      "Partitioning splits a large table into child tables by key.",
      "PARTITION BY RANGE suits time-based data.",
      "Queries with a condition on the partition column are faster thanks to partition pruning.",
    ],
  },
  "28": {
    title: "EXPLAIN ANALYZE: reading the execution plan to optimise queries",
    objectives: [
      "Use EXPLAIN to see the execution plan of a query.",
      "Use EXPLAIN ANALYZE to see the actual time of each step.",
      "Recognise Seq Scan and Index Scan in a plan.",
    ],
    prerequisites: "B-tree indexes and composite indexes (SQL Advanced, lesson 15).",
    explanation: [
      "EXPLAIN shows the plan PostgreSQL intends to use to run the query, without actually running it. EXPLAIN ANALYZE runs the query for real and reports the actual time, so be careful with statements that change data.",
      "A Seq Scan reads the whole table. An Index Scan goes through an index to find the needed rows quickly. On a small table, PostgreSQL may choose a Seq Scan because it is faster.",
      "When reading a plan, look at the steps that take the most time (cost and actual time) and at estimated row counts that differ greatly from the real counts. That is often a sign that statistics need updating with ANALYZE.",
    ],
    example: {
      explain: [
        "The result shows the plan and the actual time of each step.",
        "If you see a Seq Scan on a large table with a selective condition, consider adding an index.",
      ],
    },
    factory: "The output-by-machine report slows down as data grows. Read the query plan to find the slow step and decide whether an index is needed.",
    practice: [
      {
        question: "Look at the plan (without running it) of the query counting records with machine_id = 3 in production_records. Use EXPLAIN, not ANALYZE.",
        hint: "EXPLAIN SELECT COUNT(*) FROM production_records WHERE machine_id = 3;",
      },
      {
        question: "Look at the plan (no ANALYZE) of the query that gets the record with record_id = 10 from production_records (SELECT *).",
        hint: "EXPLAIN SELECT * FROM production_records WHERE record_id = 10;",
      },
    ],
    mistakes: [
      "Using EXPLAIN ANALYZE with an UPDATE or DELETE on real data, because the statement really runs.",
      "Drawing conclusions from a single run. Timing varies, so compare several runs.",
      "Assuming a Seq Scan is always bad. For a small table or a condition that is not selective, a Seq Scan is a sensible choice.",
    ],
    summary: [
      "EXPLAIN shows the plan; EXPLAIN ANALYZE runs the query and measures the time.",
      "Seq Scan reads the whole table; Index Scan uses an index.",
      "Compare estimated and actual row counts to spot outdated statistics.",
    ],
  },
  "29": {
    title: "Advanced indexing: GIN, GiST and BRIN",
    objectives: [
      "Know the index types other than B-tree: GIN, GiST and BRIN, and when to use each.",
      "Create a BRIN index on a time column whose values increase over time.",
      "Understand that GIN is used for JSON data, arrays and text search.",
    ],
    prerequisites: "B-tree and composite indexes (SQL Advanced, lesson 15).",
    explanation: [
      "B-tree suits equality and range comparisons on simple values, and it is the default index type.",
      "GIN indexes values that contain many elements, such as arrays, JSONB and text. For example, finding records that have a particular key in JSONB.",
      "BRIN stores a summary for each block of data. It is very compact for large tables whose column values increase over time, such as record_time. GiST supports spatial data and approximate searches.",
    ],
    example: {
      explain: [
        "A BRIN index on start_time suits it, because start times increase in the order the orders were created.",
        "The index is much smaller than a B-tree on the same column, but it is effective for time-range conditions.",
      ],
    },
    factory: "The production records table keeps growing over time. A BRIN index speeds up time-range queries without using as much space as a B-tree.",
    practice: [
      {
        question: "Create a BRIN index named idx_records_time_brin on the record_time column of production_records.",
        hint: "CREATE INDEX idx_records_time_brin ON production_records USING BRIN (record_time);",
      },
      {
        question: "Create a B-tree index named idx_records_order_btree on the order_id column of production_records, to compare with BRIN.",
        hint: "CREATE INDEX idx_records_order_btree ON production_records (order_id);",
      },
    ],
    mistakes: [
      "Using BRIN on a column with random values rather than increasing ones. In that case BRIN barely helps.",
      "Choosing GIN for a simple numeric column. GIN suits values that contain many elements.",
      "Creating too many indexes, which slows INSERT, UPDATE and DELETE.",
    ],
    summary: [
      "B-tree is the default index type for simple comparisons.",
      "GIN for JSONB, arrays and text; GiST for spatial data.",
      "BRIN is compact for increasing time columns on large tables.",
    ],
  },
  "30": {
    title: "PIVOT and UNPIVOT: reshaping tables for reports",
    objectives: [
      "Turn row values into columns (PIVOT) using conditional aggregation.",
      "Turn columns into rows (UNPIVOT) using VALUES and LATERAL.",
      "Choose the table shape that suits the reporting tool.",
    ],
    prerequisites: "PIVOT with conditional aggregation (SQL Intermediate, lesson 34) and JOIN.",
    explanation: [
      "PIVOT turns the values of one column into several columns. PostgreSQL has no standard PIVOT keyword, so use SUM(CASE WHEN ...) or COUNT FILTER as you learned.",
      "UNPIVOT does the reverse: it turns several columns into several rows with two new columns, a name and a value. A common approach is CROSS JOIN LATERAL (VALUES ...) to list the columns.",
      "Reports usually need the wide shape (pivot) to read, while analysis tools usually need the long shape (unpivot) to filter and group. Choose the structure for its purpose.",
    ],
    example: {
      explain: [
        "Each order status is one row, and the production lines become columns.",
        "This is a PIVOT using FILTER, with the same idea as conditional aggregation.",
      ],
    },
    factory: "The weekend report needs the output of shift 1, shift 2 and shift 3 by production line in a wide format to read. Further analysis needs the long format to filter by shift.",
    practice: [
      {
        question: "For each order status (status), count the orders on production line 1 (day_1) and line 2 (day_2) using FILTER. Sort by status.",
        hint: "COUNT(*) FILTER (WHERE line_id = 1) AS day_1, and similarly for line_id = 2.",
      },
      {
        question: "UNPIVOT: for each production line (line_code), total the good_qty of shifts 1, 2 and 3, then turn them into rows with a shift column (ten_ca) and san_luong. Sort by line_code, ten_ca.",
        hint: "Calculate the three columns in a subquery, then CROSS JOIN LATERAL (VALUES ('Ca 1', ca_1), ('Ca 2', ca_2), ('Ca 3', ca_3)) AS v(ten_ca, san_luong).",
      },
    ],
    mistakes: [
      "Looking for a standard PIVOT keyword in PostgreSQL. Use conditional aggregation or FILTER instead.",
      "Forgetting ORDER BY when turning columns into rows, so the row order is unstable.",
      "Using UNPIVOT when the report only needs the wide shape, which makes the query more complicated than needed.",
    ],
    summary: [
      "PIVOT turns values into columns using conditional aggregation or FILTER.",
      "UNPIVOT turns columns into rows using VALUES and LATERAL.",
      "Use the wide shape for reports and the long shape for analysis.",
    ],
  },
  "31": {
    title: "Data validation and data reconciliation: checking data integrity",
    objectives: [
      "Write queries that check for invalid data against business rules.",
      "Reconcile data between two sources or two processing steps.",
      "Record check results to track data quality over time.",
    ],
    prerequisites: "GROUP BY, HAVING, JOIN and CASE WHEN.",
    explanation: [
      "Data validation checks whether the data follows the rules, for example total_qty must equal good_qty + ng_qty. A validation query should return the number of violating rows, and the expected result is 0.",
      "Data reconciliation compares two sources, for example output by record must match the summary report. A difference shows that data has been lost, duplicated or is wrong.",
      "Split the checks into clearly named queries and run them regularly. When a violation appears, find the cause before correcting the data.",
    ],
    example: {
      explain: [
        "The condition finds the rows that break the rule total_qty = good_qty + ng_qty.",
        "A result of 0 means the data passes this check.",
      ],
    },
    factory: "Before the output report is sent to the director, the MES data is checked and reconciled against the production orders to make sure the figures match.",
    practice: [
      {
        question: "Count the records in production_records that break the rule total_qty = good_qty + ng_qty. Use the alias so_dong_loi.",
        hint: "WHERE total_qty <> good_qty + ng_qty.",
      },
      {
        question: "Reconcile: count the production orders whose total good_qty of records exceeds planned_qty. Use the alias so_lenh_vuot. Use a subquery with GROUP BY and HAVING.",
        hint: "Group production_records by order_id, HAVING SUM(good_qty) > planned_qty, then COUNT over that result.",
      },
    ],
    mistakes: [
      "Checking once and trusting the result forever, without rerunning when new data is loaded.",
      "Reconciling totals without using the same time period or the same level of detail.",
      "Correcting data as soon as an error is seen, before finding the cause, which loses the trail.",
    ],
    summary: [
      "Validation checks rules, expecting 0 violations.",
      "Reconciliation compares two sources to find differences.",
      "Find the cause before correcting the data.",
    ],
  },
};
