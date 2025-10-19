'use server';

/**
 * @fileOverview An AI agent for analyzing survey submissions to generate a comprehensive culture audit report.
 *
 * - analyzeComments - A function that analyzes submissions and generates the report.
 * - AnalyzeCommentsInput - The input type for the analyzeComments function.
 * - AnalyzeCommentsOutput - The return type for the analyzeComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommentsInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
});
export type AnalyzeCommentsInput = z.infer<typeof AnalyzeCommentsInputSchema>;

const AnalyzeCommentsOutputSchema = z.object({
  executiveSummary: z
    .string()
    .describe('A high-level executive summary that synthesizes the most critical findings and overarching themes from the entire report.'),
  
  keyAreasOfDysfunction: z.array(z.object({
    title: z.string().describe('A clear title for the area of dysfunction (e.g., "Growth Barriers and Compensation Gaps").'),
    keyStatistic: z.string().describe('The percentage of employees who highlighted this issue (e.g., "45%").'),
    summaryParagraph: z.string().describe('A concise paragraph detailing the problem, supported by direct evidence and common themes from the employee feedback.'),
    transformationRecommendations: z.array(z.string()).describe('A bulleted list of clear, actionable recommendations to address the specific dysfunction.'),
  })).describe('A list of the top 5-10 areas of dysfunction.'),

  departmentSpecificAnalysis: z.array(z.object({
      departmentName: z.string().describe('The name of the department being analyzed (e.g., "HR", "Retail", "IT").'),
      summaryOfFindings: z.string().describe('A paragraph explaining the unique challenges and perceptions related to that department.'),
      transformationRecommendations: z.array(z.string()).describe('A bulleted list of targeted recommendations for improvement within that department.'),
  })).describe('A detailed breakdown of issues within key departments.'),

  positiveFindings: z.array(z.string()).describe('A list of 3-5 key strengths or areas where employees express satisfaction (bright spots).'),

  transformationRoadblocks: z.array(z.string()).describe('A list of the primary obstacles that could prevent successful implementation of the recommended changes (e.g., "Executive Inaction", "HR Constraints").'),

  summaryOfEmployeeWishes: z.array(z.object({
      category: z.string().describe('The category of the wish or suggestion (e.g., "Compensation", "Work-Life Balance").'),
      frequency: z.string().describe('The frequency of this category as a percentage (e.g., "30%").'),
      feedbackAndSuggestions: z.string().describe('A summary of the feedback and suggestions for this category.'),
  })).describe('A categorized summary of the most frequent suggestions and desires expressed by employees.'),
});

export type AnalyzeCommentsOutput = z.infer<typeof AnalyzeCommentsOutputSchema>;

export async function analyzeComments(
  input: AnalyzeCommentsInput
): Promise<AnalyzeCommentsOutput> {
  return analyzeCommentsFlow(input);
}

const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: {schema: AnalyzeCommentsInputSchema},
  output: {schema: AnalyzeCommentsOutputSchema},
  prompt: `Objective:
Analyze the provided data entries, which include quantitative survey results and qualitative employee feedback, to generate a comprehensive culture audit report. The report must be structured according to the format below.

User's Core Objective: {{{prompt}}}
Submissions Data: {{{submissions}}}

Report Structure:

1. Executive Summary:
Begin with a high-level executive summary that synthesizes the most critical findings and overarching themes from the entire report.

2. Key Areas of Dysfunction:
Identify and list the top 5-10 areas of dysfunction. For each area, you must provide:

- A Clear Title: (e.g., "Growth Barriers and Compensation Gaps").
- Key Statistic: The percentage of employees who highlighted this issue.
- Summary Paragraph: A concise paragraph detailing the problem, supported by direct evidence and common themes from the employee feedback.
- Transformation Recommendations: A bulleted list of clear, actionable recommendations to address the specific dysfunction.

3. Department-Specific Analysis:
Provide a detailed breakdown of issues within key departments (e.g., HR, Retail, IT, Management). For each department, provide:

- A Summary of Findings: A paragraph explaining the unique challenges and perceptions related to that department.
- Transformation Recommendations: A bulleted list of targeted recommendations for improvement within that department.

4. Positive Findings (Bright Spots):
Create a section that highlights the positive aspects of the organization's culture. List 3-5 key strengths or areas where employees express satisfaction, such as reliable salary payments, good team-level collaboration, or pride in the brand.

5. Transformation Roadblocks:
Identify and list the primary obstacles that could prevent successful implementation of the recommended changes (e.g., Executive Inaction, HR Constraints, Resistance to Change).

6. Summary of Employee Wishes:
Conclude the report with a categorized summary of the most frequent suggestions and desires expressed by employees, presented as a table with columns for "Category," "Frequency (%)", and "Feedback/Suggestions."

Instructions for Tone and Style:

- Maintain a professional and objective tone.
- Use clear headings, subheadings, and bullet points to ensure readability.
- Directly quote or paraphrase employee feedback to add authenticity, but ensure anonymity.
- Focus on transforming data into actionable insights.
`,
});

const analyzeCommentsFlow = ai.defineFlow(
  {
    name: 'analyzeCommentsFlow',
    inputSchema: AnalyzeCommentsInputSchema,
    outputSchema: AnalyzeCommentsOutputSchema,
  },
  async input => {
    const {output} = await analyzeCommentsPrompt(input);
    return output!;
  }
);
