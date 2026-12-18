import type { LessonText } from "../types";

/* English text for Module 4. Keys are lesson IDs. Answer indexes match module4.ts. */

export const enModule4: Record<string, LessonText> = {
  "4.1": {
    title: "What is a data model?",
    objectives: [
      "Distinguish fact tables from dimension tables.",
      "Explain why data is split into separate tables before analysis.",
    ],
    concept: [
      "A data model is the way tables are organised and connected to each other. In Power BI, the model determines whether filtering and calculations are correct.",
      "A fact table holds measurable events, where each row is one event: output, number of defects, minutes of machine stoppage. The numeric columns live here.",
      "A dimension table holds descriptive information about the events: date, product, machine. Each row is a single object, for example one product.",
    ],
    example:
      "In NOVA's production data, Fact_Production has one row for each production record (date, machine, product, quantity). Dim_Product has 20 rows, one per product with its name and group. Without this split, the product name and group would be repeated thousands of times.",
    steps: [
      "Open Model view in Power BI Desktop to see the loaded tables.",
      "Write in your notes which table is a fact (has numeric measures) and which is a dimension (has descriptive columns).",
    ],
    practice: [
      {
        question: "Is the Product table (20 products) a fact or a dimension? What about the Production table (output)?",
        hint: "Facts hold measures for each event; dimensions hold descriptive information.",
        solution: "Product is a dimension; Production is a fact.",
      },
    ],
    quiz: [
      {
        question: "What kind of data does a fact table usually hold?",
        options: ["Names and descriptions of objects", "Measurable events (quantities, defect counts)", "Only dates", "Colours"],
        answer: 1,
        explanation: "A fact table holds the measures for each event.",
      },
      {
        question: "What does a dimension table hold?",
        options: ["Measurable events", "Descriptive information: dates, products, machines", "DAX formulas", "Charts"],
        answer: 1,
        explanation: "A dimension holds descriptive information used to filter and group data.",
      },
      {
        question: "Why should product names not be repeated in the fact table?",
        options: ["Because it makes the table heavy and hard to maintain", "Because Power BI cannot read text", "Because it is not allowed", "No problem at all"],
        answer: 0,
        explanation: "Repetition makes the table heavy, hard to update, and error-prone when names change.",
      },
      {
        question: "What does each row of the Product dimension represent?",
        options: ["One production event", "One unique product", "One day", "One machine"],
        answer: 1,
        explanation: "Each row of the Product dimension is one unique product.",
      },
    ],
    summary: [
      "Fact: events and measures. Dimension: descriptive information.",
      "Splitting tables keeps the model compact and filters correctly.",
    ],
  },
  "4.2": {
    title: "Relationships: connecting tables",
    objectives: [
      "Create a relationship between Fact_Production and Dim_Product using Product ID.",
      "Check that the relationship works by filtering a chart.",
    ],
    concept: [
      "A relationship is a line between two tables through a common column (a key). When you filter the dimension table, the fact table is filtered accordingly.",
      "Power BI often creates relationships automatically when column names match. You should still check them, because automatic detection can connect the wrong columns.",
    ],
    example:
      "Fact_Production has a Product ID column, and so does Dim_Product. When you select 'Bearing Housing A' in Dim_Product, only the production rows for that product are counted.",
    steps: [
      "Go to Model view. Drag the Product ID column from Fact_Production onto Product ID in Dim_Product.",
      "Check the dialog: Cardinality is Many to one, and Cross filter direction is Single.",
      "Click OK. A line appears between the two tables.",
      "Go back to Report view and create a Table visual with Product ID and Dim_Product[Product Name]. Add Actual Qty from Fact_Production. Select a product in a slicer to check.",
    ],
    practice: [
      {
        question: "What is the cardinality of the relationship between Fact_Production and Dim_Product?",
        hint: "One product appears many times in the fact, but only once in the dimension.",
        solution: "Many to one, from Fact_Production to Dim_Product.",
      },
    ],
    quiz: [
      {
        question: "What is a relationship?",
        options: ["A chart", "A line between two tables through a common column", "An Excel file", "A colour type"],
        answer: 1,
        explanation: "A relationship connects two tables through a shared key column.",
      },
      {
        question: "When you filter the Product dimension, what happens to Fact_Production?",
        options: ["Nothing changes", "It is filtered to the selected product", "It is deleted", "It is renamed"],
        answer: 1,
        explanation: "With a correct relationship, the fact table is filtered by the dimension.",
      },
      {
        question: "Can Power BI create relationships automatically?",
        options: ["Never", "Yes, when column names match, but you should still check them", "Only with CSV", "Only when a table is deleted"],
        answer: 1,
        explanation: "Power BI can create them automatically, but you must check because they can be wrong.",
      },
      {
        question: "What does the Many to one cardinality mean?",
        options: [
          "One fact row connects to many dimension rows",
          "Many fact rows connect to one dimension row",
          "Two dimension tables connect to each other",
          "There is no relationship",
        ],
        answer: 1,
        explanation: "Many production rows connect to one product dimension row.",
      },
    ],
    summary: [
      "A relationship connects tables through a shared key and enables filtering.",
      "After creating one, check its cardinality and filter direction.",
    ],
  },
  "4.3": {
    title: "Cardinality and filter direction",
    objectives: [
      "Distinguish One to many, Many to many and One to one.",
      "Explain the Single and Both filter directions, and when to use each.",
    ],
    concept: [
      "Cardinality describes the number of rows at each end of a relationship. One to many (1-n) is the most common type: one dimension row connects to many fact rows.",
      "Single filter direction means filtering flows from the dimension to the fact. Both allows filtering in two directions, but it easily causes overlapping calculations and slows things down. Single is the default choice.",
      "Many to many (n-n) can multiply results. A bridge table is usually needed. Module 6 covers this.",
    ],
    example:
      "The relationship between Dim_Machine and Fact_Production is one to many: each machine has many production rows. A Single filter direction from Dim_Machine to Fact_Production is correct. If you choose Both, some charts may calculate incorrectly when several tables filter each other.",
    steps: [
      "Go to Model view. Click the line between Fact_Production and Dim_Machine.",
      "In Properties, check Cardinality: Many to one. Cross filter direction: Single.",
      "Try changing it to Both in a copy, observe the chart, then set it back to Single.",
    ],
    practice: [
      {
        question: "Why should Single be the default filter direction?",
        hint: "Think about the number of filter paths and the calculation results.",
        solution: "Single is simple, predictable and fast; Both easily creates filter loops and unclear results.",
      },
    ],
    quiz: [
      {
        question: "What does One to many (1-n) mean?",
        options: ["One row connects to one row", "One dimension row connects to many fact rows", "Many dimension rows connect to many fact rows", "No rows at all"],
        answer: 1,
        explanation: "One machine having many production rows is one to many.",
      },
      {
        question: "What does the Single filter direction mean?",
        options: ["Filtering flows from one side (dimension to fact)", "Filtering in two directions", "No filtering", "Filtering by date only"],
        answer: 0,
        explanation: "Single filters in one direction, usually from the dimension to the fact.",
      },
      {
        question: "Why can Both cause problems?",
        options: ["It makes the file bigger", "It can create filter loops and results that are hard to predict", "It cannot calculate totals", "It cannot display charts"],
        answer: 1,
        explanation: "Two-way filtering can create loops, making results hard to control.",
      },
      {
        question: "Which filter direction should be the default?",
        options: ["Both", "Single", "None", "Random"],
        answer: 1,
        explanation: "Single is the safe and simple default choice.",
      },
    ],
    summary: [
      "One to many is the most common type for a star schema.",
      "Use Single as the default filter direction; change it only when you understand why.",
    ],
  },
  "4.4": {
    title: "Star schema and the Date table",
    objectives: [
      "Build a star schema with Dim_Date, Dim_Product, Dim_Machine and Fact_Production.",
      "Mark the Calendar table as a Date table and check time-based filtering.",
    ],
    concept: [
      "A star schema has one fact table in the middle with dimensions around it, like a star. It is the structure Power BI handles best.",
      "A Date table is a complete table of days, one row per day, with columns such as Month, Quarter and Year. Mark this table as a Date table so that time intelligence functions work correctly (Modules 5 and 8).",
      "For Plan Qty: the plan has a different grain from output (one row per day, production line and product). That is why Production_Plan is a separate fact, connected to the same Dim_Date and Dim_Product. This is normal in a model with several facts.",
      "Dim_Machine should include an extra UNKNOWN row, so that rows with a blank Machine ID (from Module 3) are still kept and not lost when joining.",
    ],
    example:
      "NOVA model: Fact_Production connects to Dim_Date (through Date), Dim_Product (through Product ID) and Dim_Machine (through Machine ID). Fact_Plan (Production_Plan) connects to Dim_Date and Dim_Product. When you select August in a slicer, both output and plan are filtered to August.",
    steps: [
      "In Power Query or Home → Enter data, prepare the calendar: if you already have Calendar.xlsx, Load that file and rename the table Dim_Date.",
      "Load Product.xlsx as Dim_Product and Machine.xlsx as Dim_Machine (add an UNKNOWN row if needed). Load Production_Cleaned as Fact_Production and Production_Plan as Fact_Plan.",
      "In Model view, connect Dim_Date[Date] with Fact_Production[Date] and Fact_Plan[Date] (many to one, single).",
      "Connect Dim_Product[Product ID] with Fact_Production[Product ID] and Fact_Plan[Product ID]. Connect Dim_Machine[Machine ID] with Fact_Production[Machine ID].",
      "Right-click Dim_Date → Mark as date table → choose the Date column. Check that the model has a star shape.",
    ],
    practice: [
      {
        question: "Give two reasons for having a separate Date table instead of using the Date column in the fact table.",
        hint: "Think about days with no data and the Month and Quarter columns.",
        solution: "A Date table contains every day (including days without production), and it has Month, Quarter and Year ready for filtering and time comparisons.",
      },
    ],
    quiz: [
      {
        question: "What is the characteristic of a star schema?",
        options: ["A single table", "One fact table in the middle with dimensions around it", "All tables connected in a circle", "No keys"],
        answer: 1,
        explanation: "Star schema: the fact in the centre, dimensions around it.",
      },
      {
        question: "What is a Date table?",
        options: ["A table with every day, one row per day", "A table of errors", "A table of formulas", "A table of colours"],
        answer: 0,
        explanation: "A Date table is a complete table of days, used for time filtering and calculations.",
      },
      {
        question: "Why should Production_Plan be a separate fact?",
        options: ["Because it has a different grain from output", "Because it is too small", "Because it has no dates", "Because it has no numbers"],
        answer: 0,
        explanation: "The plan has a different grain from output, so it is a separate fact table.",
      },
      {
        question: "Why add an UNKNOWN row to Dim_Machine?",
        options: ["To make it look nicer", "So rows with a blank Machine ID are kept when joining", "To speed things up", "No need"],
        answer: 1,
        explanation: "The UNKNOWN row keeps rows that do not match a machine, so no data is lost when filtering.",
      },
    ],
    summary: [
      "Star schema: fact in the middle, dimensions around it.",
      "A complete Date table, marked with Mark as date table.",
      "Plan and output are two facts that share Dim_Date and Dim_Product.",
    ],
  },
};
