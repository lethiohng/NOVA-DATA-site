import type { LessonText } from "../types";

/* English text for Module 5. Keys are lesson IDs. Answer indexes match module5.ts.
   Measure and column names (Total Production, Fact_Production[Actual Qty], ...) are kept as in the model. */

export const enModule5: Record<string, LessonText> = {
  "5.1": {
    title: "Introduction to DAX",
    objectives: [
      "Read the structure of a DAX formula: name, equals sign, function and arguments.",
      "Distinguish a column reference (Table[Column]) from a value.",
    ],
    concept: [
      "DAX (Data Analysis Expressions) is the formula language of Power BI. A DAX formula has the form: Name = Function(arguments). For example, SUM(Fact_Production[Actual Qty]) adds up the Actual Qty column of the Fact_Production table.",
      "A table name with spaces or hyphens must be placed in single quotes. Column names always go in square brackets: Table[Column].",
      "DAX is a functional language: everything is a function that returns a single value or a table.",
    ],
    example:
      "You want to know the total actual output. The formula: Total Production = SUM(Fact_Production[Actual Qty]). Read it as: 'the sum of the Actual Qty column in the Fact_Production table'.",
    steps: [
      "In Report view, select Fact_Production in the Data pane. On the Table tools or Home tab, choose New measure.",
      "In the formula bar, type: Total Production = SUM(Fact_Production[Actual Qty]). Press Enter.",
      "Place a Card visual and drag Total Production into it. Check the number shown.",
    ],
    practice: [
      {
        question: "Write the formula for Total NG from the NG Qty column.",
        hint: "Use SUM and the reference Fact_Production[NG Qty].",
        solution: "Total NG = SUM(Fact_Production[NG Qty])",
      },
    ],
    quiz: [
      {
        question: "In the formula SUM(Fact_Production[Actual Qty]), what is Fact_Production[Actual Qty]?",
        options: ["A function", "A column of the Fact_Production table", "A chart", "A date"],
        answer: 1,
        explanation: "Table[Column] refers to a specific column.",
      },
      {
        question: "Why must a table called 'Fact Production' (with a space) be placed in single quotes?",
        options: ["To look nicer", "Because its name contains a space or special characters", "Because it is required for every table", "It is not needed"],
        answer: 1,
        explanation: "Names with spaces or special characters need single quotes.",
      },
      {
        question: "What is DAX most similar to?",
        options: ["A functional language where everything is a function", "A visual language", "An audio language", "An HTML tag language"],
        answer: 0,
        explanation: "DAX is a functional language: everything returns a value or a table.",
      },
      {
        question: "Which formula adds up the Actual Qty column?",
        options: ["COUNT(Fact_Production[Actual Qty])", "SUM(Fact_Production[Actual Qty])", "AVERAGE(Fact_Production[Date])", "TODAY()"],
        answer: 1,
        explanation: "SUM adds up the values in a column.",
      },
    ],
    summary: [
      "DAX formula: Name = Function(arguments).",
      "Column reference: Table[Column]; names with spaces go in single quotes.",
    ],
  },
  "5.2": {
    title: "Calculated columns and measures",
    objectives: [
      "Distinguish a calculated column (calculated row by row) from a measure (calculated in filter context).",
      "Choose the right type when building KPIs.",
    ],
    concept: [
      "A calculated column is a new column calculated for each row and stored in the table. It uses memory and does not change when you filter the report.",
      "A measure is recalculated whenever a chart changes, based on the current filters. A measure is not stored in the table and uses less memory.",
      "Practical rule: build KPIs with measures. Use a calculated column only when you need to classify each row by a value, for example labelling output as high or low NG.",
    ],
    example:
      "You want to classify each production row as 'Pass' if NG Qty is less than 5% of output. This is a calculated column, because the result belongs to each row. But the overall NG rate is a measure, because it must change with the filters.",
    steps: [
      "Select Fact_Production, then choose New column. Type: NG Flag = IF(Fact_Production[NG Qty] > 0.05 * Fact_Production[Actual Qty], \"High\", \"Low\").",
      "Choose New measure and type: NG Rate Test = DIVIDE(SUM(Fact_Production[NG Qty]), SUM(Fact_Production[Actual Qty])).",
      "Place a Card with NG Rate Test. Change the date filter and watch the value change.",
    ],
    practice: [
      {
        question: "Should Achievement % be a calculated column or a measure? Why?",
        hint: "Achievement depends on the filters currently selected.",
        solution: "A measure, because it must be recalculated for the date, line and product being filtered.",
      },
    ],
    quiz: [
      {
        question: "Where is a calculated column calculated?",
        options: ["For each row, and stored in the table", "Only when exporting to PDF", "In Excel", "It is not calculated"],
        answer: 0,
        explanation: "A calculated column is calculated for each row and stored in the table.",
      },
      {
        question: "How does a measure differ from a calculated column?",
        options: ["A measure is calculated in the current filter context", "A measure is always stored in the table", "There is no difference", "A measure only works with text"],
        answer: 0,
        explanation: "A measure is recalculated based on the filters applied.",
      },
      {
        question: "Which should you use for a total KPI such as an NG rate?",
        options: ["Calculated column", "Measure", "Text box", "Slicer"],
        answer: 1,
        explanation: "A total KPI must change with the filters, so use a measure.",
      },
      {
        question: "Why does a measure use less memory?",
        options: ["Because it does not store a result for each row", "Because it compresses the file", "Because it does not use data", "Because it runs outside Power BI"],
        answer: 0,
        explanation: "A measure does not store a value for each row the way a calculated column does.",
      },
    ],
    summary: [
      "Calculated column: calculated row by row, stored in the table.",
      "Measure: calculated with the current filters; used for most KPIs.",
    ],
  },
  "5.3": {
    title: "Basic aggregation functions",
    objectives: [
      "Use SUM, AVERAGE, COUNTROWS and DIVIDE to build KPIs.",
      "Avoid divide-by-zero errors with DIVIDE.",
    ],
    concept: [
      "SUM adds up the values of a column. AVERAGE calculates the mean. COUNTROWS counts the rows of a table, for example the number of production records.",
      "For ratios, always use DIVIDE instead of the / operator. DIVIDE returns BLANK when the denominator is 0 (or an alternative value you choose), so the chart does not show an error.",
    ],
    example:
      "Achievement % = DIVIDE(Total Production, Total Plan). If a day has no plan, Total Plan is 0 and DIVIDE returns blank instead of a divide-by-zero error.",
    steps: [
      "Create the measure Total Production = SUM(Fact_Production[Actual Qty]).",
      "Create the measure Total Plan = SUM(Fact_Plan[Plan Qty]).",
      "Create the measure Achievement % = DIVIDE([Total Production], [Total Plan]). Set the percentage format (Measure tools → Format).",
      "Create the measure Record Count = COUNTROWS(Fact_Production) and place a Card to see the number of records.",
    ],
    practice: [
      {
        question: "Write the measure Average Qty per Record: the average Actual Qty per production record.",
        hint: "Use AVERAGE on the Actual Qty column.",
        solution: "Average Qty per Record = AVERAGE(Fact_Production[Actual Qty])",
      },
    ],
    quiz: [
      {
        question: "What does COUNTROWS(Fact_Production) return?",
        options: ["The total Actual Qty", "The number of rows in the Fact_Production table", "The number of products", "The number of machines"],
        answer: 1,
        explanation: "COUNTROWS counts the rows of a table.",
      },
      {
        question: "Why should you use DIVIDE instead of the / operator?",
        options: ["DIVIDE is always faster", "DIVIDE avoids divide-by-zero errors", "DIVIDE only works with whole numbers", "There is no difference"],
        answer: 1,
        explanation: "DIVIDE handles a zero denominator, avoiding errors in charts.",
      },
      {
        question: "What does AVERAGE(Fact_Production[Actual Qty]) do?",
        options: ["Adds up the values", "Calculates the mean of the values", "Counts the rows", "Gets the largest value"],
        answer: 1,
        explanation: "AVERAGE calculates the mean of a column.",
      },
      {
        question: "Which way of writing Achievement % is correct?",
        options: [
          "Achievement % = [Total Plan] / [Total Production]",
          "Achievement % = DIVIDE([Total Production], [Total Plan])",
          "Achievement % = SUM([Total Plan])",
          "Achievement % = COUNTROWS([Total Production])",
        ],
        answer: 1,
        explanation: "Achievement is actual output divided by plan, written with DIVIDE.",
      },
    ],
    summary: [
      "SUM, AVERAGE and COUNTROWS are the three core aggregation functions.",
      "Always use DIVIDE for ratios to avoid divide-by-zero errors.",
    ],
  },
  "5.4": {
    title: "Filter functions: CALCULATE and FILTER",
    objectives: [
      "Use CALCULATE to change the filters of a measure.",
      "Use FILTER to select rows by a condition inside a measure.",
    ],
    concept: [
      "CALCULATE evaluates an expression with filters that are changed or added. For example, it can calculate output for one production line only, no matter what the user has selected in a slicer.",
      "FILTER returns a table of the rows that meet a condition. It is often used inside CALCULATE to bring in a more complex condition.",
    ],
    example:
      "The manager wants the output of the Bearing Housing products. Measure: Production Bearing = CALCULATE([Total Production], Dim_Product[Category] = \"Bearing Housing\"). Whatever the user selects, this measure always calculates the Bearing Housing category.",
    steps: [
      "Create the measure Production Bearing = CALCULATE([Total Production], Dim_Product[Category] = \"Bearing Housing\").",
      "Place a Card with Production Bearing and another Card with Total Production to compare.",
      "Create the measure High NG Production = CALCULATE([Total Production], FILTER(Fact_Production, Fact_Production[NG Qty] > 10)). Read the result.",
    ],
    practice: [
      {
        question: "Write the measure Production Shift 1 = output for Shift 1 only, using CALCULATE.",
        hint: "CALCULATE([Total Production], Fact_Production[Shift] = \"Shift 1\").",
        solution: "Production Shift 1 = CALCULATE([Total Production], Fact_Production[Shift] = \"Shift 1\")",
      },
    ],
    quiz: [
      {
        question: "What is CALCULATE used for?",
        options: ["Drawing charts", "Evaluating an expression with changed filters", "Deleting rows", "Changing colours"],
        answer: 1,
        explanation: "CALCULATE changes or adds filters before calculating.",
      },
      {
        question: "What does FILTER return?",
        options: ["A single number", "A table of the rows that meet the condition", "A colour", "A file name"],
        answer: 1,
        explanation: "FILTER returns a table of the rows that meet the condition.",
      },
      {
        question: "Will the measure Production Bearing calculate correctly if the user selects a different line in a slicer?",
        options: ["Never", "Yes, because CALCULATE sets its own filter for the measure", "Only when the slicer is deleted", "Only with CSV"],
        answer: 1,
        explanation: "CALCULATE sets its own condition for the measure, so the result is consistent.",
      },
      {
        question: "Why is FILTER often placed inside CALCULATE?",
        options: ["To make the formula look nicer", "To bring a complex condition into the filter", "To delete a table", "No need"],
        answer: 1,
        explanation: "FILTER allows more complex conditions than a simple filter.",
      },
    ],
    summary: [
      "CALCULATE changes the filters of an expression.",
      "FILTER returns a table of rows by condition, often used inside CALCULATE.",
    ],
  },
  "5.5": {
    title: "Basic time intelligence: TOTALYTD and DATEADD",
    objectives: [
      "Calculate a year-to-date running total with TOTALYTD.",
      "Understand that DATEADD shifts dates, which is the basis for comparing with the previous period.",
    ],
    concept: [
      "TOTALYTD calculates the running total from the start of the year to the selected date. It requires a correctly marked Date table (Module 4).",
      "DATEADD shifts a set of dates by a number of units, for example -1 year. It is the foundation for same-period-last-year comparisons (Module 8).",
    ],
    example:
      "The year-to-date output from 01/01/2026 to 30/09/2026 is YTD Production. NOVA's data only covers July to September, so the YTD value equals the total of July, August and September up to the selected date.",
    steps: [
      "Create the measure YTD Production = TOTALYTD([Total Production], Dim_Date[Date]).",
      "Place a Line chart: the X-axis is Dim_Date[Month], and the values are Total Production and YTD Production.",
      "Watch the YTD line rise through July, August and September.",
    ],
    practice: [
      {
        question: "Why does YTD Production keep rising month by month?",
        hint: "A running total adds up from the start of the period.",
        solution: "Because each month adds its output to the previous total, so the value only rises or stays the same.",
      },
    ],
    quiz: [
      {
        question: "What does TOTALYTD calculate?",
        options: ["The running total from the start of the year to the selected date", "The weekly average", "The number of rows", "The number of errors"],
        answer: 0,
        explanation: "TOTALYTD is a running total from the start of the year.",
      },
      {
        question: "What does TOTALYTD need to work correctly?",
        options: ["A correctly marked Date table", "Capital letters", "Nothing at all", "A CSV file"],
        answer: 0,
        explanation: "It needs a complete Date table marked as a date table.",
      },
      {
        question: "What does DATEADD(Dim_Date[Date], -1, YEAR) do?",
        options: ["Adds one year", "Shifts the dates back by one year", "Deletes one year", "Renames the year"],
        answer: 1,
        explanation: "DATEADD with -1 YEAR shifts the dates back by one year.",
      },
      {
        question: "Why does YTD Production only increase over the months?",
        options: ["Because it is a running total from the start of the period", "Because the data is wrong", "Because the colours changed", "Because there are many files"],
        answer: 0,
        explanation: "A running total accumulates, so it never decreases.",
      },
    ],
    summary: [
      "TOTALYTD: running total from the start of the year; needs a marked Date table.",
      "DATEADD shifts dates and is the basis for comparing with the previous period.",
    ],
  },
};
