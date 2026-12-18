import type { LessonText } from "../types";

/* English text for Module 1. Keys are lesson IDs. Answer indexes match module1.ts. */

export const enModule1: Record<string, LessonText> = {
  "1.1": {
    title: "What is Power BI?",
    objectives: [
      "Explain what Power BI does and when to use it.",
      "Distinguish Power BI from Excel in terms of data storage, data volume and how reports are shared.",
    ],
    concept: [
      "Power BI is Microsoft's tool for data analysis and interactive reporting. It pulls data from many sources (Excel, CSV, databases), cleans it, calculates results and shows them as charts, tables and KPI cards.",
      "Excel is very good for small spreadsheets and quick analysis. When the data grows to tens of thousands of rows, when many files must be combined, or when a daily report has to be shared with many people, Excel becomes slow and hard to control. Power BI is designed for these tasks: it reads the data once, stores it in a model, and lets many people view the same report.",
      "An important difference: in Excel, formulas sit in individual cells. In Power BI, a formula (called a measure) is written once in the model and reused in every chart.",
    ],
    example:
      "Every morning, the NOVA factory manager wants to know yesterday's good output for the four production lines. With Excel, you open three production files, paste them together, build a summary table and repeat this every day. With Power BI, you connect once, schedule a refresh, and the report updates itself. The production data in this course has more than 4,900 rows, large enough to see the difference.",
    steps: [
      "There are no hands-on steps in this lesson. Read the material and answer the quiz questions.",
    ],
    practice: [
      {
        question: "List two signs that a problem should move from Excel to Power BI.",
        hint: "Think about the number of rows, the number of files to combine, and regular updates.",
        solution: "For example: the data exceeds tens of thousands of rows; several files must be combined every day; many people need to see the same report, updated regularly.",
      },
    ],
    quiz: [
      {
        question: "What is the main difference between a formula in Excel and a measure in Power BI?",
        options: [
          "Measures only work with whole numbers.",
          "A measure is written once in the model and reused in many charts.",
          "Excel has no formulas.",
          "Measures cannot calculate totals.",
        ],
        answer: 1,
        explanation: "A measure is a formula that lives in the model and can be reused. Excel formulas live in individual cells.",
      },
      {
        question: "When does Excel start to become unsuitable?",
        options: [
          "When the table has fewer than 10 rows.",
          "When the data is large, many files must be combined, and it is updated regularly.",
          "When there are no charts.",
          "When there is only one user.",
        ],
        answer: 1,
        explanation: "Large data, many files and regular updates are signs that Power BI is the better choice.",
      },
      {
        question: "Where does Power BI usually get its data?",
        options: ["Only from Word files.", "Excel, CSV and databases.", "Only from the keyboard.", "Only from printed web pages."],
        answer: 1,
        explanation: "Power BI connects to many sources: Excel, CSV, databases and many other services.",
      },
      {
        question: "What is the main purpose of Power BI?",
        options: ["Writing documents.", "Analysing data and building interactive reports.", "Managing email.", "Designing logos."],
        answer: 1,
        explanation: "Power BI focuses on data analysis and presenting results as interactive reports.",
      },
    ],
    summary: [
      "Power BI analyses data and builds interactive reports.",
      "It differs from Excel in data volume, its ability to combine many sources, and sharing with many people.",
      "A measure is a formula that can be reused across the whole model.",
    ],
  },
  "1.2": {
    title: "The Power BI ecosystem",
    objectives: [
      "Distinguish Power BI Desktop, Power BI Service and Power BI Mobile.",
      "Identify which tasks are done on your computer and which in the cloud.",
    ],
    concept: [
      "Power BI Desktop is a free Windows application. You connect data, clean it, build the model and design reports here. The file you create has the .pbix extension.",
      "Power BI Service is a web service in the browser. You publish reports to it, schedule data refreshes, create dashboards and share them with others in a workspace.",
      "Power BI Mobile is a phone app for viewing reports and dashboards that have been shared with you. Managers often use it to check KPIs when they are away from the office.",
    ],
    example:
      "You build the Production Overview report in Power BI Desktop on your computer, then publish it to the Service. Before the morning meeting, the factory manager opens Power BI Mobile on her phone and checks the NG Rate KPI card.",
    steps: [
      "Open Power BI Desktop and go to Help → About to see the version you are using.",
      "Open a browser, go to Power BI Service and sign in with your work or school account (if you have one).",
      "Write down the differences: where you create, where you view, and where you share.",
    ],
    practice: [
      {
        question: "Which of the following tasks is done in Power BI Desktop?",
        hint: "Creating reports and cleaning data are usually done on your computer.",
        solution: "Connecting data, cleaning it with Power Query, building the model and drawing charts.",
      },
    ],
    quiz: [
      {
        question: "Which file extension is used for a Power BI Desktop report?",
        options: [".xlsx", ".pbix", ".docx", ".csv"],
        answer: 1,
        explanation: "A Power BI Desktop report is saved as a .pbix file.",
      },
      {
        question: "Which product is used to share reports and schedule refreshes?",
        options: ["Power BI Desktop", "Power BI Service", "Notepad", "Paint"],
        answer: 1,
        explanation: "Power BI Service in the cloud lets you publish, share and refresh on a schedule.",
      },
      {
        question: "What is Power BI Mobile mainly used for?",
        options: ["Designing data models", "Viewing shared reports and dashboards", "Writing DAX", "Setting up printers"],
        answer: 1,
        explanation: "Mobile is used to view reports and KPIs that have been shared.",
      },
      {
        question: "Is Power BI Desktop free?",
        options: ["No, never.", "Yes, it is a free Windows application.", "Only with a one-time payment per computer.", "Only available on Mac."],
        answer: 1,
        explanation: "Power BI Desktop is a free Windows application. Sharing on the Service may require a licence.",
      },
    ],
    summary: [
      "Desktop is for building, Service is for sharing and refreshing, Mobile is for viewing.",
      "Reports are built in Desktop (.pbix) and published to the Service.",
    ],
  },
  "1.3": {
    title: "The Power BI Desktop interface",
    objectives: [
      "Recognise the three views: Report, Table and Model.",
      "Find the Data, Visualizations and Filters panes.",
    ],
    concept: [
      "The Power BI Desktop interface has three views in the left-hand bar. Report view is where you draw charts and design report pages. Table view shows the loaded data tables so you can check each row. Model view shows the tables and the lines that connect them.",
      "The Data pane (on the right) lists the available tables and fields. The Visualizations pane holds the chart types and formatting options. The Filters pane controls filters at page level, visual level or report level.",
      "The ribbon at the top has the Home, Insert, Modeling, View and Help tabs. Common actions are on Home (Get data, Transform data) and Insert (Visual, Text box).",
    ],
    example:
      "After opening the NOVA file, you click Table view to browse the 4,924 rows of production output. You click Model view and notice there are no connections between the production table and the machine table yet. You will fix this in Module 4.",
    steps: [
      "Open Power BI Desktop and choose Blank report.",
      "Click the second icon on the left to open Table view. If there is no data yet, skip this step.",
      "Click the third icon to open Model view. Look at the blank area and the table boxes.",
      "Go back to Report view. Drag the Visualizations and Filters panes to get familiar with where they are.",
    ],
    practice: [
      {
        question: "Which view lets you check each row of a data table?",
        hint: "The view with the table icon.",
        solution: "Table view.",
      },
    ],
    quiz: [
      {
        question: "Which view is used to draw charts?",
        options: ["Table view", "Model view", "Report view", "Power Query Editor"],
        answer: 2,
        explanation: "Report view is where you design report pages and charts.",
      },
      {
        question: "What is Model view used for?",
        options: ["Changing the background colour", "Viewing the tables and the relationships between them", "Sending email", "Deleting files"],
        answer: 1,
        explanation: "Model view shows the data model: the tables and their relationships.",
      },
      {
        question: "Which pane contains the chart types?",
        options: ["Data", "Visualizations", "Filters", "Home"],
        answer: 1,
        explanation: "The Visualizations pane holds the chart types and formatting options.",
      },
      {
        question: "What is the Filters pane used for?",
        options: ["Setting filters at page, visual or report level", "Creating a new table", "Renaming the file", "Exporting to PDF"],
        answer: 0,
        explanation: "Filters control the data shown at three levels: page, visual and report.",
      },
    ],
    summary: [
      "Three views: Report (design), Table (check rows), Model (check relationships).",
      "The Data, Visualizations and Filters panes are the main workspace.",
    ],
  },
  "1.4": {
    title: "Your first report",
    objectives: [
      "Create a sample data table with Enter data.",
      "Draw a column chart showing quantity by Product Category.",
    ],
    concept: [
      "To get started, you do not need a real file. Power BI lets you type a small table directly with Enter data (on the Home tab). This table is stored in the report and can be edited later.",
      "You draw a chart by dragging fields into the chart's boxes. The axis (X-axis) is usually the category, and the values (Y-axis) are the numbers you measure. Power BI adds up the values for each category automatically.",
    ],
    example:
      "You type a sample table with four NOVA product categories: Bearing Housing, Drive Shaft, Gear Plate and Motor Bracket, with the production quantity for each. The column chart shows which category produced the most in this sample.",
    steps: [
      "On the Home tab, click Enter data.",
      "Name the table Sample_Product. Create two columns: Product Category (text) and Quantity (number). Enter four rows: Bearing Housing 120, Drive Shaft 95, Gear Plate 140, Motor Bracket 80. Click Load.",
      "In Report view, choose the Clustered column chart in the Visualizations pane.",
      "Drag Product Category into X-axis (or Axis) and Quantity into Y-axis (or Values).",
      "Set the chart title to Output by Product Category. Save the file as Exercise01.pbix.",
    ],
    practice: [
      {
        question: "Which product category has the largest quantity in the sample table?",
        hint: "Compare the four Quantity values.",
        solution: "Gear Plate with 140.",
      },
    ],
    quiz: [
      {
        question: "What is Enter data used for?",
        options: ["Exporting the report to PDF", "Typing a small table directly in Power BI", "Sending the report to someone", "Changing the chart colour"],
        answer: 1,
        explanation: "Enter data lets you create a small table directly, useful for learning or testing.",
      },
      {
        question: "In a column chart, which field usually goes on the horizontal axis?",
        options: ["The number being measured", "The category (for example Product Category)", "Today's date", "The name of the report author"],
        answer: 1,
        explanation: "The horizontal axis holds the categories for comparison; the measured number goes on the value axis.",
      },
      {
        question: "How does Power BI handle several rows with the same category?",
        options: ["It only keeps the first row.", "It adds up the values for each category.", "It shows an error and stops.", "It deletes the duplicate rows."],
        answer: 1,
        explanation: "By default, Power BI adds up (Sum) the values for each category when drawing a chart.",
      },
      {
        question: "Which format is used to save the report you built?",
        options: [".pbix", ".txt", ".jpg", ".html"],
        answer: 0,
        explanation: "A Power BI Desktop report is saved as .pbix.",
      },
    ],
    summary: [
      "Enter data creates a quick sample table for practice.",
      "Column chart: categories on the horizontal axis, numbers on the value axis.",
      "Save the report as .pbix to use it in later modules.",
    ],
  },
};
