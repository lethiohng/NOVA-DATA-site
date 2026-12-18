import type { LessonText } from "../types";

/* English text for Module 8. Keys are lesson IDs. Answer indexes match module8.ts. */

export const enModule8: Record<string, LessonText> = {
  "8.1": {
    title: "Publishing to Power BI Service",
    objectives: [
      "Publish a report from Power BI Desktop to the Service.",
      "Understand why you need to sign in and choose a workspace.",
    ],
    concept: [
      "Publish sends the report (.pbix) and its data model to Power BI Service. You choose a workspace as the place to store it.",
      "After publishing, the report is shown in the browser. The data may need its source configured and a scheduled refresh (see lesson 8.2).",
    ],
    example:
      "You publish the NOVA Production Overview report to the workspace 'Nova Manufacturing'. The manager opens the browser, goes to the workspace and sees the report.",
    steps: [
      "In Power BI Desktop, click Home → Publish. Sign in with your Power BI account.",
      "Choose a workspace (for example 'Nova Manufacturing') and click Select.",
      "Wait for the success message, then click 'Open in Power BI' to open the report on the Service.",
    ],
    practice: [
      {
        question: "Write down the name of the workspace you chose and the report location after publishing.",
        hint: "Check the message shown after publishing.",
        solution: "The name of the workspace you chose, and the report appears in that workspace.",
      },
    ],
    quiz: [
      {
        question: "What does Publish send to Power BI Service?",
        options: ["The report and the data model", "Only images", "Only email", "Only notes"],
        answer: 0,
        explanation: "Publish uploads the report and the model to the Service.",
      },
      {
        question: "What is a workspace?",
        options: ["The place where reports are stored and managed on the Service", "A type of chart", "A data column", "A DAX table"],
        answer: 0,
        explanation: "A workspace is where reports are stored and shared on the Service.",
      },
      {
        question: "Where do you open a published report?",
        options: ["In Power BI Service in the browser", "In Notepad", "In Word", "It cannot be opened"],
        answer: 0,
        explanation: "A published report can be viewed in the Service.",
      },
      {
        question: "After publishing, does the data need refreshing?",
        options: ["Never", "It may need configuring and a scheduled refresh", "Only when the file is deleted", "Only with CSV"],
        answer: 1,
        explanation: "The source must be configured and refreshed so the data stays up to date.",
      },
    ],
    summary: [
      "Home → Publish, choose a workspace, open it on the Service.",
      "Data on the Service needs configuring and refreshing to stay current.",
    ],
  },
  "8.2": {
    title: "Sharing and workspaces",
    objectives: [
      "Understand the role of a workspace and the basic permissions.",
      "Share a report with another person in the workspace.",
    ],
    concept: [
      "A workspace has roles such as Admin, Member, Contributor and Viewer. The role decides whether a user can view, edit or manage.",
      "You can share a report with specific people, or create an app to distribute it to many people. Sharing and licensing features may require the appropriate accounts or licences.",
      "A scheduled refresh updates the data on the Service. For an Excel source stored on OneDrive or SharePoint, you need to configure sign-in for the data source.",
    ],
    example:
      "The factory manager is a Viewer in the Nova Manufacturing workspace: she can only view. The shift leader is a Contributor: he can edit content. The BI lead is an Admin: they manage the whole workspace.",
    steps: [
      "Open the workspace on the Service. Click Access (or Manage access) to see the list of users.",
      "Add a user with the Viewer role. Write down the role.",
      "If needed, turn on scheduled refresh in the dataset settings (Settings → Scheduled refresh).",
    ],
    practice: [
      {
        question: "Which role can only view reports, not edit them?",
        hint: "The role name usually contains the word 'View'.",
        solution: "Viewer.",
      },
    ],
    quiz: [
      {
        question: "What can the Viewer role do?",
        options: ["Only view", "View and edit", "Manage the workspace", "Delete the workspace"],
        answer: 0,
        explanation: "A Viewer can only view reports.",
      },
      {
        question: "What is a scheduled refresh used for?",
        options: ["Updating the data on the Service automatically", "Changing colours", "Deleting data", "Creating charts"],
        answer: 0,
        explanation: "A scheduled refresh keeps the data on the Service up to date.",
      },
      {
        question: "Why should you consider sharing features and licences?",
        options: ["Because they may require the appropriate accounts or licences", "Because there are no such features", "Because they are completely free", "No need"],
        answer: 0,
        explanation: "Some sharing and collaboration features need the right licence.",
      },
      {
        question: "What is a workspace used for?",
        options: ["Managing reports and access", "Drawing charts", "Writing DAX", "Entering raw data"],
        answer: 0,
        explanation: "A workspace brings together reports and access permissions on the Service.",
      },
    ],
    summary: [
      "The workspace role decides what a user can view and edit.",
      "A scheduled refresh keeps the data up to date.",
    ],
  },
  "8.3": {
    title: "Final project: Manufacturing Dashboard",
    objectives: [
      "Complete a Manufacturing Dashboard from raw data to a published report.",
      "Check the quality of the project against a list of criteria.",
    ],
    concept: [
      "The final project brings the whole course together: cleaning (Module 3), the star schema (Module 4), KPIs (Module 5), visualisation (Module 6), design and analysis (Module 7), and publishing (Module 8).",
      "Self-check list: the data has been cleaned and the row counts reconciled; the model has correct relationships and a Date table; all 5 KPIs are present; the dashboard has KPIs at the top and slicers for date, product and machine; there is at least one numeric conclusion.",
    ],
    example:
      "Final deliverable: the file NOVA_Manufacturing_Dashboard.pbix, published to the workspace, with a three-sentence conclusion that answers the four management questions from lesson 7.3.",
    steps: [
      "Check Production_Cleaned: the row count matches the total of the three monthly files after blank rows are removed.",
      "Check the model: every relationship is many to one, single; Dim_Date is marked as a Date table.",
      "Check the 5 KPIs: Total Production, Total Plan, Total NG, Achievement %, NG Rate.",
      "Check the Production Overview page: three Cards, one line chart, one bar chart, one Matrix, three slicers.",
      "Publish and open the report on the Service. Take a screenshot of the page to save in your portfolio.",
    ],
    practice: [
      {
        question: "List three criteria you checked and the result of each.",
        hint: "Use the self-check list in the concept section.",
        solution: "For example: row count matches (pass); relationships are many to one (pass); all 5 KPIs present (pass). Write your actual results.",
      },
    ],
    quiz: [
      {
        question: "What is the first step in the final project?",
        options: ["Check the cleaned data and the row counts", "Publish", "Change colours", "Print on paper"],
        answer: 0,
        explanation: "Clean data and reconciled row counts are the foundation for every later step.",
      },
      {
        question: "How many KPIs must a dashboard that meets the requirements have?",
        options: ["1", "3", "5", "10"],
        answer: 2,
        explanation: "The project requires 5 KPIs: Total Production, Total Plan, Total NG, Achievement % and NG Rate.",
      },
      {
        question: "Which slicers must the dashboard have?",
        options: ["Date, product, machine", "Colour, font, logo", "Author name", "None needed"],
        answer: 0,
        explanation: "The date, product and machine slicers are project requirements.",
      },
      {
        question: "Why must the project include at least one numeric conclusion?",
        options: ["To show analysis, not just visuals", "To make the file bigger", "Not needed", "To change colours"],
        answer: 0,
        explanation: "A good dashboard is not only attractive; it also answers questions with numbers.",
      },
    ],
    summary: [
      "The final project brings together all the knowledge from the course.",
      "Use the self-check list before publishing.",
    ],
  },
};
