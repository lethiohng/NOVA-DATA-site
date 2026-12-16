import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 09 (English): CTE. Keys match lesson ids in module09.ts. */
export const module09En: Record<string, SqlLessonEn> = {
  "14": {
    title: "Introduction to CTEs: Naming the Steps",
    objectives: [
      "Understand that a CTE is a named temporary table declared with WITH.",
      "Write a single CTE and use it in the main SELECT.",
      "See how a CTE is easier to read than nested subqueries.",
    ],
    prerequisites: "Subqueries and derived tables (module 08).",
    explanation: [
      "A CTE (Common Table Expression) is declared with WITH name AS (SELECT ...). After that you can use the name like a table in the statement.",
      "A CTE splits a complex query into named steps that are easier to read and change than nested subqueries.",
      "A CTE exists only for the statement that declares it.",
    ],
    example: {
      explain: [
        "The CTE san_luong calculates the good products per machine and names that step.",
        "The main query only filters the machines above 10000, which is easier to read than a nested subquery.",
      ],
    },
    factory: "A production dashboard has several calculation steps. Naming each step helps others check the logic.",
    practice: [
      {
        question: "Use a CTE named don_dang_chay to select the orders with status 'Running', then get order_code and planned_qty from that CTE.",
        hint: "WITH don_dang_chay AS (SELECT ... FROM production_orders WHERE status = 'Running') SELECT ... FROM don_dang_chay.",
      },
      {
        question: "Use a CTE named may_ca_nhan to select the machines whose machine_type is 'CNC', then count those machines.",
        hint: "Count with COUNT(*) FROM may_ca_nhan.",
      },
    ],
    mistakes: [
      "Forgetting the comma between several CTEs (covered in lesson 16).",
      "Thinking a CTE stores data for a long time; in fact it exists only within one statement.",
    ],
    summary: [
      "A CTE is a named temporary table declared with WITH.",
      "It splits a complex query into named steps.",
    ],
    next: "Lesson 15 uses a CTE with a JOIN to combine data.",
  },
  "15": {
    title: "Single CTEs and How to Reference Them",
    objectives: [
      "Write a CTE based on one table and filter the result.",
      "Reference a CTE several times in the main query.",
      "Give a CTE an alias when needed.",
    ],
    prerequisites: "Introduction to CTEs (lesson 14).",
    explanation: [
      "A CTE can be referenced several times in the same statement, which avoids repeating the same subquery.",
      "You can alias a CTE in FROM, for example FROM san_luong s, to make the query shorter.",
      "Each CTE can have its own column names if you list them in parentheses after the CTE name.",
    ],
    example: {
      explain: [
        "The CTE tong counts orders per production line.",
        "The main query joins that result with the production line names.",
      ],
    },
    factory: "The report wants to show the line code next to the order count so that the two can be compared easily.",
    practice: [
      {
        question: "Use a CTE to count the production_records rows per machine_id, then get the machine_id values with more than 1000 records.",
        hint: "CTE with GROUP BY machine_id and COUNT(*); the main query uses WHERE so_ban_ghi > 1000.",
      },
      {
        question: "Use a CTE named ds to get product_id and product_name from products, then count the rows of the CTE.",
        hint: "WITH ds AS (SELECT product_id, product_name FROM products) SELECT COUNT(*) FROM ds.",
      },
    ],
    mistakes: [
      "Referencing a CTE before it is declared, which causes an error.",
      "Giving a CTE the same name as a real table, which causes confusion when reading the query.",
    ],
    summary: [
      "A CTE can be referenced several times.",
      "Use an alias to keep the query short.",
    ],
    next: "Lesson 16 declares several CTEs in a row.",
  },
  "16": {
    title: "Several CTEs: A Chain of Dependent Steps",
    objectives: [
      "Declare several CTEs separated by commas.",
      "Understand that a later CTE can use an earlier one.",
      "Split the calculation by data source.",
    ],
    prerequisites: "Single CTEs (lessons 14 and 15).",
    explanation: [
      "You can declare several CTEs after one WITH, separated by commas. Each CTE can use the CTEs declared before it.",
      "This suits reports that combine several sources: split production, quality and downtime into separate steps, then combine them.",
      "Each CTE should do one clear job, so that errors are easy to find.",
    ],
    example: {
      explain: [
        "The CTE san_luong calculates the good products per order.",
        "The CTE don joins that result with the plan; it uses the result of the previous CTE.",
      ],
    },
    factory: "Counting the orders that exceed the plan takes two steps: calculate the actual output, then compare it with the plan.",
    practice: [
      {
        question: "Use two CTEs: tinh_loi calculates SUM(ng_qty) by machine_id, and may_loi selects the machine_id values with a total ng_qty above 0 from tinh_loi; count those machines.",
        hint: "Declare tinh_loi, then may_loi uses tinh_loi, and finally COUNT(*) FROM may_loi.",
      },
      {
        question: "Use two CTEs to sum planned_qty by product_id (CTE 1), then get the product_id values whose total is greater than 10000 (CTE 2).",
        hint: "CTE 1 uses GROUP BY product_id; CTE 2 uses WHERE tong > 10000.",
      },
    ],
    mistakes: [
      "Forgetting the comma between CTEs, which causes a syntax error.",
      "Placing a CTE that refers to a CTE declared later.",
    ],
    summary: [
      "Several CTEs are separated by commas.",
      "A later CTE can use an earlier one.",
    ],
    next: "Lesson 17 combines CTEs with JOIN.",
  },
  "17": {
    title: "CTEs with JOIN",
    objectives: [
      "JOIN a CTE with a real table.",
      "Standardise the data before joining.",
      "Read a query that combines a CTE and a JOIN.",
    ],
    prerequisites: "JOIN (module 07) and CTEs (lessons 14 to 16).",
    explanation: [
      "A CTE can be joined with a real table or another CTE, just like an ordinary table.",
      "This is useful when you need to aggregate first and then add extra information such as the production line name.",
      "It is usually a good idea to put filter conditions inside the CTE to reduce the data before the JOIN.",
    ],
    example: {
      explain: [
        "The CTE counts orders per production line.",
        "The JOIN with production_lines brings in the production line name.",
      ],
    },
    factory: "The report should show the production line name and the order count so that the line leader can compare workloads.",
    practice: [
      {
        question: "Use a CTE to count the machines per line_id, then JOIN with production_lines to get line_name and so_may.",
        hint: "WITH may_theo_line AS (SELECT line_id, COUNT(*) AS so_may FROM machines GROUP BY line_id), then JOIN.",
      },
      {
        question: "Use a CTE that sums ng_qty by order_id, then JOIN with production_orders to get order_code and the total defects.",
        hint: "JOIN the CTE with production_orders ON order_id.",
      },
    ],
    mistakes: [
      "Joining an aggregated CTE with a detail table, which multiplies the number of rows.",
      "Forgetting to alias the CTE, which makes the columns ambiguous.",
    ],
    summary: [
      "A CTE can be joined with a real table.",
      "Filter early inside the CTE.",
    ],
    next: "Lesson 18 uses a CTE with aggregation (GROUP BY).",
  },
  "18": {
    title: "CTEs with Aggregation (GROUP BY)",
    objectives: [
      "Use GROUP BY inside a CTE.",
      "Calculate further metrics from an aggregated result in the main query.",
      "Calculate the NG rate from two totals.",
    ],
    prerequisites: "GROUP BY and aggregate functions (SQL Basic, module 06).",
    explanation: [
      "When you calculate a complex metric such as a rate, you often need to aggregate the parts first (total OK, total NG) in a CTE, and then calculate the rate in the main query.",
      "Separating these steps lets you check each total before calculating the rate.",
      "Remember to handle a zero denominator (covered in module 10).",
    ],
    example: {
      explain: [
        "The CTE calculates the total good products and total products per machine.",
        "The main query divides the two totals to get the achievement rate; multiplying by 1.0 avoids integer division.",
      ],
    },
    factory: "The dashboard needs the achievement rate of each machine to see which machines are underperforming.",
    practice: [
      {
        question: "Use a CTE to calculate SUM(ng_qty) and SUM(total_qty) by machine_id, then get the machine_id and the NG rate = total_loi * 1.0 / total_total.",
        hint: "CTE with GROUP BY machine_id; the main query calculates ROUND(tong_loi * 1.0 / tong_total, 4).",
      },
      {
        question: "Use a CTE to count the orders by status, then calculate the share of 'Completed' orders out of all orders.",
        hint: "CTE with GROUP BY status and COUNT(*); the main query uses SUM(CASE ...) or WHERE to calculate the rate.",
      },
    ],
    mistakes: [
      "Dividing two integers rounds the result down to 0; multiply by 1.0 first.",
      "Forgetting that the denominator can be 0 when the total is 0.",
    ],
    summary: [
      "Aggregate in a CTE and calculate the rate in the main query.",
      "Multiply by 1.0 to divide real numbers.",
    ],
    next: "Lesson 19 compares CTEs with subqueries to choose the right style.",
  },
  "19": {
    title: "CTE or Subquery: Choosing the Maintainable Style",
    objectives: [
      "Compare CTEs and subqueries for readability.",
      "Understand when a CTE can be reused within one statement.",
      "Choose the right style for a dashboard query.",
    ],
    prerequisites: "CTEs (lessons 14 to 18) and subqueries (module 08).",
    explanation: [
      "A subquery and a CTE give the same result in many cases. A CTE is easier to read when there are several steps, and it can be referenced many times.",
      "A subquery is shorter when it is used only once and is simple. Do not overuse CTEs for simple queries.",
      "In PostgreSQL, a CTE is sometimes calculated once and stored temporarily. This is an optimisation detail, so measure with EXPLAIN when performance matters.",
    ],
    example: {
      explain: [
        "Both queries return the same result, written in two ways.",
        "Method 1 uses a subquery in WHERE, which is compact for a simple query.",
        "Method 2 uses a CTE, which clearly separates the step 'lines that have orders' and is easy to extend.",
      ],
    },
    factory: "The analytics team needs readable queries that teammates can check and update when something changes.",
    practice: [
      {
        question: "Rewrite with a CTE: get product_code for the products that have at least one production order (use a CTE co_don with DISTINCT product_id).",
        hint: "WITH co_don AS (SELECT DISTINCT product_id FROM production_orders), then JOIN with products.",
      },
      {
        question: "Rewrite with a subquery: get machine_code for the machines that have records in production_records.",
        hint: "WHERE machine_id IN (SELECT machine_id FROM production_records).",
      },
    ],
    mistakes: [
      "Using a CTE for a very simple query, which makes the statement longer than needed.",
      "Assuming a CTE is always faster than a subquery; check with EXPLAIN.",
    ],
    summary: [
      "CTEs are easier to read when there are several steps.",
      "Subqueries are compact for simple queries.",
      "Measure performance when it matters.",
    ],
    next: "Module 10 covers functions for text, dates, numbers and NULL.",
  },
};
