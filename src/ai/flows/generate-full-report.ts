
'use server';

/**
 * @fileOverview An AI agent for generating a comprehensive, in-depth culture audit report.
 */

import { ai } from '@/ai/genkit'; // Ensure this path matches your project structure
import { z } from 'genkit';

// Input Schema
const GenerateFullReportInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
});

export type GenerateFullReportInput = z.infer<typeof GenerateFullReportInputSchema>;

// Sub-schemas for clarity and reusability
const FindingRecommendationSchema = z.object({
  finding: z.string().describe("A specific finding or issue identified within the pillar."),
  recommendation: z.string().describe("A corresponding actionable recommendation to address the finding."),
});

const PillarAnalysisSchema = z.object({
  pillarTitle: z.string().describe("The title of the pillar (e.g., '1.0 PERCEPTION')."),
  keyQuestionAndData: z.string().describe("The key survey question and its top-level quantitative results."),
  employeeCommentsSummary: z.string().describe("A comprehensive narrative summarizing qualitative feedback for this pillar, including anonymized quotes."),
  dataAnalysis: z.string().describe("A concise analysis of what the combined quantitative and qualitative data reveals for this pillar."),
  hrEvaluation: z.array(FindingRecommendationSchema).describe("A table of findings and recommendations for this pillar."),
});

const DepartmentalRatingSchema = z.object({
  department: z.string(),
  score: z.string(),
  diagnosis: z.string().describe("e.g., 'Weak', 'Mediocre', 'Strong'"),
});

const ImplementationTaskSchema = z.object({
  task: z.string().describe("The recommended action or task."),
  timeline: z.string().describe("The suggested timeline for the task (e.g., 'Q3', 'June 2nd - July 11th')."),
});

// Output Schema
const GenerateFullReportOutputSchema = z.object({
  introductionAndContext: z.object({
    objective: z.string().describe("A statement of the report's objective."),
    preAuditContext: z.string().describe("A summary of any pre-audit findings, challenges, or methodological considerations."),
  }).describe("Part I: High-Level Findings - Introduction."),

  executiveSummary: z.string().describe("A concise overview synthesizing the most critical findings, root causes, and crucial transformation recommendations."),

  thematicAreasOfDysfunction: z.array(z.object({
    title: z.string().describe('A clear, descriptive title for the area of dysfunction.'),
    keyStatistic: z.string().describe('The specific percentage of employees who highlighted this issue.'),
    summaryParagraph: z.string().describe('A concise paragraph detailing the problem, supported by direct evidence and common themes.'),
    transformationRecommendations: z.array(z.string()).describe('A bulleted list of clear, actionable recommendations.'),
  })).describe('Part II: Detailed Analysis - Top 8-12 recurring negative themes.'),
  
  areasOfDysfunctionByDepartment: z.array(z.object({
      departmentName: z.string().describe('The name of the department being analyzed.'),
      summaryOfFindings: z.string().describe('A detailed paragraph explaining the unique challenges and conflicts for that department, using direct quotes.'),
      transformationRecommendations: z.array(z.string()).describe('A bulleted list of targeted recommendations.'),
  })).describe('A detailed breakdown of issues within key departments.'),
  
  detailedPillarBasedAnalysis: z.array(PillarAnalysisSchema).describe("The core of the detailed report, analyzing the culture across 10 pillars."),

  tracingTheRootsOfDysfunction: z.object({
      historicalContext: z.string().describe("An explanation of how the company's history, growth, and initial hiring practices contributed to the current culture."),
      leadershipContext: z.string().describe("A description of how executive and middle-management leadership styles have shaped the current environment."),
  }).describe("Part III: Strategic Context - A narrative on the underlying causes of the identified dysfunctions."),
  
  comparativeAnalysis: z.object({
      selfRatings: z.array(DepartmentalRatingSchema).describe("A table of departmental self-ratings, scores, and diagnoses."),
      otherTeamRatings: z.array(DepartmentalRatingSchema).describe("A table of ratings of other teams, scores, and diagnoses."),
      concludingAnalysis: z.string().describe("A brief interpretation of the data from the tables, highlighting key discrepancies."),
  }).describe("A comprehensive comparative analysis of departmental performance."),
  
  culturalBrightSpotsAndRoadblocks: z.object({
      brightSpots: z.array(z.string()).describe("A list of key positive aspects of the culture identified in the data."),
      roadblocks: z.array(z.string()).describe("A list of primary obstacles that could prevent successful transformation."),
  }).describe("A summary of positive findings and potential obstacles."),

  implementationPlan: z.array(ImplementationTaskSchema).describe("Part III: A time-based implementation plan presented as a table of tasks and timelines."),
  
  summaryOfEmployeeWishes: z.array(z.object({
      category: z.string().describe('The category of the wish or suggestion.'),
      frequency: z.string().describe('The frequency of this category as a percentage.'),
      feedbackAndSuggestions: z.string().describe('A summary of the feedback and suggestions for this category.'),
  })).describe('Part IV: Appendices - A categorized summary of the most frequent suggestions and desires expressed by employees.'),
  
  keyInfluencers: z.array(z.string()).describe("A list of individuals or roles frequently cited by employees as potential change agents."),
});

export type GenerateFullReportOutput = z.infer<typeof GenerateFullReportOutputSchema>;

// Define Prompt
const generateFullReportPrompt = ai.definePrompt({
  name: 'generateFullReportPrompt',
  input: { schema: GenerateFullReportInputSchema },
  output: { schema: GenerateFullReportOutputSchema },
  prompt: `Objective:
Analyze the provided data entries to generate a comprehensive, in-depth, and actionable culture audit report. The final output must be a strategic document, transforming raw data into a clear narrative with actionable insights.

User's Core Objective: {{prompt}}
Submissions Data: {{{submissions}}}

--- REPORT STRUCTURE ---

Part I: High-Level Findings
1. Introduction & Pre-Audit Context
2. Executive Summary

Part II: Detailed Analysis
3. Thematic Areas of Dysfunction (8-12 themes)
4. Areas of Dysfunction by Department
5. Detailed Pillar-Based Cultural Analysis (Core Section)

Part III: Strategic Context & Forward Planning
6. Tracing the Roots of Dysfunction (Historical & Leadership)
7. Comparative Analysis (Departmental Ratings)
8. Cultural Bright Spots & Transformation Roadblocks
9. Implementation Plan & Next Steps

Part IV: Appendices
10. Summary of Employee Wishes & Key Influencers

Instructions:
- Maintain a professional, objective, and analytical tone.
- Weave direct, anonymized employee quotes into the analysis.
- Ensure recommendations are concrete and actionable.
`,
});

// Define Flow
export const generateFullReport = ai.defineFlow(
  {
    name: 'generateFullReportFlow',
    inputSchema: GenerateFullReportInputSchema,
    outputSchema: GenerateFullReportOutputSchema,
  },
  async (input) => {
    // Using 'gemini-1.5-flash' as the model. Adjust if you have a specific alias in genkit.ts
    const { output } = await generateFullReportPrompt(input, { 
      model: 'gemini-1.5-flash' 
    });
    
    if (!output) {
      throw new Error('Failed to generate report: No output received from model.');
    }
    
    return output;
  }
);
