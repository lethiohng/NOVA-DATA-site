import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Module 08 (English): Subqueries. Keys match lesson ids in module08.ts. */
export const module08En: Record<string, SqlLessonEn> = {
  "7": {
    title: "What Is a Subquery? Scalar and Multi-Row",
    objectives: [
      "Understand that a subquery is a SELECT inside parentheses, used as a value for the outer query.",
      "Distinguish a subquery that returns one value (scalar) from one that returns many rows.",
      "Write a scalar subquery in WHERE.",
    ],
    prerequisites: "JOIN and aggregate functions (module 07 and the SQL Basic course).",
    explanation: [
      "A subquery is a SELECT statement placed in parentheses inside another statement. SQL runs the subquery first and then uses its result in the outer query.",
      "A scalar subquery returns exactly one value, for example AVG(...). You can use it like an ordinary number, for example to compare with planned_qty.",
      "A multi-row subquery returns many rows and is usually used with IN or EXISTS (see the following lessons).",
    ],
    example: {
      explain: [
        "The subquery (SELECT AVG(planned_qty) ...) calculates one number: the average planned quantity.",
        "The outer query returns the orders whose planned quantity is greater than that number.",
      ],
    },
    factory: "Planning wants to find orders with a planned quantity above the average so that they can be prioritised.",
    practice: [
      {
        question: "Get product_code and standard_cycle_sec for the products whose standard cycle is greater than the average.",
        hint: "Use WHERE standard_cycle_sec > (SELECT AVG(standard_cycle_sec) FROM products).",
      },
      {
        question: "Get the full_name of employees hired after the earliest hire_date in the employees table.",
        hint: "Use WHERE hire_date > (SELECT MIN(hire_date) FROM employees).",
      },
    ],
    mistakes: [
      "A scalar subquery that returns several rows causes an error; when you need several values, use IN.",
      "Forgetting the parentheses around the subquery.",
    ],
    summary: [
      "A subquery is a SELECT inside parentheses.",
      "A scalar subquery returns one value.",
      "Use it in a comparison as you would an ordinary number.",
    ],
    next: "Lesson 8 uses a subquery in WHERE with IN and NOT IN.",
  },
  "8": {
    title: "Subqueries in WHERE with IN and NOT IN",
    objectives: [
      "Use IN with a subquery to filter by a set of values.",
      "Use NOT IN to exclude a set of values.",
      "Understand the common mistake of NULL values in a NOT IN subquery.",
    ],
    prerequisites: "Scalar subqueries (lesson 7) and IN (SQL Basic course).",
    explanation: [
      "When a subquery returns many rows, use IN to check whether a value is in that list.",
      "NOT IN excludes rows whose value appears in the list. Be careful: if the subquery returns NULL, NOT IN may return no rows at all. Remove NULLs with WHERE column IS NOT NULL inside the subquery.",
      "IN with a subquery is often easier to read than a JOIN when you only need to check whether a value exists.",
    ],
    example: {
      explain: [
        "The subquery returns the line_id values of the two production lines LINE-A and LINE-B.",
        "The outer query returns the machines that belong to the lines in that list.",
      ],
    },
    factory: "A shift supervisor is responsible for only some production lines and needs the list of machines on those lines.",
    practice: [
      {
        question: "Get order_code for the orders whose product_id belongs to products with product_family 'Motor Bracket'.",
        hint: "WHERE product_id IN (SELECT product_id FROM products WHERE product_family = 'Motor Bracket').",
      },
      {
        question: "Get the full_name of employees who do not work in any shift from the list of shifts whose shift_name is 'Night'.",
        hint: "WHERE shift_id NOT IN (SELECT shift_id FROM shifts WHERE shift_name = 'Night').",
      },
    ],
    mistakes: [
      "NOT IN with a subquery that contains NULL returns an empty result; add IS NOT NULL to the subquery.",
      "The subquery returns several columns, but IN only compares one column.",
    ],
    summary: [
      "IN with a subquery checks membership in a list.",
      "Be careful with NULL when using NOT IN.",
    ],
    next: "Lesson 9 uses a subquery in FROM, called a derived table.",
  },
  "9": {
    title: "Subqueries in FROM: Derived Tables",
    objectives: [
      "Write a subquery in FROM and give it an alias.",
      "Use a derived table to aggregate in two steps.",
      "Understand why a derived table needs an alias.",
    ],
    prerequisites: "GROUP BY and subqueries (SQL Basic module 06, lessons 7 and 8).",
    explanation: [
      "A subquery placed in FROM is called a derived table: a named temporary table (with an alias) that exists only for that statement.",
      "Use a derived table when you need to aggregate first and then filter or join the result. For example: calculate total output per machine, then list the machines above the target.",
      "A derived table must have an alias after the closing parenthesis.",
    ],
    example: {
      explain: [
        "Inside: calculates the total good products for each machine.",
        "Outside: filters the machines whose total is above 10000. The alias t is required.",
      ],
    },
    factory: "The report needs the total output of each machine first, and then should show only the machines that exceed the target.",
    practice: [
      {
        question: "Sum good_qty by order_id in production_records, then keep only the orders with a total above 5000 (use a derived table named t).",
        hint: "Write SELECT order_id, SUM(good_qty) ... GROUP BY order_id in parentheses, alias it t, then WHERE t.tong > 5000.",
      },
      {
        question: "Count the machines whose total ng_qty is greater than 0 (use a derived table aggregated by machine_id).",
        hint: "Inside, compute SUM(ng_qty) by machine_id; outside, COUNT(*) with a WHERE.",
      },
    ],
    mistakes: [
      "Forgetting the alias for a derived table, which causes an error.",
      "Referring to the derived table's columns from outside without the alias, which causes ambiguity.",
    ],
    summary: [
      "A derived table is a subquery in FROM.",
      "Use it to aggregate in two steps.",
      "Always give it an alias.",
    ],
    next: "Lesson 10 covers correlated subqueries: subqueries that refer to the row of the outer query.",
  },
  "10": {
    title: "Correlated Subqueries: Referring to the Outer Row",
    objectives: [
      "Understand that a correlated subquery is re-run for each row of the outer query.",
      "Write a subquery that compares with the value of the current row.",
      "Know when a JOIN or a window function is a better alternative.",
    ],
    prerequisites: "Subqueries in WHERE and FROM (lessons 8 and 9).",
    explanation: [
      "A correlated subquery is a subquery that refers to a column of the outer query. For each outer row, the subquery is calculated again using the values of that row.",
      "Example: for each machine, get the production record with the highest good_qty for that same machine.",
      "This is easy to understand but can be slow on large tables. In that case, consider a window function (module 11).",
    ],
    example: {
      explain: [
        "The subquery in parentheses uses r.machine_id from the outer row.",
        "Result: the record with the highest good_qty for each machine.",
      ],
    },
    factory: "For each machine, the manager wants to see the recording with the highest good output to compare.",
    practice: [
      {
        question: "Get employee_id and full_name of the employees with the earliest hire_date within their own role.",
        hint: "WHERE hire_date = (SELECT MIN(e2.hire_date) FROM employees e2 WHERE e2.role = employees.role).",
      },
      {
        question: "Get machine_id and cycle_time_sec for the machine_cycles records with the largest cycle_time_sec within the same machine (table machine_cycles).",
        hint: "Use a subquery with MAX(cycle_time_sec) and the condition machine_id equal to the machine of the outer row.",
      },
    ],
    mistakes: [
      "Forgetting the reference condition, so the subquery is no longer correlated and the result is wrong.",
      "Using a correlated subquery on a large table without checking its speed.",
    ],
    summary: [
      "A correlated subquery refers to the outer row.",
      "It is recalculated for each row.",
      "Check its speed on large tables.",
    ],
    next: "Lesson 11 uses EXISTS and NOT EXISTS to check whether rows exist.",
  },
  "11": {
    title: "EXISTS and NOT EXISTS: Checking Existence",
    objectives: [
      "Use EXISTS to check whether a matching row exists.",
      "Use NOT EXISTS to find rows with no partner.",
      "Understand that EXISTS only needs to know whether a row exists, not its values.",
    ],
    prerequisites: "Correlated subqueries (lesson 10).",
    explanation: [
      "EXISTS is true if the subquery returns at least one row. It does not care about the values returned, so people usually write SELECT 1 inside.",
      "NOT EXISTS is the negation: it finds the rows for which the subquery returns no matching row. It is an easy way to express the question 'has not happened yet'.",
      "EXISTS is usually fast and handles NULL more safely than NOT IN.",
    ],
    example: {
      explain: [
        "For each production line, checks whether any production order exists.",
        "NOT EXISTS keeps the production lines that have no orders.",
      ],
    },
    factory: "Planning wants to know which production lines have not been assigned any production order at the moment.",
    practice: [
      {
        question: "Get machine_code for the machines that have at least one record in production_records (use EXISTS).",
        hint: "WHERE EXISTS (SELECT 1 FROM production_records r WHERE r.machine_id = machines.machine_id).",
      },
      {
        question: "Get the full_name of employees who are not Operators and have no shift (shift_id IS NULL), using NOT EXISTS to check production_records by operator_id.",
        hint: "WHERE role <> 'Operator' and NOT EXISTS (SELECT 1 FROM production_records r WHERE r.operator_id = e.employee_id).",
      },
    ],
    mistakes: [
      "Forgetting the reference condition in the subquery, in which case EXISTS is always true.",
      "Confusing EXISTS with IN when the check needs to match on a pair of keys.",
    ],
    summary: [
      "EXISTS checks whether a matching row exists.",
      "NOT EXISTS finds rows with no partner.",
      "Usually safer than NOT IN with NULL.",
    ],
    next: "Lesson 12 combines results with UNION and UNION ALL.",
  },
  "12": {
    title: "UNION and UNION ALL: Combining Results",
    objectives: [
      "Combine the results of two SELECT statements with UNION and UNION ALL.",
      "Understand that UNION removes duplicate rows, while UNION ALL keeps every row.",
      "Make sure the number of columns and their data types match.",
    ],
    prerequisites: "SELECT and WHERE (SQL Basic course).",
    explanation: [
      "UNION combines the results of two SELECT statements into one table and removes rows that are completely duplicated.",
      "UNION ALL combines the results and keeps every row, including duplicates. It is faster than UNION because it does not need to check for duplicates.",
      "Both SELECT statements must have the same number of columns, and the matching columns must have compatible types.",
    ],
    example: {
      explain: [
        "Combines the production line codes and the machine codes into one column named ma.",
        "UNION ALL keeps all rows and does not remove duplicates.",
      ],
    },
    factory: "The report needs one list of codes that includes both production lines and machines, to match against another system.",
    practice: [
      {
        question: "Combine product_code and machine_code into one column named ma (use UNION; duplicates do not need to be kept).",
        hint: "SELECT product_code AS ma FROM products UNION SELECT machine_code AS ma FROM machines.",
      },
      {
        question: "Combine the full_name of Operators and Inspectors with UNION ALL, with the column named ten.",
        hint: "Two SELECT statements with different WHERE role conditions, joined with UNION ALL.",
      },
    ],
    mistakes: [
      "The two SELECT statements have a different number of columns, which causes an error.",
      "Using UNION when you want to keep duplicate rows, which loses data.",
    ],
    summary: [
      "UNION combines and removes duplicates; UNION ALL combines and keeps duplicates.",
      "The number of columns must match.",
    ],
    next: "Lesson 13 covers INTERSECT and EXCEPT to find common and different rows.",
  },
  "13": {
    title: "INTERSECT and EXCEPT: Common and Different Rows",
    objectives: [
      "Use INTERSECT to get the rows that two results have in common.",
      "Use EXCEPT to get the rows that appear in the first result but not in the second.",
      "Understand that these operations also remove duplicate rows.",
    ],
    prerequisites: "UNION (lesson 12).",
    explanation: [
      "INTERSECT returns the rows that appear in both results. EXCEPT returns the rows in the first result that are not in the second.",
      "Like UNION, these operations remove duplicates. You can add ALL (INTERSECT ALL, EXCEPT ALL) to keep the number of occurrences.",
      "These operations are equivalent to EXISTS or NOT EXISTS, but they are shorter when you compare whole columns.",
    ],
    example: {
      explain: [
        "Gets the machine types that exist both among all machines and among machines on production line 1.",
        "The result is the machine types that appear on production line 1.",
      ],
    },
    factory: "Engineering wants to know which machine types exist on line A but not on line B.",
    practice: [
      {
        question: "Get the roles that appear in employees but not in the employees assigned to shift Day (shift_id = 1), using EXCEPT.",
        hint: "SELECT role FROM employees EXCEPT SELECT role FROM employees WHERE shift_id = 1.",
      },
      {
        question: "Get the product_family values that appear in products and also in the products of production orders (use INTERSECT).",
        hint: "SELECT product_family FROM products INTERSECT SELECT p.product_family FROM products p JOIN production_orders o ON o.product_id = p.product_id.",
      },
    ],
    mistakes: [
      "Forgetting that these operations also remove duplicates, so the row count is smaller than expected.",
      "Swapping the order of EXCEPT changes the result: EXCEPT is not symmetric.",
    ],
    summary: [
      "INTERSECT gets the common rows.",
      "EXCEPT gets the rows that exist only in the first result.",
      "EXCEPT is not symmetric.",
    ],
    next: "Module 09 covers CTEs: naming the steps of a query.",
  },
};
