import type { LessonText } from "../types";

/* English text for Module 6. Keys are lesson IDs. Answer indexes match module6.ts. */

export const enModule6: Record<string, LessonText> = {
  "6.1": {
    title: "Basic charts: column, bar and line",
    objectives: [
      "Choose the right chart for a question: comparison, trend, or composition.",
      "Draw a line chart that shows a trend by date.",
    ],
    concept: [
      "Column and bar charts compare groups (products, production lines). Line charts show trends over time. Pie charts should only be used when there are few groups and you want to see proportions.",
      "Selection rule: the question 'where is the most?' uses a column or bar chart; 'how does it change by day?' uses a line chart; 'what percentage does each part make up?' uses a pie or stacked column chart.",
    ],
    example:
      "The manager asks: how does daily output change during August? Use a line chart: X-axis is Dim_Date[Date], values are Total Production. Another question: which product group produces the most? Use a bar chart: axis is Dim_Product[Category], values are Total Production.",
    steps: [
      "Create a Line chart: X-axis is Dim_Date[Date], values are Total Production. Set the title to 'Output trend by day'.",
      "Create a Clustered bar chart: axis is Dim_Product[Category], values are Total Production. Sort in descending order.",
    ],
    practice: [
      {
        question: "Choose a chart type for: 'Which production line has the highest NG Rate?'",
        hint: "You are comparing the lines with each other.",
        solution: "A column or bar chart, with Line on the axis and NG Rate as the values.",
      },
    ],
    quiz: [
      {
        question: "What is a line chart best suited to show?",
        options: ["A trend over time", "A small proportion", "A list of names", "A single number"],
        answer: 0,
        explanation: "A line chart shows changes over time.",
      },
      {
        question: "What is a bar chart best suited to do?",
        options: ["Compare groups with each other", "Draw pictures", "Show file names", "Count text rows"],
        answer: 0,
        explanation: "A bar chart compares values between groups.",
      },
      {
        question: "When should you use a pie chart?",
        options: ["When there are many small groups", "When there are few groups and you want to see proportions", "When viewing by day", "When comparing years"],
        answer: 1,
        explanation: "A pie chart suits a few groups and their proportions.",
      },
      {
        question: "Which chart answers 'how does daily output change?'",
        options: ["Line chart", "Pie chart", "Text table", "Picture"],
        answer: 0,
        explanation: "Changes over time are shown with a line chart.",
      },
    ],
    summary: [
      "Columns and bars for comparison; lines for trends.",
      "Pie only when there are few groups and you need proportions.",
    ],
  },
  "6.2": {
    title: "KPI cards and tables (Table, Matrix)",
    objectives: [
      "Create a KPI card (Card) that shows one important number.",
      "Create a Matrix with rows, columns and values.",
    ],
    concept: [
      "A Card shows one number, usually a measure. Use it for the main KPIs such as Total Production, Achievement % and NG Rate.",
      "A Table shows rows and columns. A Matrix shows a cross-tab with grouped rows and columns, similar to a PivotTable in Excel.",
    ],
    example:
      "KPI card: Achievement % shows how much of the plan the whole factory has reached. Matrix: rows are Line, columns are Month, values are NG Rate, showing which line had high NG in which month.",
    steps: [
      "Create a Card with the Total Production measure. Set the title to 'Output'.",
      "Create a Card with Achievement %, and a Card with NG Rate (create the measure if needed: NG Rate = DIVIDE([Total NG], [Total Production])).",
      "Create a Matrix: rows are Dim_Machine[Line] (or Fact_Production[Line]), columns are Dim_Date[Month], values are NG Rate.",
    ],
    practice: [
      {
        question: "Set a Matrix with Line as rows, Month as columns and NG Rate as values. Which cell is the highest, and which line is it?",
        hint: "Read the cells in the Matrix and compare the rates.",
        solution: "The result depends on your data; write down the highest cell and check it again in Table view.",
      },
    ],
    quiz: [
      {
        question: "What is a Card used to display?",
        options: ["One main KPI number", "A long table", "A map", "A screenshot"],
        answer: 0,
        explanation: "A Card shows one number, usually a KPI.",
      },
      {
        question: "How does a Matrix differ from a Table?",
        options: ["A Matrix has grouped rows and columns, like a PivotTable", "A Matrix has no numbers", "There is no difference", "A Matrix has only one column"],
        answer: 0,
        explanation: "A Matrix has grouped rows and columns, which allows cross comparison.",
      },
      {
        question: "What type should NG Rate be?",
        options: ["Measure", "Text column", "Date", "Table name"],
        answer: 0,
        explanation: "NG Rate is an overall ratio, so it should be a measure.",
      },
      {
        question: "When is a Matrix most suitable?",
        options: ["When you need to compare across two dimensions", "When you have only one number", "When there is no data", "When drawing pictures"],
        answer: 0,
        explanation: "A Matrix compares in two directions: rows and columns.",
      },
    ],
    summary: [
      "Card for the main KPIs.",
      "Matrix for a two-way table, similar to a PivotTable.",
    ],
  },
  "6.3": {
    title: "Slicers and filters",
    objectives: [
      "Add slicers for date, product and machine.",
      "Distinguish filters at visual, page and report level.",
    ],
    concept: [
      "A slicer is a selection box on the page that lets users filter data with the mouse. A slicer affects every chart that is related to it.",
      "A visual-level filter applies to one chart only. A page-level filter applies to every visual on the page. A report-level filter applies to every page.",
    ],
    example:
      "The Production Overview page has three slicers: Date (a date range), Product (Category) and Machine. When you select 'Gear Plate' in the Product slicer, every KPI and chart is calculated for that group only.",
    steps: [
      "Create a slicer with Dim_Date[Date]. Change it to the Between style to select a date range.",
      "Create a slicer with Dim_Product[Category]. Change it to the List style.",
      "Create a slicer with Dim_Machine[Machine ID]. Check that every KPI changes when you select one machine.",
    ],
    practice: [
      {
        question: "Select one machine in the slicer. Does Total Production change? Why?",
        hint: "Machine ID is in Dim_Machine, which is connected to Fact_Production.",
        solution: "Yes. Dim_Machine filters Fact_Production through the relationship, so output is counted only for the selected machine.",
      },
    ],
    quiz: [
      {
        question: "What is a slicer used for?",
        options: ["Drawing charts", "Filtering data with the mouse on the page", "Exporting to PDF", "Changing colours"],
        answer: 1,
        explanation: "A slicer is a visual filter on the report page.",
      },
      {
        question: "What does a visual-level filter apply to?",
        options: ["Only one chart", "Every page", "Every report", "Nothing"],
        answer: 0,
        explanation: "A visual-level filter affects only one chart.",
      },
      {
        question: "Which column is the Between slicer style used for?",
        options: ["Date or number columns", "Colour columns", "Machine name columns", "Logo columns"],
        answer: 0,
        explanation: "Between selects a range of values, which suits dates and numbers.",
      },
      {
        question: "Does selecting a Category in a slicer affect other charts?",
        options: ["Never", "Yes, if those charts use the same dimension table through a relationship", "Only when the slicer is deleted", "Only with CSV"],
        answer: 1,
        explanation: "A slicer filters every chart that has a relationship with the related dimension table.",
      },
    ],
    summary: [
      "Slicer: a visual filter for date, product and machine.",
      "Know the difference between visual-level, page-level and report-level filters.",
    ],
  },
  "6.4": {
    title: "Interactive reports: drill down, drill through, tooltip",
    objectives: [
      "Use drill down to see detail level by level.",
      "Create a drill-through page and a custom tooltip.",
    ],
    concept: [
      "Drill down moves from the total to the detail along a hierarchy: Year → Quarter → Month → Day. Use the arrow buttons on the chart.",
      "Drill through moves to another page that is filtered by the item the user selected. For example, from a machine to the detail page for that machine.",
      "A tooltip is a box that appears when you hover over a chart. It can be a separate page that shows extra information.",
    ],
    example:
      "The manager sees high NG in August. She uses drill down to see it by day, then selects one day. To see the machines on that day, she uses drill through to the Machine Detail page.",
    steps: [
      "Create a hierarchy: in Dim_Date, right-click Year → Add to hierarchy, then add Quarter, Month and Date in that order.",
      "Create a Line chart on this hierarchy. Use the drill down button to go from month to day.",
      "Create a new page called 'Machine Detail'. Drag Machine ID into the Drill through area. Add a table on the page.",
      "Go back to the Overview page, right-click a machine and choose Drill through → Machine Detail.",
    ],
    practice: [
      {
        question: "List the date hierarchy order from highest to lowest level.",
        hint: "Go from the largest period to the smallest.",
        solution: "Year → Quarter → Month → Date.",
      },
    ],
    quiz: [
      {
        question: "What does drill down do?",
        options: ["Moves from the total down to the detail along a hierarchy", "Deletes data", "Changes colours", "Sends an email"],
        answer: 0,
        explanation: "Drill down goes down to more detailed levels.",
      },
      {
        question: "How does drill through differ from drill down?",
        options: ["It moves to another page filtered by the selected item", "There is no difference", "It only changes colours", "It only deletes a table"],
        answer: 0,
        explanation: "Drill through opens another page filtered by the item selected.",
      },
      {
        question: "What order does a date hierarchy usually follow?",
        options: ["Date → Year → Month → Quarter", "Year → Quarter → Month → Date", "Month → Date → Year", "There is no order"],
        answer: 1,
        explanation: "From year to quarter, month and day.",
      },
      {
        question: "What is a tooltip used for?",
        options: ["Showing extra information when hovering", "Deleting a chart", "Renaming a file", "Printing the report"],
        answer: 0,
        explanation: "A tooltip shows additional information when you hover over a visual.",
      },
    ],
    summary: [
      "Drill down: go down the hierarchy.",
      "Drill through: open a filtered detail page; tooltip shows information on hover.",
    ],
  },
};
