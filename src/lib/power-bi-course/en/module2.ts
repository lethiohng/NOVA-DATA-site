import type { LessonText } from "../types";

/* English text for Module 2. Keys are lesson IDs. Answer indexes match module2.ts. */

export const enModule2: Record<string, LessonText> = {
  "2.1": {
    title: "Understanding data sources",
    objectives: [
      "Distinguish Excel, CSV and SQL by structure and typical use.",
      "Choose the right data source for a business question.",
    ],
    concept: [
      "An Excel file (.xlsx) can contain several sheets, cell formatting, formulas and tables. When you import it, Power BI reads each sheet as a table.",
      "CSV is a plain text file. Each line is one record and the columns are separated by commas. CSV is lightweight and easy to share, but it has no data types and no formulas.",
      "SQL refers to relational databases (SQL Server, PostgreSQL, and others). Large data that is updated all the time usually lives here. Power BI connects to it directly and can filter on the server.",
    ],
    example:
      "NOVA has Production_Jul.xlsx (July output), Machine.csv (the machine list) and a full production database. For the question 'output by month', you use the Excel file. For a simple machine list, you use CSV. For data updated every day, you use SQL.",
    steps: [
      "Open the course data folder and list the files: Production_Jul.xlsx, Machine.csv, Product.xlsx.",
      "In a notes cell, record the file type, the estimated number of rows, and whether the data is updated regularly.",
    ],
    practice: [
      {
        question: "Which source is the best choice for daily data from a production system?",
        hint: "Large data that changes all the time is usually stored in a database.",
        solution: "SQL (a relational database), because Power BI can connect to it directly and refresh on a schedule.",
      },
    ],
    quiz: [
      {
        question: "How does CSV differ from Excel?",
        options: ["CSV has several sheets", "CSV is plain text with no formulas or sheets", "CSV cannot be opened", "CSV is always larger"],
        answer: 1,
        explanation: "CSV is plain text, where each line is one record; it has no sheets or formulas.",
      },
      {
        question: "What can an Excel file contain that a CSV file cannot?",
        options: ["Data rows", "Several sheets and formulas", "Column headings", "Commas"],
        answer: 1,
        explanation: "Excel can contain several sheets, formulas and formatting; CSV only has text and separators.",
      },
      {
        question: "Which source is suitable for large data that is updated constantly?",
        options: ["A Word file", "An SQL database", "A screenshot", "Handwritten notes"],
        answer: 1,
        explanation: "An SQL database handles large data and can be updated continuously.",
      },
      {
        question: "When Power BI reads an Excel file, what is the unit it reads?",
        options: ["Individual cells", "Each sheet, which becomes one table", "Each colour", "Each formula"],
        answer: 1,
        explanation: "Power BI reads each sheet (or table) as a data table.",
      },
    ],
    summary: [
      "Excel: several sheets, suitable for small to medium files.",
      "CSV: plain text, lightweight, easy to share.",
      "SQL: large data, frequent updates, direct connection.",
    ],
  },
  "2.2": {
    title: "Importing data from Excel",
    objectives: [
      "Import Production_Jul.xlsx into Power BI Desktop.",
      "Select the correct sheet and recognise the loaded tables.",
    ],
    concept: [
      "When you choose Get data → Excel workbook, Power BI opens the Navigator dialog. The Navigator lists the sheets and tables in the file. You tick the sheet you need and click Load or Transform data.",
      "Load brings the data into the model straight away. Transform data opens Power Query so you can clean the data before loading. In this module you choose Load to get familiar with the process; Module 3 uses Transform data.",
    ],
    example:
      "You import Production_Jul.xlsx. The Navigator shows the sheet 'Production'. You tick this sheet and choose Transform data to prepare for Module 3. The file has about 1,650 production rows for July, including some blank rows that you will remove later.",
    steps: [
      "In Power BI Desktop, go to Home → Get data → Excel workbook.",
      "Choose Production_Jul.xlsx from the course data folder.",
      "In the Navigator, tick the Production sheet. Check the preview to see the columns: Record ID, Date, Shift, Line, Machine ID, Product Name, Actual Qty, NG Qty.",
      "Click Transform data to open Power Query. Note the number of rows in the preview.",
      "Click Close & Apply to return to Power BI Desktop.",
    ],
    practice: [
      {
        question: "What is the sheet name and the number of columns in Production_Jul.xlsx?",
        hint: "Look at the preview in the Navigator.",
        solution: "The sheet 'Production' with 8 columns: Record ID, Date, Shift, Line, Machine ID, Product Name, Actual Qty, NG Qty.",
      },
    ],
    quiz: [
      {
        question: "Which dialog lists the sheets for you to choose when importing Excel?",
        options: ["Navigator", "Visualizations", "Filters", "Slicer"],
        answer: 0,
        explanation: "The Navigator lists the sheets and tables in the file so you can choose.",
      },
      {
        question: "How do Load and Transform data differ?",
        options: [
          "Load opens Power Query; Transform data loads immediately",
          "Load loads the data immediately; Transform data opens Power Query to clean it first",
          "There is no difference",
          "Load deletes the data",
        ],
        answer: 1,
        explanation: "Transform data opens Power Query so you can transform the data before loading it.",
      },
      {
        question: "After making changes in Power Query, which button applies them?",
        options: ["Close & Apply", "Delete", "Print", "Share"],
        answer: 0,
        explanation: "Close & Apply closes Power Query and applies the changes to the model.",
      },
      {
        question: "How many columns does Production_Jul.xlsx have?",
        options: ["3", "5", "8", "12"],
        answer: 2,
        explanation: "The Production sheet has 8 columns, as listed above.",
      },
    ],
    summary: [
      "Get data → Excel workbook, then choose the correct sheet in the Navigator.",
      "Use Transform data to clean before loading; use Load to load immediately.",
    ],
  },
  "2.3": {
    title: "Importing data from CSV",
    objectives: [
      "Import the Machine.csv file.",
      "Check the delimiter and column headings when importing CSV.",
    ],
    concept: [
      "For CSV, Power BI needs to know the delimiter (usually a comma) and the encoding (UTF-8 to display Vietnamese characters correctly). The preview dialog shows how Power BI has interpreted the file.",
      "If the first row is a heading, Power BI uses it as the column names. If it is not, you must turn this option on or off so the data is read correctly.",
    ],
    example:
      "Machine.csv lists 30 machines with the columns Machine ID, Line, Station, Machine Type. When importing, you check that the header row became the column names and that each machine is split into the right columns.",
    steps: [
      "Go to Home → Get data → Text/CSV.",
      "Choose Machine.csv. Check that the delimiter is Comma and the encoding is UTF-8.",
      "Look at the preview: the first row must be the column names, not data.",
      "Click Load.",
    ],
    practice: [
      {
        question: "How many machines are in Machine.csv, and what are the columns?",
        hint: "Look at the preview table after importing.",
        solution: "30 machines with the columns Machine ID, Line, Station, Machine Type.",
      },
    ],
    quiz: [
      {
        question: "What is the usual delimiter in a CSV file?",
        options: ["Always a semicolon", "A comma", "A forward slash", "A required space"],
        answer: 1,
        explanation: "CSV usually uses commas, but some systems use semicolons, so check when importing.",
      },
      {
        question: "Why is UTF-8 encoding important?",
        options: ["To make the file smaller", "To display Vietnamese characters correctly", "To make it faster", "To delete blank rows"],
        answer: 1,
        explanation: "UTF-8 keeps Vietnamese diacritics correct when the file is read.",
      },
      {
        question: "If the first row of a CSV is data, what should you do?",
        options: ["Skip the file", "Turn off the option that uses the first row as headings", "Rename the file", "Delete the first row"],
        answer: 1,
        explanation: "When there are no headings, you turn the option off so the first row is read as data.",
      },
      {
        question: "Which columns does Machine.csv have?",
        options: [
          "Date, Shift, Qty",
          "Machine ID, Line, Station, Machine Type",
          "Product Name, Price",
          "Plan Qty, Defect Type",
        ],
        answer: 1,
        explanation: "Machine.csv has four columns: Machine ID, Line, Station, Machine Type.",
      },
    ],
    summary: [
      "Text/CSV: check the delimiter, UTF-8 encoding and the header row.",
      "Check the preview before Load to avoid misaligned columns.",
    ],
  },
  "2.4": {
    title: "Data types",
    objectives: [
      "Recognise the types Text, Whole number, Decimal number and Date.",
      "Change the data type of a column so calculations are correct.",
    ],
    concept: [
      "Every column has a data type. Numbers must be Whole number or Decimal to be summed. Dates must be Date to be compared over time. Words are Text.",
      "If a numeric column is read as Text, Power BI cannot add it up. The icon next to the column name shows its current type.",
      "Dates written as text, such as '01/07/2026', are often read incorrectly. You will convert them to Date in Module 3 with Power Query.",
    ],
    example:
      "In Production_Jul.xlsx, the Actual Qty column must be Whole number so that total output can be calculated. If Power BI reads it as Text, the chart will count rows instead of adding up the numbers.",
    steps: [
      "Open Table view or Transform data.",
      "Select the Actual Qty column. On the Column tools tab (or Home in Power Query), look at the Data type setting.",
      "If it is not Whole number, change it to Whole number.",
      "Do the same for NG Qty. For the Date column, make a note to handle it in Module 3.",
    ],
    practice: [
      {
        question: "Which columns in Production_Jul.xlsx must be Whole number, and why?",
        hint: "Which columns are added up to calculate output?",
        solution: "Actual Qty and NG Qty, because they must be summed to calculate total output and total NG.",
      },
    ],
    quiz: [
      {
        question: "Which data type does a numeric column need in order to be summed?",
        options: ["Text", "Whole number or Decimal number", "Date", "Boolean"],
        answer: 1,
        explanation: "Whole or decimal numbers can be summed.",
      },
      {
        question: "What data type should a Date column have?",
        options: ["Text", "Date", "Whole number", "Binary"],
        answer: 1,
        explanation: "The Date type allows comparison and filtering by time.",
      },
      {
        question: "Why is a numeric column read as Text a problem?",
        options: ["Because the file is bigger", "Because it cannot be summed, so the chart will be wrong", "Because it cannot be displayed", "It is not a problem"],
        answer: 1,
        explanation: "Text cannot be added up, so the results will be wrong.",
      },
      {
        question: "What does the icon next to a column name show?",
        options: ["The colour of the column", "The current data type", "The number of rows", "The creation date"],
        answer: 1,
        explanation: "The icon shows the data type of the column.",
      },
    ],
    summary: [
      "Numbers: Whole number or Decimal so they can be summed.",
      "Dates: Date so you can filter and compare over time.",
      "Check data types after every import.",
    ],
  },
};
