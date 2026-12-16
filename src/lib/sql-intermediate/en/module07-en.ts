import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 07 (English): Joins. Keys match lesson ids in module07.ts. */
export const module07En: Record<string, SqlLessonEn> = {
  "1": {
    title: "Understanding Relationships Between Tables",
    objectives: [
      "Identify primary keys (PK) and foreign keys (FK) in the factory dataset.",
      "Distinguish one-to-one, one-to-many and many-to-many relationships.",
      "Understand why JOIN is needed to combine data from several tables.",
    ],
    prerequisites: "SELECT, WHERE and aggregate functions (SQL Basic course).",
    explanation: [
      "Factory data is split across several tables to avoid repetition. For example, production_lines stores production line information, while machines stores machines and has a line_id column pointing to its production line.",
      "A column that points to the primary key of another table is called a foreign key. For example, machines.line_id is a foreign key referencing production_lines.line_id.",
      "One-to-many: one production line has many machines. Many-to-many (for example, employees and production lines) needs a bridge table. JOIN combines these tables when you query them.",
    ],
    factory: "The shift supervisor wants to know which production line each machine belongs to, but this information sits in two different tables.",
    example: {
      explain: [
        "FROM machines m: gives the machines table the alias m.",
        "JOIN production_lines l ON m.line_id = l.line_id: matches each machine with the production line that has the same line_id.",
        "The result shows the machine code together with the line name, even though the two pieces of information live in two tables.",
      ],
    },
    practice: [
      {
        question: "Get machine_code and line_name for the machines, joined with production_lines through line_id.",
        hint: "Use JOIN production_lines ON machines.line_id = production_lines.line_id.",
      },
      {
        question: "Get product_name and order_code for the production orders, joined through product_id.",
        hint: "The production_orders table has a product_id column that points to products.",
      },
    ],
    mistakes: [
      "Forgetting the ON condition, so every row is matched with every row (a Cartesian product) and the row count explodes.",
      "Joining on columns that have no real relationship, which gives meaningless results.",
    ],
    summary: [
      "A primary key identifies a row; a foreign key points to a primary key.",
      "JOIN combines tables using the ON condition.",
      "Always check the ON condition before running the query.",
    ],
    next: "Lesson 2 covers INNER JOIN, the most common type of join.",
  },
  "2": {
    title: "INNER JOIN: Keep Only Matching Rows",
    objectives: [
      "Write an INNER JOIN with an ON condition.",
      "Understand that INNER JOIN keeps only rows that match in both tables.",
      "Filter the result of a JOIN with WHERE.",
    ],
    prerequisites: "Basic JOIN (lesson 1).",
    explanation: [
      "INNER JOIN returns pairs of rows that match on the ON condition. Any row without a partner in the other table is dropped.",
      "The word INNER is optional: a plain JOIN is also an INNER JOIN.",
      "You can add WHERE after the JOIN to filter the result, for example to show only one production line or one order status.",
    ],
    example: {
      explain: [
        "Matches each production order with its product through product_id.",
        "WHERE keeps only the orders that are completed.",
      ],
    },
    factory: "The manager wants to see completed orders together with product names to check the plan.",
    practice: [
      {
        question: "Get machine_code, machine_name and line_name for the machines on production line LINE-A.",
        hint: "JOIN machines with production_lines, then WHERE line_code = 'LINE-A'.",
      },
      {
        question: "Get order_code and product_name for the orders whose status is 'Running'.",
        hint: "JOIN production_orders with products, then filter on status.",
      },
    ],
    mistakes: [
      "Putting a filter in ON instead of WHERE. With INNER JOIN the results are often the same, but this causes confusion when you switch to LEFT JOIN.",
      "Forgetting table aliases, so column names become ambiguous when both tables have a column with the same name.",
    ],
    summary: [
      "INNER JOIN keeps the rows that match on both sides.",
      "Use table aliases to keep queries short and clear.",
      "Filter the result with WHERE after the JOIN.",
    ],
    next: "Lesson 3 covers LEFT JOIN, which keeps rows that have no partner.",
  },
  "3": {
    title: "LEFT JOIN: Keep Left Rows Even Without a Match",
    objectives: [
      "Write a LEFT JOIN and understand how the left table is kept.",
      "Find left-table rows that have no partner using IS NULL.",
      "Know why you must be careful when filtering the right-hand table.",
    ],
    prerequisites: "INNER JOIN (lesson 2) and NULL (SQL Basic course).",
    explanation: [
      "LEFT JOIN keeps all rows of the left table. If the right table has no matching row, the right-hand columns show NULL.",
      "A common pattern: find rows without a partner by using LEFT JOIN and then filtering IS NULL on the right table's key column.",
      "If you put a condition on the right-hand table in WHERE, the NULL rows are removed and the LEFT JOIN behaves like an INNER JOIN. Put that condition in ON when you need to keep the left rows.",
    ],
    example: {
      explain: [
        "Keeps every production line, even lines with no orders yet.",
        "COUNT(o.order_id) counts matching orders; a line with no orders gets 0.",
      ],
    },
    factory: "Planning wants to know which production lines have not been assigned any production orders.",
    practice: [
      {
        question: "List all production lines and the number of machines on each line (lines with no machines still appear, with 0).",
        hint: "LEFT JOIN production_lines with machines, then GROUP BY the line; count machines with COUNT(machine_id).",
      },
      {
        question: "List the production lines that have at least one production order (use LEFT JOIN, then filter o.order_id IS NOT NULL, without duplicates).",
        hint: "LEFT JOIN production_orders, WHERE o.order_id IS NOT NULL, and use DISTINCT to avoid repeated codes.",
      },
    ],
    mistakes: [
      "Filtering the right-hand table in WHERE removes the NULL rows and turns the LEFT JOIN into an INNER JOIN.",
      "Using COUNT(*) instead of COUNT(column), so rows without a match are still counted as 1.",
    ],
    summary: [
      "LEFT JOIN keeps the whole left table.",
      "Find unmatched rows with IS NULL.",
      "Put conditions on the right-hand table in ON when you need to keep the rows.",
    ],
    next: "Lesson 4 covers RIGHT JOIN and FULL OUTER JOIN.",
  },
  "4": {
    title: "RIGHT JOIN and FULL OUTER JOIN",
    objectives: [
      "Understand that RIGHT JOIN keeps the right-hand table.",
      "Understand that FULL OUTER JOIN keeps rows from both tables.",
      "Choose the right type of join for the question.",
    ],
    prerequisites: "LEFT JOIN (lesson 3).",
    explanation: [
      "RIGHT JOIN works like LEFT JOIN but keeps the right-hand table. In practice, people often swap the table order and use LEFT JOIN, which is easier to read.",
      "FULL OUTER JOIN keeps rows from both tables: any row without a match on one side shows NULL on that side. Use it when you need to compare two lists.",
      "Rule of thumb: to keep a table, make it the left table of a LEFT JOIN, or use FULL OUTER JOIN when you need to see both sides.",
    ],
    example: {
      explain: [
        "Keeps orders with no valid production line (line_code NULL) and production lines with no orders (order_code NULL).",
        "This is a way to compare two lists and find the unmatched rows on both sides.",
      ],
    },
    factory: "Data check: find production orders linked to a production line that does not exist, and production lines that have no orders.",
    practice: [
      {
        question: "Use RIGHT JOIN to list all production lines (line_code) and their production orders, including lines with no orders.",
        hint: "Write production_orders RIGHT JOIN production_lines ON ... then select line_code and order_code.",
      },
      {
        question: "Use FULL OUTER JOIN to count the rows when production_lines and production_orders are joined on line_id (alias it so_dong).",
        hint: "Use COUNT(*) on the result of the FULL OUTER JOIN.",
      },
    ],
    mistakes: [
      "Mixing up RIGHT and LEFT, which keeps the wrong table.",
      "Using FULL OUTER JOIN when only one side is needed, which adds extra NULL rows.",
    ],
    summary: [
      "RIGHT JOIN keeps the right-hand table.",
      "FULL OUTER JOIN keeps unmatched rows from both tables.",
      "Choose the join type based on which table you need to keep.",
    ],
    next: "Lesson 5 combines several tables in one query.",
  },
  "5": {
    title: "Combining Several Tables in One Query",
    objectives: [
      "Write JOINs for three or more tables in the correct order.",
      "Use aliases to keep the query short.",
      "Avoid row multiplication when combining several tables.",
    ],
    prerequisites: "INNER JOIN and LEFT JOIN (lessons 2 and 3).",
    explanation: [
      "You can join several tables with a chain of JOINs. Each JOIN adds one more table to the result so far.",
      "Give each table a short alias (for example o, m, l) and always qualify column names when the same name appears in several tables.",
      "When you join a one-to-many relationship, the number of rows can grow. For example, one order can have many production records. Check the grain (what one row represents) before you aggregate.",
    ],
    example: {
      explain: [
        "Starting from a production record, go through the machine to get the production line.",
        "Go through the production order to get the product.",
        "Each result row is still one production record, so rows are not multiplied.",
      ],
    },
    factory: "The production dashboard needs one table with the date, production line, product and good quantity for each recorded event.",
    practice: [
      {
        question: "Get record_time, machine_name and line_name for the first 10 production_records (ordered by record_id).",
        hint: "JOIN production_records with machines, then with production_lines; ORDER BY record_id LIMIT 10.",
      },
      {
        question: "Get order_code, product_name and planned_qty for the orders whose product has product_family 'Motor Bracket'.",
        hint: "JOIN production_orders with products, then WHERE product_family = 'Motor Bracket'.",
      },
    ],
    mistakes: [
      "Joining a one-to-many relationship and then taking SUM without understanding the grain, so totals are multiplied.",
      "Column names that appear in several tables without an alias, which causes an 'ambiguous column' error.",
    ],
    summary: [
      "Combine several tables with a chain of JOINs.",
      "Use aliases and name the table when column names clash.",
      "Check the grain when joining one-to-many tables.",
    ],
    next: "Lesson 6 covers self JOIN: joining a table to itself.",
  },
  "6": {
    title: "Self JOIN: Joining a Table to Itself",
    objectives: [
      "Understand that a self JOIN joins a table to itself using two aliases.",
      "Avoid matching a row with itself using a condition.",
      "Use a self JOIN to compare rows within the same table.",
    ],
    prerequisites: "Joining several tables (lesson 5).",
    explanation: [
      "A self JOIN is used to compare rows within one table. You give the same table two different aliases.",
      "To avoid duplicate pairs (A with B and B with A) or a row matched with itself, add an ID comparison, for example e1.employee_id < e2.employee_id.",
      "Real example: find pairs of employees in the same department.",
    ],
    example: {
      explain: [
        "Joins the employees table to itself using the aliases e1 and e2.",
        "The condition e1.employee_id < e2.employee_id makes sure each pair appears only once.",
      ],
    },
    factory: "The manager wants to find employees in the same department so that they can rotate shifts.",
    practice: [
      {
        question: "Find pairs of employees working the same shift (same shift_id), one row per pair, showing both full_name values.",
        hint: "Self JOIN employees on shift_id, and add the condition employee_id < employee_id.",
      },
      {
        question: "Find pairs of different machines that belong to the same production line, one row per pair (show the machine_code of both machines).",
        hint: "Self JOIN machines on line_id, with the condition machine_id < machine_id.",
      },
    ],
    mistakes: [
      "Forgetting the ID comparison, so each row matches itself and pairs are repeated.",
      "Using the same alias for both sides of the self JOIN, which causes an error.",
    ],
    summary: [
      "A self JOIN joins a table to itself using two aliases.",
      "Use an ID condition that differs to avoid duplicate pairs.",
    ],
    next: "Module 08 covers subqueries: a query nested inside another query.",
  },
};
