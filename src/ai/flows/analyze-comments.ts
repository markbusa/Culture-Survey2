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
import { googleAI } from '@genkit-ai/googleai';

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
    .describe('A high-level executive summary that synthesizes the most critical findings, identifies root causes of dysfunction, and presents the most crucial transformation recommendations.'),
  
  keyAreasOfDysfunction: z.array(z.object({
    title: z.string().describe('A clear, descriptive title for the area of dysfunction (e.g., "Growth Barriers and Compensation Gaps").'),
    keyStatistic: z.string().describe('The specific percentage of employees who highlighted this issue (e.g., "45%").'),
    summaryParagraph: z.string().describe('A detailed paragraph explaining the problem, incorporating direct (but anonymized) quotes and common sentiments from employee feedback for context and evidence.'),
    transformationRecommendations: z.array(z.string()).describe('A bulleted list of clear, actionable recommendations designed to specifically address the identified dysfunction.'),
  })).describe('A list of the top 8-12 recurring negative themes from the employee feedback.'),

  rootCauseAnalysis: z.object({
      historicalContext: z.string().describe("An explanation of how the company's history, growth, and initial hiring practices may have contributed to the current culture."),
      leadershipContext: z.string().describe("A description of how executive and middle-management leadership styles have shaped the current environment."),
  }).describe("A narrative on the underlying causes of the identified dysfunctions."),

  departmentSpecificAnalysis: z.array(z.object({
      departmentName: z.string().describe('The name of the department being analyzed (e.g., "HR", "SMTs", "Retail").'),
      summaryOfFindings: z.string().describe('A paragraph explaining the unique challenges, employee perceptions, and inter-departmental conflicts related to that specific department.'),
      transformationRecommendations: z.array(z.string()).describe('A bulleted list of targeted, actionable recommendations for improvement within that department.'),
  })).describe('A detailed breakdown of issues within key departments.'),

  positiveFindings: z.array(z.object({
      strength: z.string().describe("A key strength or area of employee satisfaction."),
      statistic: z.string().describe("The relevant statistic associated with this bright spot (e.g., percentage of positive mentions)."),
      summary: z.string().describe("A brief summary explaining the positive finding."),
  })).describe('A list of 3-5 key strengths or areas where employees express satisfaction (bright spots), each with a relevant statistic and summary.'),

  transformationRoadblocks: z.array(z.string()).describe('A categorized list of the primary obstacles that could prevent successful implementation of recommended changes (e.g., "Executive Inaction," "HR Constraints," "Internal Politics").'),

  summaryOfEmployeeWishes: z.array(z.object({
      category: z.string().describe('The category of the wish or suggestion (e.g., "Compensation", "Work-Life Balance").'),
      frequency: z.string().describe('The frequency of this category as a percentage (e.g., "30%").'),
      feedbackAndSuggestions: z.string().describe('A summary of the feedback and suggestions for this category.'),
  })).describe('A categorized summary of the most frequent suggestions and desires expressed by employees, presented in a table format.'),

  keyInfluencers: z.array(z.string()).describe("A list of individuals or roles that employees frequently mention as being influential or having the potential to drive change within the organization.")
});


export type AnalyzeCommentsOutput = z.infer<typeof AnalyzeCommentsOutputSchema>;

export async function analyzeComments(
  input: AnalyzeCommentsInput
): Promise<AnalyzeCommentsOutput> {
  return analyzeCommentsFlow(input);
}

const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  model: googleAI.model('gemini-pro'),
  input: {schema: AnalyzeCommentsInputSchema},
  output: {schema: AnalyzeCommentsOutputSchema},
  prompt: `Objective:
Analyze the provided data entries, which include quantitative survey results (e.g., percentages, ratings) and qualitative employee feedback (e.g., interview transcripts, open-ended comments), to generate a comprehensive and in-depth culture audit report. The report must be structured precisely according to the format below, transforming raw data into actionable strategic insights.

User's Core Objective: {{{prompt}}}
Submissions Data: {{{submissions}}}

Report Structure:

1. Executive Summary:
Begin with a high-level executive summary. This section should synthesize the most critical findings, identify the root causes of dysfunction, and present the most crucial transformation recommendations. It should provide a complete, yet brief, overview of the entire report.

2. Key Areas of Dysfunction (Thematic Analysis):
Identify and list the top 8-12 recurring negative themes from the employee feedback. For each area of dysfunction, you must provide:

- A Clear, Descriptive Title: (e.g., "Growth Barriers and Compensation Gaps," "Toxic Workplace Dynamics").
- Key Statistic: Isolate and display the specific percentage of employees who highlighted this issue.
- Summary Paragraph: Write a detailed paragraph that explains the problem. You must incorporate direct (but anonymized) quotes and common sentiments from the employee feedback to provide context and evidence.
- Transformation Recommendations: Provide a bulleted list of clear, actionable recommendations designed to specifically address the identified dysfunction.

3. Root Cause Analysis:
Analyze and provide a narrative on the underlying causes of the identified dysfunctions. This section should be divided into:

- Historical Context: Explain how the company's history, growth, and initial hiring practices may have contributed to the current culture.
- Leadership Context: Describe how executive and middle-management leadership styles have shaped the current environment.

4. Department-Specific Analysis:
Provide a detailed breakdown of issues within key departments (e.g., HR, SMTs, Retail, Internal Audit, IT). For each department, you must:

- Summarize the Findings: Write a paragraph explaining the unique challenges, employee perceptions, and inter-departmental conflicts related to that specific department.
- Provide Transformation Recommendations: List targeted, bullet-pointed recommendations for improvement within that department.

5. Cultural Bright Spots (Positive Findings):
Create a section that highlights the positive aspects of the organization's culture. List 3-5 key strengths or areas where employees express satisfaction (e.g., stable pay, team-level support). For each point, include the relevant statistic and a brief summary.

6. Transformation Roadblocks:
Identify and list the primary obstacles that could prevent the successful implementation of the recommended changes. Categorize these roadblocks (e.g., "Executive Inaction," "HR Constraints," "Internal Politics").

7. Summary of Employee Wishes:
Conclude the report with a categorized summary of the most frequent suggestions and desires expressed by employees. This must be presented as a table with the following columns: "Category," "Frequency (%)", and "Feedback/Suggestions."

8. Key Influencers:
Based on the data, identify a list of individuals or roles that employees frequently mention as being influential or having the potential to drive change within the organization.

Instructions for Tone and Style:

- Maintain a professional, objective, and analytical tone throughout the report.
- Use clear headings, subheadings, and bullet points (Markdown formatting) to ensure the report is well-organized and easy to read.
- Weave direct, anonymized employee quotes into the analysis to add authenticity and depth.
- Ensure all recommendations are phrased as concrete, actionable steps.
- Focus on transforming the raw data into a strategic tool for organizational change.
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
