
'use server';

/**
 * @fileOverview An AI agent for analyzing survey submissions to generate a comprehensive culture audit report.
 */

import { ai } from '@/ai/genkit'; // Ensure this path matches your project structure
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';

// Input Schema
const AnalyzeCommentsInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
});

export type AnalyzeCommentsInput = z.infer<typeof AnalyzeCommentsInputSchema>;

// Output Schema
const AnalyzeCommentsOutputSchema = z.object({
  executiveSummary: z
    .string()
    .describe('A high-level executive summary synthesizing critical findings, root causes, and transformation recommendations.'),
  
  keyAreasOfDysfunction: z.array(z.object({
    title: z.string().describe('A clear, descriptive title for the area of dysfunction.'),
    keyStatistic: z.string().describe('The specific percentage of employees who highlighted this issue.'),
    summaryParagraph: z.string().describe('A detailed paragraph explaining the problem, incorporating anonymized quotes.'),
    transformationRecommendations: z.array(z.string()).describe('A bulleted list of actionable recommendations.'),
  })).describe('A list of the top 8-12 recurring negative themes from the employee feedback.'),

  rootCauseAnalysis: z.object({
      historicalContext: z.string().describe("Explanation of how history and growth contributed to the culture."),
      leadershipContext: z.string().describe("Description of how leadership styles shaped the environment."),
  }).describe("A narrative on the underlying causes of the identified dysfunctions."),

  departmentSpecificAnalysis: z.array(z.object({
      departmentName: z.string().describe('The name of the department being analyzed.'),
      summaryOfFindings: z.string().describe('Explanation of challenges, perceptions, and conflicts for the department.'),
      transformationRecommendations: z.array(z.string()).describe('Targeted recommendations for improvement.'),
  })).describe('A detailed breakdown of issues within key departments.'),

  positiveFindings: z.array(z.object({
      strength: z.string().describe("A key strength or area of employee satisfaction."),
      statistic: z.string().describe("The relevant statistic associated with this bright spot."),
      summary: z.string().describe("A brief summary explaining the positive finding."),
  })).describe('A list of 3-5 key strengths or bright spots.'),

  transformationRoadblocks: z.array(z.string()).describe('A categorized list of primary obstacles (e.g., "Executive Inaction").'),

  summaryOfEmployeeWishes: z.array(z.object({
      category: z.string().describe('The category of the wish or suggestion.'),
      frequency: z.string().describe('The frequency of this category as a percentage.'),
      feedbackAndSuggestions: z.string().describe('A summary of the feedback and suggestions.'),
  })).describe('A categorized summary of frequent suggestions.'),

  keyInfluencers: z.array(z.string()).describe("A list of individuals or roles cited as potential change agents.")
});

export type AnalyzeCommentsOutput = z.infer<typeof AnalyzeCommentsOutputSchema>;

// Define Prompt
const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: { schema: AnalyzeCommentsInputSchema },
  output: { schema: AnalyzeCommentsOutputSchema },
  prompt: `Objective:
Analyze the provided data entries to generate a comprehensive and in-depth culture audit report. 

User's Core Objective: {{prompt}}
Submissions Data: {{{submissions}}}

Report Structure:
1. Executive Summary
2. Key Areas of Dysfunction (Thematic Analysis)
3. Root Cause Analysis (Historical & Leadership)
4. Department-Specific Analysis
5. Cultural Bright Spots (Positive Findings)
6. Transformation Roadblocks
7. Summary of Employee Wishes
8. Key Influencers

Instructions for Tone and Style:
- Maintain a professional, objective, and analytical tone.
- Weave direct, anonymized employee quotes into the analysis to add authenticity.
- Ensure all recommendations are phrased as concrete, actionable steps.
`,
});

// Define Flow
export const analyzeComments = ai.defineFlow(
  {
    name: 'analyzeCommentsFlow',
    inputSchema: AnalyzeCommentsInputSchema,
    outputSchema: AnalyzeCommentsOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeCommentsPrompt(input, { model: googleAI.model('gemini-1.5-flash') });

    if (!output) {
      throw new Error('Failed to analyze comments: No output received from model.');
    }
    
    return output;
  }
);
