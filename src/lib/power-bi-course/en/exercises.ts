import type { ExerciseText } from "../types";

/* English text for the 8 cross-course exercises. Keys are exercise numbers.
   Level order and quiz answer indexes match exercises.ts. */

const KC_BODY = ["Answer the questions below. Score at least 70% to complete this level."];

export const enExercises: Record<number, ExerciseText> = {
  1: {
    title: "Build your first report",
    dataset: "Sample data typed with Enter data",
    goal: "Draw a chart of output by product category using sample data.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Where do column charts usually place the categories?",
            options: ["On the horizontal axis", "On the vertical axis as numbers", "In the title", "Nowhere"],
            answer: 0,
            explanation: "Categories sit on the horizontal axis for comparison.",
          },
          {
            question: "What is Enter data used for?",
            options: ["Typing a small sample table", "Exporting a PDF", "Sending email", "Changing colours"],
            answer: 0,
            explanation: "Enter data creates a small table directly.",
          },
          {
            question: "What file extension is a Power BI Desktop report saved as?",
            options: [".pbix", ".txt", ".jpg", ".zip"],
            answer: 0,
            explanation: "Reports are saved as .pbix.",
          },
          {
            question: "By default, does Power BI add up values with the same category when drawing a chart?",
            options: ["Yes", "No", "Only with negative numbers", "Only with text"],
            answer: 0,
            explanation: "The default aggregation is Sum.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Follow lesson 1.4: create the table Sample_Product with four product categories and Quantity.",
          "Draw a Clustered column chart with Product Category on the horizontal axis and Quantity on the value axis.",
          "Set the title to 'Output by Product Category' and save the file as Exercise01.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Add a Month column to the sample table (for example Jul, Aug, Sep) and create a second column chart showing Quantity by Month.",
          "Write down the month with the highest Quantity.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The manager wants to know which product category makes up most of the output in the sample table. Write three sentences: which category, what percentage it represents, and which chart you would suggest for the manager to check quickly every day.",
        ],
      },
    ],
  },
  2: {
    title: "Connect real data",
    dataset: "Production_Jul.xlsx, Machine.csv, Product.xlsx",
    goal: "Import the NOVA dataset and draw a chart of output by production line.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Which sheet in Production_Jul.xlsx holds the production data?",
            options: ["Production", "Sheet1", "Product", "Machine"],
            answer: 0,
            explanation: "The sheet is called Production.",
          },
          {
            question: "What data type should Actual Qty have?",
            options: ["Text", "Whole number", "Date", "Binary"],
            answer: 1,
            explanation: "It must be summable, so it should be a number.",
          },
          {
            question: "What is the delimiter of Machine.csv?",
            options: ["A comma", "A space", "A pipe character", "None"],
            answer: 0,
            explanation: "CSV files usually use commas.",
          },
          {
            question: "How does Transform data differ from Load?",
            options: ["Transform data opens Power Query to clean the data first", "There is no difference", "Load opens Power Query", "Transform data deletes data"],
            answer: 0,
            explanation: "Transform data opens Power Query.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Import Production_Jul.xlsx (sheet Production) with Get data → Excel workbook. Choose Transform data to look at it.",
          "Import Machine.csv with Get data → Text/CSV. Check the header row.",
          "Set Actual Qty and NG Qty to Whole number.",
          "Draw a column chart with Line on the horizontal axis and Actual Qty on the value axis. Save it as Exercise02.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Import Product.xlsx. Write down the number of products and the column names.",
          "Comment: why can you not yet draw output by Product Category at this step? (Hint: the tables are not connected yet.)",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "On your first day, the manager asks for a chart of July output by production line. Write the steps you would take, the data problems you would report (messy product names, blank rows, dates stored as text), and how much time you would suggest for cleaning the data.",
        ],
      },
    ],
  },
  3: {
    title: "Clean the production data",
    dataset: "Production_Jul.xlsx, Production_Aug.xlsx, Production_Sep.xlsx, Product.xlsx",
    goal: "Create the Production_Cleaned table from the three monthly files.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Which command removes blank rows?",
            options: ["Remove Blank Rows", "Close & Apply", "Rename", "Merge"],
            answer: 0,
            explanation: "Remove Blank Rows deletes blank rows.",
          },
          {
            question: "What does Trim do?",
            options: ["Removes leading and trailing spaces", "Changes the number type", "Merges tables", "Deletes a column"],
            answer: 0,
            explanation: "Trim removes extra spaces.",
          },
          {
            question: "What is Append used for?",
            options: ["Stacking tables with the same structure", "Splitting columns", "Changing colours", "Deleting nulls"],
            answer: 0,
            explanation: "Append stacks tables vertically.",
          },
          {
            question: "Which rows does the Left Outer join kind keep?",
            options: ["All rows of the left table", "Only matching rows", "Only rows of the right table", "No rows"],
            answer: 0,
            explanation: "Left Outer keeps all rows of the left table.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Open Production_Jul in Power Query. Remove Blank Rows. Write down the row count before and after.",
          "Convert Date from text to Date (locale English (United Kingdom)).",
          "On Product Name: Trim, Capitalize Each Word, and Replace two spaces with one.",
          "Append Production_Jul, Aug and Sep into Production_All. Merge with Product on Product Name (Left Outer) to get Product ID and Category.",
          "Name the final table Production_Cleaned. Save the file.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Handle blank Machine IDs: replace them with UNKNOWN and add a flag column 'Needs check'. Count the flagged rows.",
          "Reconcile: the row count of Production_Cleaned must equal the total rows of the three files minus the blank rows. Write down the reconciliation result.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The BI lead asks: why does the total output for August in the report not match the factory's original Excel file? Check the possible causes: blank rows, duplicate rows, product names that do not match during the Merge, and dates read incorrectly. Write a three-sentence answer with evidence from your cleaning steps.",
        ],
      },
    ],
  },
  4: {
    title: "Build the data model",
    dataset: "Production_Cleaned, Production_Plan.xlsx, Calendar.xlsx, Product.xlsx, Machine.xlsx",
    goal: "Build a star schema with Dim_Date, Dim_Product, Dim_Machine, Fact_Production and Fact_Plan.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Which table is a fact table in the model?",
            options: ["Fact_Production", "Dim_Product", "Dim_Date", "Dim_Machine"],
            answer: 0,
            explanation: "A fact holds the measures of production events.",
          },
          {
            question: "What is the cardinality between Dim_Product and Fact_Production?",
            options: ["One to many (1-n)", "Many to many", "One to one", "None"],
            answer: 0,
            explanation: "One product has many production rows.",
          },
          {
            question: "What should the default filter direction be?",
            options: ["Single", "Both", "None", "Random"],
            answer: 0,
            explanation: "Single is the safe choice.",
          },
          {
            question: "Why is a marked Date table needed?",
            options: ["So time functions work correctly", "To make the file look nicer", "Not needed", "To change colours"],
            answer: 0,
            explanation: "Time functions such as TOTALYTD need a Date table.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Load Calendar.xlsx as Dim_Date. Load Product.xlsx as Dim_Product. Load Machine.xlsx as Dim_Machine and add an UNKNOWN row.",
          "Load Production_Cleaned as Fact_Production. Load Production_Plan.xlsx as Fact_Plan.",
          "In Model view, connect Dim_Date[Date] to both facts; connect Dim_Product[Product ID] to both facts; connect Dim_Machine[Machine ID] to Fact_Production.",
          "Right-click Dim_Date → Mark as date table, and choose the Date column. Save as Exercise04.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Check each relationship: cardinality and filter direction. Write down which relationships Power BI created automatically and what you changed.",
          "Select a month in the Date slicer and check that Fact_Production and Fact_Plan are both filtered to that month.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The accountant asks why the total plan does not change when a machine is selected. Explain based on the model: is Fact_Plan connected to machines, and why is the plan set by production line and product? Suggest how the report should answer this question.",
        ],
      },
    ],
  },
  5: {
    title: "Calculate KPIs with DAX",
    dataset: "The model from exercise 4",
    goal: "Create 5 KPIs: Total Production, Total Plan, Total NG, Achievement % and NG Rate.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "How does a measure differ from a calculated column?",
            options: ["A measure is calculated in the current filter context", "A measure is always stored in the table", "There is no difference", "A measure is only for negative numbers"],
            answer: 0,
            explanation: "A measure is recalculated in the filter context.",
          },
          {
            question: "Why use DIVIDE for ratios?",
            options: ["To avoid divide-by-zero errors", "It is always faster", "It only works with whole numbers", "Not needed"],
            answer: 0,
            explanation: "DIVIDE handles a zero denominator.",
          },
          {
            question: "What is CALCULATE used for?",
            options: ["Calculating with changed filters", "Drawing charts", "Deleting tables", "Changing colours"],
            answer: 0,
            explanation: "CALCULATE changes the filters of an expression.",
          },
          {
            question: "What does TOTALYTD calculate?",
            options: ["The running total from the start of the year", "The number of rows", "The weekly average", "The number of errors"],
            answer: 0,
            explanation: "TOTALYTD is a running total from the start of the year.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Create the measure Total Production = SUM(Fact_Production[Actual Qty]).",
          "Create Total Plan = SUM(Fact_Plan[Plan Qty]) and Total NG = SUM(Fact_Production[NG Qty]).",
          "Create Achievement % = DIVIDE([Total Production], [Total Plan]) and NG Rate = DIVIDE([Total NG], [Total Production]). Set the percentage format.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Check the KPIs by filtering by Product, Machine and Month. Write down the Achievement % for one product and one month.",
          "Write a measure NG Rate Shift 1 using CALCULATE, and compare it with the overall NG Rate.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The manager's standard is 95% of plan for each production line. Write a measure, or use a table, to identify which lines did not reach the standard in August, and state the Achievement % of each line.",
        ],
      },
    ],
  },
  6: {
    title: "The Production Overview page",
    dataset: "The model and KPIs from exercise 5",
    goal: "Build the Production Overview page with KPIs, trends, comparisons and slicers.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Which chart is suitable for showing a trend by day?",
            options: ["Line chart", "Pie chart", "Card", "Table"],
            answer: 0,
            explanation: "A line chart shows trends over time.",
          },
          {
            question: "What is a Card used to display?",
            options: ["One KPI number", "A whole table", "A map", "A picture"],
            answer: 0,
            explanation: "A Card shows one KPI.",
          },
          {
            question: "What is a slicer used for?",
            options: ["Filtering data with the mouse", "Drawing charts", "Exporting to PDF", "Changing the font"],
            answer: 0,
            explanation: "A slicer is a visual filter.",
          },
          {
            question: "Which direction does drill down go?",
            options: ["From total to detail", "From detail to total", "Nowhere", "To another file"],
            answer: 0,
            explanation: "Drill down goes down the hierarchy.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Create three Cards: Total Production, Achievement % and NG Rate.",
          "Create a line chart: Dim_Date[Date] on the horizontal axis, Total Production on the value axis.",
          "Create a bar chart: Production by Product (Dim_Product[Product Name], Total Production).",
          "Create a Table called Machine Performance: Machine ID, Total Production, NG Rate. Add three slicers: Date, Product and Machine.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Arrange the layout: KPIs at the top, trends in the middle, the table at the bottom. Align using the grid.",
          "Add a tooltip that shows Achievement % when you hover over the line chart.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The shift leader looks at the Production Overview page every morning. Redesign the page so that in 10 seconds they can see: yesterday's output, which lines are below 95%, and which machine has the highest NG. Describe the layout and your reasons.",
        ],
      },
    ],
  },
  7: {
    title: "Factory performance analysis",
    dataset: "The dashboard from exercise 6",
    goal: "Answer four management questions with the dashboard and recommend actions.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "Where does good analysis start?",
            options: ["The business question", "Colours", "Fonts", "File names"],
            answer: 0,
            explanation: "The question determines the measure and the comparison.",
          },
          {
            question: "What does a good conclusion include?",
            options: ["The number, the comparison and a possible cause", "Only the number", "Only colour", "Only the name"],
            answer: 0,
            explanation: "The three parts make the conclusion well grounded.",
          },
          {
            question: "What does conditional formatting do?",
            options: ["Colours by value", "Deletes data", "Renames a table", "Sends the report"],
            answer: 0,
            explanation: "Conditional formatting changes colour by rule.",
          },
          {
            question: "What must be stated when a 95% threshold is used in a report?",
            options: ["The rule, clearly", "Hide it", "Change it every day", "Ignore it"],
            answer: 0,
            explanation: "The rule must be clear so the result can be explained.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Add conditional formatting to Achievement %: 95% or more green, below 95% red.",
          "Add conditional formatting to the NG Rate in the Matrix: 3% or more filled red.",
          "Find the line with the lowest output and write down the figure.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Answer: which line has low output? Which product has a high NG Rate? Which month missed the plan? Which machine should be prioritised?",
          "For each question, write a three-part conclusion (the number, the comparison, a possible cause).",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "The factory director has budget for only one improvement action next quarter. Based on the dashboard, choose one action (a line, a product or a machine), state the figures that justify it, and describe how you would measure the result after one month.",
        ],
      },
    ],
  },
  8: {
    title: "Publish the final project",
    dataset: "The whole project",
    goal: "Complete and publish the Manufacturing Dashboard to Power BI Service.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Knowledge check",
        body: KC_BODY,
        checks: [
          {
            question: "What does Publish send to Power BI Service?",
            options: ["The report and the model", "Only images", "Only email", "Only notes"],
            answer: 0,
            explanation: "Publish uploads the report and the model to the Service.",
          },
          {
            question: "Which role can only view reports?",
            options: ["Viewer", "Admin", "Member", "Contributor"],
            answer: 0,
            explanation: "A Viewer can only view.",
          },
          {
            question: "What is a scheduled refresh used for?",
            options: ["Automatically updating the data on the Service", "Changing colours", "Deleting data", "Creating charts"],
            answer: 0,
            explanation: "It keeps the data on the Service current.",
          },
          {
            question: "How many KPIs does the final project require?",
            options: ["1", "3", "5", "10"],
            answer: 2,
            explanation: "The project requires five KPIs.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Guided practice",
        body: [
          "Run the self-check list: Production_Cleaned row count matches; relationships are many to one; Dim_Date is the Date table; all 5 KPIs present; the page has three slicers.",
          "Home → Publish, and choose the workspace Nova Manufacturing.",
          "Open the report on the Service and take a screenshot of the Production Overview page.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Independent practice",
        body: [
          "Add a three-sentence conclusion to the last page (text box), using real numbers from your dashboard.",
          "Write down three things you learned from the whole course and one thing you want to do next.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Business challenge",
        body: [
          "You need to present the dashboard to the board of directors in 5 minutes. Write an opening sentence, the three figures you will mention, one recommended action, and an answer to the question 'How reliable is this data?' (explain how you cleaned and checked the data).",
        ],
      },
    ],
  },
};
