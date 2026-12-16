import type { SqlLessonEn } from "@/lib/sql-lesson-en";

/* Group 4 (English): Real-world BI engineering, modules 10 and 11. Keys match lesson ids in group04.ts. */
export const group04En: Record<string, SqlLessonEn> = {
  "19": {
    title: "Plan vs Actual, achievement rate and variance",
    objectives: [
      "Compare actual output with the plan by order and by production line.",
      "Calculate the achievement rate and the variance.",
      "Rank production lines by achievement rate.",
    ],
    prerequisites: "JOIN, GROUP BY and CTE (earlier lessons of this course).",
    explanation: [
      "The plan is in planned_qty of the order; the actual is the total good_qty of the records that belong to that order. Both sources must be aggregated to the same grain (by order) before they are compared.",
      "Achievement rate = actual divided by plan, times 100. Variance = actual minus plan: a negative number is a shortfall, a positive number is over plan.",
      "When aggregating by production line, add up the plan of every order in that line. If you take the plan at order level and join it to production records, the plan is multiplied.",
    ],
    example: {
      explain: [
        "Each order has one row, and the plan is kept as it is because grouping is only by order.",
        "An order with ty_le_dat below 100 has not reached its plan.",
      ],
    },
    factory: "The shift leader needs to know which orders are short of output so the next shift can be adjusted.",
    practice: [
      {
        question: "Plan vs Actual by order (order_code, planned_qty, thuc_te, chenh_lech), only orders that have production records, sorted by order_code.",
        hint: "As in the example, but without the ty_le_dat column and ORDER BY order_code.",
      },
      {
        question: "Rank production lines by achievement rate (line_code, ty_le_dat rounded to 1 decimal), aggregating the plan and the actual on each side in a CTE. Show only the line with the highest achievement rate.",
        hint: "CTE ke_hoach (SUM planned_qty by line_id) and CTE thuc_te (SUM good_qty by line_id), then calculate 100.0 * act / plan, ORDER BY descending, LIMIT 1.",
      },
    ],
    mistakes: [
      "Taking planned_qty after joining with production records, so the plan is counted several times.",
      "Calculating the achievement rate with integers, so it is rounded down to 0 or 1.",
      "Comparing plan and actual when an order has no records, and leaving that order out of the result (use LEFT JOIN if needed).",
    ],
    summary: [
      "Aggregate the plan and the actual to the same grain before comparing.",
      "Achievement rate and variance are the two main Plan vs Actual measures.",
      "Avoid row multiplication when joining the plan to production records.",
    ],
  },
  "20": {
    title: "Downtime analysis and OEE",
    objectives: [
      "Aggregate downtime by category and by reason.",
      "Calculate a percentage of the total using the window SUM() OVER ().",
      "Understand the OEE formula: Availability, Performance and Quality.",
    ],
    prerequisites: "GROUP BY, window functions and JOIN (earlier lessons).",
    explanation: [
      "Downtime is in downtime_events. Each row has a reason in downtime_reasons with a category (Planned, Breakdown, Changeover, Material, Quality, Other).",
      "OEE = Availability x Performance x Quality. Availability is run time divided by planned time. Performance is actual output divided by theoretical output. Quality is good output divided by total output.",
      "To calculate each category's share of the total, use SUM(SUM(column)) OVER (). There are two SUM layers: the inner one aggregates by group, and the outer one totals all the groups.",
    ],
    example: {
      explain: [
        "Each reason has one row, with the number of times and the total minutes.",
        "The top reasons are the biggest sources of lost time, so they should be tackled first.",
      ],
    },
    factory: "Maintenance and production hold a weekly meeting to choose which downtime reasons to address first, based on their share of lost time.",
    practice: [
      {
        question: "Total downtime by category (category, tong_phut rounded to 1 decimal) with ty_le_phan_tram rounded to 1 decimal against all downtime, sorted by tong_phut descending.",
        hint: "ROUND(100.0 * SUM(d.duration_minutes) / SUM(SUM(d.duration_minutes)) OVER (), 1).",
      },
      {
        question: "The downtime reason that appears most often (reason_name, so_lan), one row only.",
        hint: "COUNT(*) by reason_name, ORDER BY so_lan DESC LIMIT 1.",
      },
    ],
    mistakes: [
      "Dividing a SUM by SUM() OVER () at the same aggregation level, which causes a syntax error. Use SUM(SUM(...)) OVER ().",
      "Calculating OEE by adding the three rates instead of multiplying them.",
      "Counting Planned downtime (scheduled stops) as machine loss, which makes Availability look artificially low.",
    ],
    summary: [
      "Aggregate downtime by category and by reason.",
      "A share of the total uses SUM(SUM(...)) OVER ().",
      "OEE = Availability x Performance x Quality.",
    ],
  },
  "21": {
    title: "Capstone: surveying sources and building a KPI dataset by production line",
    objectives: [
      "Survey the data sources: which table holds what, and what the join keys are.",
      "Build a KPI dataset by production line using several clear CTEs.",
      "Check the dataset after building it with reconciliation queries.",
    ],
    prerequisites: "All earlier lessons in groups 1 to 4.",
    explanation: [
      "The first step of the capstone is a survey: list the source tables, the grain of each table and the join keys. For example, production_records joins to production_orders on order_id, and production_orders joins to production_lines on line_id.",
      "The KPI dataset should have a clear grain, here one row per production line. Each measure is its own CTE: output, downtime, number of orders. Finally, join them together.",
      "A line with no downtime must still appear in the dataset. Use LEFT JOIN and COALESCE to set 0 instead of leaving NULL, which would drop the row.",
    ],
    example: {
      explain: [
        "Each measure is calculated in its own CTE, with production line as its grain.",
        "The main query starts from production_lines, so a line with no output still appears.",
      ],
    },
    factory: "The monitoring dashboard needs one table by production line that shows output, NG rate and downtime.",
    practice: [
      {
        question: "KPI dataset by production line with line_code, good (good output), ng_rate (rounded to 2 decimals) and so_don (number of orders). Use a CTE for each measure, sorted by line_code.",
        hint: "CTE san_luong (SUM good, ng and total_qty by line_id) and CTE so_don (COUNT by line_id), then LEFT JOIN from production_lines.",
      },
      {
        question: "Dataset check: count the production lines that have no production order (so_day_chuyen_trong).",
        hint: "LEFT JOIN production_orders and filter order_id IS NULL, then COUNT(*).",
      },
    ],
    mistakes: [
      "Starting from the output table and then LEFT JOIN, so production lines with no output drop out of the dataset.",
      "Putting several measures of different grain in one CTE, which multiplies rows when they are joined.",
      "Leaving NULL in the dataset and summing afterwards, so the result is incomplete without any error.",
    ],
    summary: [
      "Survey the sources first: tables, grain and join keys.",
      "Each measure is a CTE with the same grain, combined at the end.",
      "Use LEFT JOIN and COALESCE so no rows are lost.",
    ],
  },
  "22": {
    title: "Capstone: a dashboard-ready dataset and optimisation",
    objectives: [
      "Build a daily dataset ready for a dashboard, including a 7-day rolling measure.",
      "Use the WINDOW clause to reuse one frame across several functions.",
      "Check the final dataset with row counts and alert conditions.",
    ],
    prerequisites: "Window functions, CTEs, NG rate and the previous capstone lesson.",
    explanation: [
      "A dashboard needs a daily dataset, one row per day, ready to chart without further calculation.",
      "A 7-day rolling NG rate is calculated as total NG over 7 days divided by total sample over 7 days, not as an average of daily rates.",
      "The name WINDOW w AS (...) defines one frame shared by several window functions in the same SELECT, which keeps the statement short and easy to change.",
    ],
    example: {
      explain: [
        "ng_rate is the NG rate of that single day.",
        "ng_rate_7_ngay takes the total NG and the total sample of the last 7 days and divides them, which is the correct way to calculate a rate.",
      ],
    },
    factory: "The quality manager receives an alert when the 7-day NG rate goes above the 2% threshold, so the dataset needs this column ready.",
    practice: [
      {
        question: "Daily dashboard dataset: ngay, good (the day's good output) and ng_rate_7_ngay as in the example, rounded to 2 decimals, for the first 10 days.",
        hint: "Aggregate by day in a CTE, then SUM OVER w with WINDOW w AS (ORDER BY ngay ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).",
      },
      {
        question: "Alert check: count the total number of days (so_ngay) and the number of days whose own NG rate is above 2% (so_ngay_canh_bao).",
        hint: "COUNT(*) and COUNT(*) FILTER (WHERE 100.0 * ng / tong_mau > 2) in the ngay CTE.",
      },
    ],
    mistakes: [
      "Averaging the daily ng_rate instead of dividing total NG by total sample over the period.",
      "Forgetting ORDER BY when using LIMIT, so the set of 10 days is not fixed.",
      "Using the WINDOW clause but declaring it in the wrong place in the statement, which causes an error.",
    ],
    summary: [
      "A dashboard dataset has one row per day, ready to chart.",
      "A rolling rate is calculated from the totals of numerator and denominator over the period.",
      "The WINDOW clause lets you reuse a window frame.",
    ],
  },
};
