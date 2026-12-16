import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Group 1 (English): Advanced query engineering, modules 1 to 3. Keys match lesson ids in group01.ts. */
export const group01En: Record<string, SqlLessonEn> = {
  "1": {
    title: "Joining several tables and avoiding row multiplication",
    objectives: [
      "Join 3 to 4 tables along their foreign key relationships.",
      "Recognise why a one-to-many JOIN multiplies rows when you add values up.",
      "Aggregate the many-side table before joining so the numbers are correct.",
      "Use LEFT JOIN with IS NULL to find rows with missing data.",
    ],
    prerequisites: "JOIN, LEFT JOIN and GROUP BY (Intermediate course, module 1, and the Basic course).",
    explanation: [
      "When you join a one-to-many relationship, each row on the one side meets many rows on the many side. If you add up a column from the one side after the join, its value is counted several times.",
      "Example: one production order (production_orders) has many production records (production_records). Joining the order to the records and then SUM(planned_qty) adds the plan of the order several times.",
      "The fix: aggregate the many-side table first (GROUP BY order_id), then join it to the one-side table. Each order is then a single row before the next join.",
      "LEFT JOIN ... WHERE key_column IS NULL is the anti-join pattern: keep the left rows and filter out those with no match on the right.",
    ],
    example: {
      explain: [
        "Each order is joined to exactly one product and one production line (many-to-one), so no rows are multiplied.",
        "No many-side table is joined in, so planned_qty keeps its original value.",
      ],
    },
    factory: "The manager wants to see each production order of LINE-A with its product code, and no order should appear twice.",
    practice: [
      {
        question: "List the products (product_code) that have no running order (status = 'Running').",
        hint: "LEFT JOIN production_orders and put the condition status = 'Running' in the ON clause, then filter order_id IS NULL.",
      },
      {
        question: "Calculate the total good_qty of each product (product_code, tong_tot) without row multiplication: aggregate the production records by order in a CTE first, then join.",
        hint: "WITH san_luong_don AS (SELECT order_id, SUM(good_qty) ... GROUP BY order_id), then JOIN production_orders and products.",
      },
    ],
    mistakes: [
      "Adding up planned_qty after joining production_records, which multiplies the plan of each order by the number of records.",
      "Using INNER JOIN when you need to find missing rows: the missing rows are dropped, so you cannot see them.",
      "Filtering the right-hand table in WHERE after a LEFT JOIN, which turns the LEFT JOIN into an INNER JOIN without you noticing.",
    ],
    summary: [
      "Join several tables along their foreign key relationships.",
      "Aggregate the many-side table before joining to avoid row multiplication.",
      "LEFT JOIN with IS NULL finds rows with missing data.",
    ],
  },
  "2": {
    title: "Several CTEs and splitting complex queries",
    objectives: [
      "Write several CTEs in one WITH clause, where each CTE is one processing step.",
      "Let a later CTE refer to an earlier CTE.",
      "Split a large problem into steps that are easy to check one by one.",
    ],
    prerequisites: "A single WITH (CTE) and several CTEs (Intermediate course, module 3).",
    explanation: [
      "A large query should be split into steps: step 1 calculates output per production line, step 2 finds the maximum value, step 3 gets the line name.",
      "Each CTE has its own name, so it is easy to read and check. You can test each CTE by replacing the rest of the query with SELECT * FROM cte_name.",
      "A later CTE can use an earlier one. You do not need to write the same subquery several times.",
    ],
    example: {
      explain: [
        "san_luong_line calculates the total good output of each production line.",
        "max_line uses the result of san_luong_line to get the maximum value.",
        "The main query joins the steps together and keeps the line whose value equals the maximum.",
      ],
    },
    factory: "The manager needs to know which production line has the highest good output, so new orders can be allocated to it first.",
    practice: [
      {
        question: "Find the production line with the highest total good_qty: show line_code and tong_tot, one row only.",
        hint: "Use the san_luong_line CTE as in the example, then ORDER BY tong_tot DESC LIMIT 1.",
      },
      {
        question: "Find the orders with an NG rate above 2% (order_code, ty_le_ng rounded to 2 decimals). Calculate NG per order in a CTE, then join with production_orders.",
        hint: "In the CTE: SUM(ng_qty) and SUM(total_qty) by order_id. Rate = 100.0 * ng / tong.",
      },
    ],
    mistakes: [
      "Writing one very long CTE that does many things at once, which makes errors hard to find. Use one CTE per step.",
      "Dividing integers cuts off the decimal part. Multiply by 100.0 before dividing.",
      "Forgetting that a CTE only exists for that one statement, so it cannot be reused in the next statement.",
    ],
    summary: [
      "Each CTE is a named step.",
      "A later CTE can use an earlier CTE in the same WITH clause.",
      "Splitting into steps makes checking and fixing errors easier.",
    ],
  },
  "3": {
    title: "Ranking with ROW_NUMBER, RANK and DENSE_RANK",
    objectives: [
      "Tell ROW_NUMBER, RANK and DENSE_RANK apart when values are tied.",
      "Rank the results of an aggregation.",
      "Get the top row of each group using PARTITION BY.",
    ],
    prerequisites: "Basic window functions: OVER and PARTITION BY (Intermediate course, module 5).",
    explanation: [
      "ROW_NUMBER numbers every row 1, 2, 3, even when two rows have equal values. The order between two equal rows is undefined if ORDER BY is not specific enough.",
      "RANK gives tied rows the same rank, then skips the next number (1, 1, 3). DENSE_RANK gives the same rank but does not skip (1, 1, 2).",
      "You can rank the results of a GROUP BY: put RANK() OVER (ORDER BY SUM(...)) in the same SELECT that has the GROUP BY.",
      "To get the top row of each group, number the rows with ROW_NUMBER() OVER (PARTITION BY group ORDER BY ...) in a CTE, then filter number = 1 in the outer query.",
    ],
    example: {
      explain: [
        "SUM(r.good_qty) is calculated per product, then RANK ranks that aggregated result.",
        "Two products with the same total get the same rank, and the next rank is skipped.",
      ],
    },
    factory: "The manager wants to rank products by good output to choose the main products.",
    practice: [
      {
        question: "Top 5 products by good output: show product_code, tong_tot, hang (use RANK). Filter hang <= 5.",
        hint: "Put the aggregation and RANK in a CTE, then filter hang <= 5 in the outer query, because WHERE cannot read window columns.",
      },
      {
        question: "For each production line, get the order with the largest planned_qty (line_code, order_code, planned_qty), using ROW_NUMBER. If planned quantities tie, take the smaller order_code.",
        hint: "ROW_NUMBER() OVER (PARTITION BY l.line_id ORDER BY o.planned_qty DESC, o.order_code), then filter stt = 1.",
      },
    ],
    mistakes: [
      "Using ROW_NUMBER when you need equal ranks: two tied rows still get different numbers.",
      "Writing WHERE hang <= 5 directly in the query with RANK: WHERE runs before the window, so it fails. Put it in a CTE or subquery.",
      "Not adding a tie-breaking column to the window ORDER BY when values tie, which makes the result change between runs.",
    ],
    summary: [
      "ROW_NUMBER gives unique numbers; RANK and DENSE_RANK give equal ranks to ties.",
      "Filter on window results using a CTE or subquery.",
      "PARTITION BY gets the top row of each group.",
    ],
  },
  "4": {
    title: "LAG, LEAD, window frames and moving averages",
    objectives: [
      "Use LAG and LEAD to compare with the previous and next row.",
      "Understand ROWS BETWEEN to define a window frame.",
      "Calculate a running total and a 7-day moving average.",
    ],
    prerequisites: "Basic window functions and ROWS BETWEEN (Intermediate course, module 5).",
    explanation: [
      "LAG(column, n) gets the value n rows earlier within the same window, while LEAD gets the row after. The first row of the window has a LAG of NULL.",
      "The frame ROWS BETWEEN 6 PRECEDING AND CURRENT ROW takes the 6 rows before and the current row. With daily data, this is a 7-day window if no day is missing.",
      "ROWS counts rows. RANGE counts by value: rows with the same ORDER BY value fall into the same frame. When calculating averages by day, make sure each day has only one row before using ROWS.",
    ],
    example: {
      explain: [
        "The CTE ngay aggregates good output per day, so each day has exactly one row.",
        "AVG ... ROWS BETWEEN 6 PRECEDING averages the current day and the 6 days before it.",
        "For the first 6 days, the frame does not yet have 7 rows, so the average uses only the rows available.",
      ],
    },
    factory: "The manager wants to see the output trend, so a 7-day average is used to smooth daily variation.",
    practice: [
      {
        question: "Daily good output (ngay, tong_tot) with the running total tong_luy_ke by day, sorted by day.",
        hint: "Aggregate by day in a CTE, then SUM(tong_tot) OVER (ORDER BY ngay ROWS UNBOUNDED PRECEDING).",
      },
      {
        question: "The difference in good_qty of each record compared with the previous record of the same machine (record_id, machine_id, chenh_lech), showing only the first 10 rows by record_id.",
        hint: "good_qty - LAG(good_qty) OVER (PARTITION BY machine_id ORDER BY record_time, record_id).",
      },
    ],
    mistakes: [
      "Forgetting PARTITION BY machine, so LAG takes a record from a different machine.",
      "Leaving record_id out of ORDER BY, so the order of records with the same time is not stable.",
      "Calculating a moving average on detail rows that are not grouped by day, so a day with several rows skews the frame.",
    ],
    summary: [
      "LAG and LEAD get the previous and next row within the same group.",
      "ROWS BETWEEN defines the frame used by the window.",
      "Group by day before calculating a moving average.",
    ],
  },
  "5": {
    title: "WITH RECURSIVE: generating sequences and traversing structures",
    objectives: [
      "Understand the structure of a recursive CTE: the anchor part and the recursive part.",
      "Generate a number or date sequence with WITH RECURSIVE.",
      "Know when recursion stops so it does not loop forever.",
    ],
    prerequisites: "CTE and UNION ALL (Intermediate course, modules 2 and 3).",
    explanation: [
      "A recursive CTE has two parts joined by UNION ALL. The anchor part is the starting row. The recursive part refers to the same CTE to produce the next rows.",
      "The query repeats until the recursive part produces no new rows. That is why there is always a stop condition, such as WHERE n < 5.",
      "Recursion is useful for building a data frame: a list of dates to find days with no production, or the 24 hours of a day to attach output per hour.",
    ],
    example: {
      explain: [
        "The anchor gives the row n = 1.",
        "The recursive part takes the current n, adds 1, and only runs while n is less than 5.",
        "The result is 5 rows: 1, 2, 3, 4, 5.",
      ],
    },
    factory: "To calculate output per hour, you need a full 24-hour frame, including the hours with no records.",
    practice: [
      {
        question: "List the dates from the earliest to the latest record in production_records (column ngay), using WITH RECURSIVE.",
        hint: "The anchor is the MIN of the date; the recursive part adds 1 day until the MAX date.",
      },
      {
        question: "Create a 24-hour frame for the day (column gio, from 0 to 23) using WITH RECURSIVE.",
        hint: "The anchor is gio = 0; the recursive part adds 1 while gio < 23.",
      },
    ],
    mistakes: [
      "Forgetting the stop condition in the recursive part, so the query runs forever.",
      "Using UNION instead of UNION ALL in recursion: UNION removes duplicate rows, so it can stop earlier than you expect.",
      "Referring to the recursive CTE more than once, or using aggregate functions in the recursive part; PostgreSQL reports an error.",
    ],
    summary: [
      "A recursive CTE has an anchor part and a recursive part joined by UNION ALL.",
      "Always include a stop condition.",
      "Use it to generate a complete date or hour frame.",
    ],
  },
  "6": {
    title: "Hierarchies: BOM, paths and cycles",
    objectives: [
      "Traverse a multi-level parent-child structure with WITH RECURSIVE.",
      "Calculate the depth and the path from a finished product down to its components.",
      "Detect cycles using a path array.",
    ],
    prerequisites: "WITH RECURSIVE from the previous lesson and basic arrays.",
    explanation: [
      "A BOM (Bill of Materials) is a tree: one finished product contains several sub-assemblies, and each sub-assembly contains several components. The NOVA data set does not have a BOM table yet, so this lesson builds sample data with VALUES.",
      "The anchor part selects the root finished product. The recursive part goes from parent to child, adding the level and appending to the path.",
      "A cycle happens when a component is its own ancestor (A contains B, B contains A). To detect it, store the nodes already visited in an array and only go further when the child is not yet in that array.",
    ],
    example: {
      explain: [
        "The bom table is sample data: each row is a parent-child relationship with a quantity.",
        "cap increases level by level, and duong_di records the full path from the finished product.",
        "With a BOM that has no cycles, the query always ends when it reaches the leaf components.",
      ],
    },
    factory: "Engineers need to know which level a component sits at in the product, and the total quantity needed when stock runs out.",
    practice: [
      {
        question: "Using the same sample BOM as the example, count the components at each level (cap, so_linh_kien), sorted by cap.",
        hint: "Keep the bom and cay CTEs, then GROUP BY cap and COUNT(*).",
      },
      {
        question: "Using the same sample BOM, get the deepest path (duong_di and cap), one row only.",
        hint: "Sort by cap descending, then LIMIT 1.",
      },
    ],
    mistakes: [
      "No stop condition when the data has a cycle (A contains B, B contains A), so the query loops forever.",
      "Forgetting to add the level in the recursive part, so every row has the same cap.",
      "Mixing up parent and child in the JOIN, so the result goes from component up to the finished product.",
    ],
    summary: [
      "A parent-child tree is traversed with WITH RECURSIVE.",
      "Record the level and the path during recursion.",
      "Use a path array to detect cycles.",
    ],
  },
};
