import type { LessonText } from "../types";

/* English text for Module 3. Keys are lesson IDs. Answer indexes match module3.ts. */

export const enModule3: Record<string, LessonText> = {
  "3.1": {
    title: "Introduction to Power Query",
    objectives: [
      "Open Power Query Editor from Transform data.",
      "Understand what Applied Steps is and why each action is recorded.",
    ],
    concept: [
      "Power Query is the set of tools for cleaning and transforming data before it goes into the model. Everything you do in Power Query does not change the original file; it is recorded as steps in Applied Steps.",
      "Applied Steps is the ordered list of steps. You can click each step to see the data at that point, rename a step, or delete a wrong step. This is why Power Query is safe: you can always go back.",
    ],
    example:
      "Production_Jul.xlsx has blank rows and dates stored as text. When you open Power Query, you see the steps: Source (reads the file), Navigation (chooses the sheet), Promoted Headers (uses the first row as headings). Each step is an action you took or one that Power Query did automatically.",
    steps: [
      "In Power BI Desktop, choose Home → Transform data to open Power Query Editor.",
      "Select the Production_Jul table. In the right-hand pane, look at Applied Steps.",
      "Click each step in Applied Steps and watch the table change.",
      "Rename one step (right-click → Rename) to Load Production Jul. Click the last step again.",
    ],
    practice: [
      {
        question: "Why is it better to let Power Query record each step instead of editing each cell by hand?",
        hint: "Think about checking the work and repeating it when a new file arrives.",
        solution: "Because the steps are recorded, you can check them, change them, and apply them again when the source data is updated.",
      },
    ],
    quiz: [
      {
        question: "What is Applied Steps?",
        options: ["The ordered list of transformation steps that have been applied", "The final summary table", "The default chart", "The file password"],
        answer: 0,
        explanation: "Applied Steps records each transformation step in order.",
      },
      {
        question: "Do actions in Power Query change the original Excel file?",
        options: ["Yes, always", "No, the original file is not changed", "Only when you click Save", "Only with CSV files"],
        answer: 1,
        explanation: "Power Query does not change the original file; it only transforms the data copy inside Power BI.",
      },
      {
        question: "How do you open Power Query Editor?",
        options: ["Home → Transform data", "Insert → Text box", "View → Theme", "File → Print"],
        answer: 0,
        explanation: "Transform data on the Home tab opens Power Query Editor.",
      },
      {
        question: "What can you do with a step in Applied Steps?",
        options: ["Only view it", "View, rename, delete or go back to it", "Only delete it", "Nothing"],
        answer: 1,
        explanation: "You can click to view, rename, delete, and go back to a step.",
      },
    ],
    summary: [
      "Power Query cleans data before it goes into the model.",
      "Applied Steps records each action, so it is easy to check and change.",
    ],
  },
  "3.2": {
    title: "Removing blank rows and filtering data",
    objectives: [
      "Remove the blank rows left behind by the Excel file.",
      "Filter data by a condition, for example keep only Shift 1.",
    ],
    concept: [
      "Blank rows in Excel are still read as a row with null values. They distort the row count and must be removed.",
      "Remove Rows → Remove Blank Rows deletes the rows where every column is empty. Filter (the column filter) keeps or drops rows based on a condition.",
    ],
    example:
      "Production_Jul.xlsx has about 10 scattered blank rows. If you count rows without removing them, the total number of records will be wrong. After removing them, you have the real row count to check against.",
    steps: [
      "In Power Query, select the Production_Jul table.",
      "Go to Home → Remove Rows → Remove Blank Rows. Write down the row count before and after removal.",
      "Click the arrow on the Shift column and untick Shift 3 so that you only see Shift 1 and Shift 2.",
      "Tick it again to restore all three shifts. Click Close & Apply once you have checked everything.",
    ],
    practice: [
      {
        question: "After removing the blank rows, how many rows does Production_Jul have? (Write down your result.)",
        hint: "Check the row count in the status bar or count in Table view.",
        solution: "About 1,650 data rows (excluding the blank rows). The exact result depends on the file you downloaded.",
      },
    ],
    quiz: [
      {
        question: "Which command removes blank rows?",
        options: ["Remove Rows → Remove Blank Rows", "Close & Apply", "Rename", "Change Type"],
        answer: 0,
        explanation: "Remove Blank Rows deletes the rows where every column is empty.",
      },
      {
        question: "How are blank rows from Excel usually read when imported?",
        options: ["As the number 0", "As a row with null values", "As a row that does not exist", "As an error that stops the import"],
        answer: 1,
        explanation: "Blank rows are read as null and will still be counted if they are not removed.",
      },
      {
        question: "What is the column filter used for?",
        options: ["Changing the column colour", "Keeping or dropping rows based on a condition", "Speeding up the computer", "Renaming the table"],
        answer: 1,
        explanation: "The column filter keeps or removes rows according to the condition you choose.",
      },
      {
        question: "Why should you count rows before and after removing them?",
        options: ["To print them on paper", "To check the numbers and make sure no real data was lost", "To change the data type", "No need"],
        answer: 1,
        explanation: "Comparing row counts confirms that only the blank rows were removed.",
      },
    ],
    summary: [
      "Remove Blank Rows deletes empty rows; count rows before and after to check.",
      "Filter keeps or drops rows based on a column condition.",
    ],
  },
  "3.3": {
    title: "Renaming and transforming columns",
    objectives: [
      "Rename columns and standardise text (trim spaces, capitalise each word).",
      "Split and merge columns using a delimiter.",
    ],
    concept: [
      "Clear column names make reports and measures easier to read. Rename a column with right-click → Rename, or double-click the column heading.",
      "Standardising text: Transform → Format → Trim removes leading and trailing spaces; Capitalize Each Word capitalises the first letter of every word. Double spaces inside the text are handled with Replace Values.",
      "Split Column by Delimiter splits one column into several columns based on a separator. Merge Columns combines several columns into one.",
    ],
    example:
      "The Product Name column in the files contains values such as 'bearing housing a', 'BEARING HOUSING A' and 'Bearing  Housing A ' (with extra spaces). After Trim, Capitalize Each Word and Replace Values, all three become 'Bearing Housing A'.",
    steps: [
      "In Power Query, select the Product Name column. Go to Transform → Format → Trim.",
      "Keep the same column selected and go to Transform → Format → Capitalize Each Word.",
      "Choose Transform → Replace Values. Find two consecutive spaces (\"  \") and replace them with one space (\" \"). Click OK.",
      "Select the Date column (currently text in dd/mm/yyyy format). Go to Transform → Data type → Date → Using locale, and choose English (United Kingdom) so that the day is read before the month. Check that there are no error rows left.",
      "Rename the Product Name column to Product Name (Clean) to tell it apart from the Product table. Review the other column names and rename any that are not clear.",
    ],
    practice: [
      {
        question: "Write down three steps to standardise the Product Name column.",
        hint: "One step trims spaces, one capitalises, one replaces double spaces.",
        solution: "Trim; Capitalize Each Word; Replace Values (\"  \" with \" \").",
      },
    ],
    quiz: [
      {
        question: "What does Trim do?",
        options: ["Cuts down the number of rows", "Removes leading and trailing spaces", "Changes the number type", "Deletes a column"],
        answer: 1,
        explanation: "Trim removes extra spaces at the start and end of text.",
      },
      {
        question: "Which tool handles two consecutive spaces in the middle of text?",
        options: ["Trim", "Replace Values", "Remove Rows", "Merge"],
        answer: 1,
        explanation: "Trim does not handle spaces in the middle of the text; Replace Values can.",
      },
      {
        question: "What is Split Column by Delimiter used for?",
        options: ["Splitting one column into several columns based on a separator", "Joining two tables", "Removing blank rows", "Changing a date type"],
        answer: 0,
        explanation: "Split Column splits a column at a separator character, for example a hyphen.",
      },
      {
        question: "What do the values 'bearing housing a', 'BEARING HOUSING A' and 'Bearing  Housing A ' become after standardisation?",
        options: ["Three different products", "All 'Bearing Housing A'", "All deleted", "All turned into numbers"],
        answer: 1,
        explanation: "Standardisation gives all three the same name, so they are grouped correctly.",
      },
    ],
    summary: [
      "Clear column names make reports easier for users to read.",
      "Trim, Capitalize Each Word and Replace Values standardise text.",
      "Split and Merge separate and combine columns.",
    ],
  },
  "3.4": {
    title: "Handling missing data and errors",
    objectives: [
      "Recognise null values and error values in a column.",
      "Handle nulls by a rule: replace the value, or keep it and add a flag.",
    ],
    concept: [
      "Null is an empty cell. An error appears when a conversion fails, for example when the text 'abc' is converted to a number.",
      "For nulls, you can use Replace Values (replace with a value), or keep them and add a flag column to show them. The rule must be written down before you apply it, so the result can be explained.",
      "Replace Errors replaces error values with a fixed value, for example 0.",
    ],
    example:
      "Some production rows have a blank Machine ID (about 2%). The rule for this exercise: replace blank Machine IDs with 'UNKNOWN' so that no output rows are lost, and add a flag column to show how many rows need checking again.",
    steps: [
      "Select the Machine ID column. Go to Transform → Replace Values. Leave the value to find empty (null), and replace it with UNKNOWN.",
      "Add a flag column: Add Column → Conditional Column. If Machine ID equals UNKNOWN, output 'Needs check', otherwise output 'OK'.",
      "Count the 'Needs check' rows by filtering the flag column. Write down this number.",
      "Select the Actual Qty column. If there are errors, go to Home → Remove Errors or Replace Errors and replace them with 0.",
    ],
    practice: [
      {
        question: "Why should you not simply delete the rows with a blank Machine ID?",
        hint: "Think about whether the output in those rows is still real.",
        solution: "Because deleting them changes the total output; it is better to keep the rows, mark them UNKNOWN and flag them for checking.",
      },
    ],
    quiz: [
      {
        question: "What does null mean?",
        options: ["The number 0", "An empty cell or a value that does not exist", "A file error", "Today's date"],
        answer: 1,
        explanation: "Null is a cell with no value.",
      },
      {
        question: "When do errors usually appear?",
        options: ["When a type conversion fails", "When the file is saved", "When a table is named", "When a colour is changed"],
        answer: 0,
        explanation: "An error appears when a conversion does not succeed, for example text converted to a number.",
      },
      {
        question: "Why should you set a rule before handling nulls?",
        options: ["To make the file look nicer", "So the results are consistent and can be explained", "To make it faster", "No need"],
        answer: 1,
        explanation: "A clear rule keeps the results consistent and lets the report be explained.",
      },
      {
        question: "What does Replace Errors do?",
        options: ["Deletes the column", "Replaces error values with a fixed value", "Renames the table", "Merges tables"],
        answer: 1,
        explanation: "Replace Errors replaces error values with a value you choose, for example 0.",
      },
    ],
    summary: [
      "Null: replace by a rule, or keep it and add a flag.",
      "Errors: use Replace Errors or Remove Errors.",
      "Always write down the rule and count the rows affected.",
    ],
  },
  "3.5": {
    title: "Append and Merge: combining tables",
    objectives: [
      "Combine three monthly files into one table with Append.",
      "Bring Product ID and Category in from the Product table with Merge.",
    ],
    concept: [
      "Append stacks tables with the same column structure into one longer table. Use it when data is split by month or by file.",
      "Merge joins two tables on a common column (a key), similar to VLOOKUP but easier to see. The Left Outer join kind keeps all rows from the left table and adds information from the right table where there is a match.",
    ],
    example:
      "NOVA has three files: Production_Jul, Production_Aug and Production_Sep. Append combines the three files into Production_All. Then you Merge with Product.xlsx on Product Name (standardised in lesson 3.3) to get Product ID and Category.",
    steps: [
      "In Power Query, go to Home → Combine → Append Queries → Append Queries as New. Choose Production_Jul as the main table, and add Production_Aug and Production_Sep. Name the result Production_All.",
      "Check the row count of Production_All against the total of the three files (excluding the blank rows you removed).",
      "Select the Production_All table. Go to Home → Merge Queries. Choose the Product table, select the Product Name column in both tables, and set Join kind to Left Outer.",
      "Click OK, then click the arrow on the Product column and tick Product ID and Category. Untick Use original column name as prefix.",
      "Name the final table Production_Cleaned. Click Close & Apply.",
    ],
    practice: [
      {
        question: "Why do you need to standardise Product Name before the Merge?",
        hint: "What happens during a Merge if the names do not match character for character?",
        solution: "Because a Merge only matches when the names are identical; unstandardised names do not match, so Product ID and Category are left blank.",
      },
    ],
    quiz: [
      {
        question: "What is Append used for?",
        options: ["Stacking tables with the same structure into one longer table", "Splitting one column", "Removing blank rows", "Changing a number type"],
        answer: 0,
        explanation: "Append stacks tables with the same structure vertically.",
      },
      {
        question: "How does Merge differ from Append?",
        options: ["Merge stacks tables vertically", "Merge joins tables on a key column and brings in columns from another table", "There is no difference", "Merge only works with CSV"],
        answer: 1,
        explanation: "Merge combines two tables by a key; Append stacks the rows.",
      },
      {
        question: "Which rows does the Left Outer join kind keep?",
        options: ["Only the rows that match in both tables", "All rows from the left table", "Only rows from the right table", "No rows"],
        answer: 1,
        explanation: "Left Outer keeps every row from the left table and adds data where there is a match.",
      },
      {
        question: "After appending three monthly files, what should the row count be?",
        options: ["Equal to the largest file", "Equal to the total rows of the three files (after removing blank rows)", "Always 0", "Always 100"],
        answer: 1,
        explanation: "Append adds the rows together, so the total must match the sum of the files.",
      },
    ],
    summary: [
      "Append stacks tables with the same structure vertically.",
      "Merge (Left Outer) brings in Product ID and Category using the standardised name.",
      "The final result is the Production_Cleaned table.",
    ],
  },
};
