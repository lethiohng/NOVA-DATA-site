import type { LessonText } from "../types";

/* English text for Module 7. Keys are lesson IDs. Answer indexes match module7.ts. */

export const enModule7: Record<string, LessonText> = {
  "7.1": {
    title: "Dashboard layout",
    objectives: [
      "Arrange a one-page layout: KPIs at the top, trends in the middle, detail at the bottom.",
      "Align and group visuals so the page is easy to read.",
    ],
    concept: [
      "Managers usually read from top to bottom. Place the most important KPIs at the top, the trend chart in the middle, and the detail table at the bottom.",
      "Use the grid (Snap to grid) and alignment guides so visuals line up. Too many visuals on one page make it hard for viewers to focus.",
    ],
    example:
      "NOVA's Production Overview page: the top row has three Cards (Output, Achievement %, NG Rate). The middle has a line chart of the trend by day. The bottom has a Matrix of NG Rate by Line and Month. The slicers sit in a column on the left.",
    steps: [
      "Create a new page and name it 'Production Overview'. Turn on View → Snap to grid.",
      "Place three Cards in the top row, with the same height and width.",
      "Place the line chart in the middle, spanning the full width.",
      "Place the Matrix at the bottom. Place the three slicers in the left column or the top row.",
    ],
    practice: [
      {
        question: "Why should KPIs be placed at the top?",
        hint: "Where does the reader look first?",
        solution: "Because viewers read from top to bottom, and the most important KPIs should be seen immediately.",
      },
    ],
    quiz: [
      {
        question: "Where is a suitable place for the main KPIs on a dashboard?",
        options: ["At the bottom", "At the top", "Outside the page", "In a hidden tab"],
        answer: 1,
        explanation: "KPIs should be at the top because readers see them first.",
      },
      {
        question: "What does Snap to grid help with?",
        options: ["Aligning visuals in straight lines", "Deleting data", "Changing colours", "Speeding up the computer"],
        answer: 0,
        explanation: "The grid helps visuals line up neatly.",
      },
      {
        question: "What does having too many visuals on one page cause?",
        options: ["Viewers lose focus", "The data becomes more accurate", "No effect", "KPIs increase"],
        answer: 0,
        explanation: "A crowded page makes it hard for readers to grasp the main message.",
      },
      {
        question: "What is a sensible reading order on a dashboard?",
        options: ["KPIs, trends, detail", "Detail, KPIs, trends", "Random", "Smallest table first"],
        answer: 0,
        explanation: "Move from the overview (KPIs) to trends, then to detail.",
      },
    ],
    summary: [
      "Read from top to bottom: KPIs, trends, detail.",
      "Use the grid to align visuals in straight lines.",
    ],
  },
  "7.2": {
    title: "Formatting and conditional formatting",
    objectives: [
      "Set colours and number formats for charts and Cards.",
      "Create conditional formatting that colours KPIs by status.",
    ],
    concept: [
      "Formatting should be simple and consistent: one colour palette, sensible rounding, and percentages with one decimal place.",
      "Conditional formatting changes colour based on the value. For example, Achievement % of 95% or more is green, and below 95% is red. The 95% threshold is a rule that must be stated clearly.",
    ],
    example:
      "Achievement % by Line: if it reaches 95% or more, the cell is green; from 90% up to 95%, yellow; below 90%, red. The manager can see at a glance which line needs attention.",
    steps: [
      "Select the Achievement % Card. Go to Format → Data label and set the percentage format with one decimal place.",
      "Select the NG Rate Matrix. Click the arrow on the values field → Conditional formatting → Background color.",
      "Set the rule: if NG Rate is greater than or equal to 3%, fill red; if it is below 3%, fill green.",
      "Check that the colours change correctly when you change the date slicer.",
    ],
    practice: [
      {
        question: "Write the conditional formatting rule: Achievement % of 95% or more is green, below 95% is red.",
        hint: "Use the Conditional formatting dialog with a measure value.",
        solution: "If Achievement % >= 0.95, background green; if < 0.95, background red.",
      },
    ],
    quiz: [
      {
        question: "What does conditional formatting do?",
        options: ["Changes colour based on the value", "Deletes data", "Renames the table", "Sends the report"],
        answer: 0,
        explanation: "Conditional formatting changes colour according to a rule.",
      },
      {
        question: "How many decimal places should a percentage show?",
        options: ["As many as possible", "Usually one, applied consistently", "None", "Always a whole number"],
        answer: 1,
        explanation: "One consistent decimal place makes figures easy to read.",
      },
      {
        question: "How should the 95% threshold in conditional formatting be handled?",
        options: ["State the rule clearly so everyone understands it", "Hide it", "Change it every day", "No need"],
        answer: 0,
        explanation: "The rule must be stated clearly so the results can be explained.",
      },
      {
        question: "Why should you avoid using too many colours?",
        options: ["It makes the report hard to read and loses meaning", "It makes the data wrong", "It makes the file much larger", "It has no effect"],
        answer: 0,
        explanation: "Too many colours make it hard to spot the important status.",
      },
    ],
    summary: [
      "Keep formatting simple and consistent.",
      "Conditional formatting colours by status, with clear thresholds.",
    ],
  },
  "7.3": {
    title: "Business analysis from the dashboard",
    objectives: [
      "Use the dashboard to answer management questions about lines, products, months and machines.",
      "Choose which machine to prioritise for improvement based on the numbers.",
    ],
    concept: [
      "Analysis starts with a question, not a chart. Each question has a measure and a dimension to compare across.",
      "A good conclusion has three parts: the number, the comparison, and a possible cause. For example: 'The NG Rate of LINE-C is 4.2%, higher than the average of 2.8%; most defects are Porosity on machine M017.'",
    ],
    example:
      "The manager asks four questions: Which line has low output? Which product has a high NG Rate? Which month missed the plan? Which machine should be prioritised? You use a Matrix and Cards to answer each one, then summarise into three recommendations.",
    steps: [
      "Write the four questions on paper. For each one, note the measure and the dimension to compare across.",
      "On the Production Overview page, use slicers and the Matrix to answer each question.",
      "To find months that missed the plan, set the condition Achievement % less than 95%.",
      "Write a three-sentence conclusion for each question.",
    ],
    practice: [
      {
        question: "Write a three-part conclusion about the machine to prioritise for improvement (the number, the comparison, a possible cause).",
        hint: "Use the machine's NG Rate and compare it with the factory average.",
        solution: "Example: 'Machine M0xx has an NG Rate of x%, higher than the factory average of y%; most defects are Z. This machine should be checked first.' The actual result depends on your data.",
      },
    ],
    quiz: [
      {
        question: "Where does good analysis start?",
        options: ["From the business question", "From colours", "From the font", "From the file name"],
        answer: 0,
        explanation: "The question determines the measure and the comparison dimension.",
      },
      {
        question: "What parts does a good conclusion include?",
        options: ["The number, the comparison, and a possible cause", "Only the number", "Only colour", "Only the author's name"],
        answer: 0,
        explanation: "A conclusion includes a number, a comparison and a possible cause to test.",
      },
      {
        question: "How do you filter for months that missed the plan?",
        options: ["Achievement % less than 95%", "Equal to 0", "Greater than 0", "No filter"],
        answer: 0,
        explanation: "Achievement below 95% counts as missing the plan under the course rule.",
      },
      {
        question: "Why is comparison needed when concluding about a machine?",
        options: ["To know whether that machine is good or poor relative to the overall level", "To change its colour", "To delete the machine", "No need"],
        answer: 0,
        explanation: "A number only has meaning when compared with the overall level.",
      },
    ],
    summary: [
      "Start from the question, then choose the measure and the comparison.",
      "A conclusion has the number, the comparison and a possible cause to check.",
    ],
  },
};
