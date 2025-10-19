'use server';

/**
 * @fileOverview An AI agent for generating a comprehensive, in-depth culture audit report.
 *
 * - generateFullReport - A function that analyzes submissions and generates the full report.
 * - GenerateFullReportInput - The input type for the generateFullReport function.
 * - GenerateFullReportOutput - The return type for the generateFullReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const GenerateFullReportInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
});
export type GenerateFullReportInput = z.infer<typeof GenerateFullReportInputSchema>;

const FindingRecommendationSchema = z.object({
    finding: z.string().describe("A specific finding or issue identified within the pillar."),
    recommendation: z.string().describe("A corresponding actionable recommendation to address the finding."),
});

const PillarAnalysisSchema = z.object({
    pillarTitle: z.string().describe("The title of the pillar (e.g., '1.0 PERCEPTION')."),
    keyQuestionAndData: z.string().describe("The key survey question and its top-level quantitative results (e.g., 'How would you describe the culture? Healthy: 31%, Unhealthy: 23%, Well: 46%')."),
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

const GenerateFullReportOutputSchema = z.object({
  introductionAndContext: z.object({
    objective: z.string().describe("A statement of the report's objective."),
    preAuditContext: z.string().describe("A summary of any pre-audit findings, challenges, or methodological considerations that influenced the analysis."),
  }).describe("Part I: High-Level Findings - Introduction."),

  executiveSummary: z.string().describe("A concise overview synthesizing the most critical findings, root causes, and crucial transformation recommendations from the entire report."),

  thematicAreasOfDysfunction: z.array(z.object({
    title: z.string().describe('A clear, descriptive title for the area of dysfunction.'),
    keyStatistic: z.string().describe('The specific percentage of employees who highlighted this issue.'),
    summaryParagraph: z.string().describe('A concise paragraph detailing the problem, supported by direct evidence and common themes from the employee feedback.'),
    transformationRecommendations: z.array(z.string()).describe('A bulleted list of clear, actionable recommendations to address the specific dysfunction.'),
  })).describe('Part II: Detailed Analysis - Top 8-12 recurring negative themes from all employee feedback.'),
  
  areasOfDysfunctionByDepartment: z.array(z.object({
      departmentName: z.string().describe('The name of the department being analyzed.'),
      summaryOfFindings: z.string().describe('A detailed paragraph explaining the unique challenges, perceptions, and conflicts for that department, using direct quotes.'),
      transformationRecommendations: z.array(z.string()).describe('A bulleted list of targeted recommendations for improvement within that department.'),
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

export async function generateFullReport(
  input: GenerateFullReportInput
): Promise<GenerateFullReportOutput> {
  return generateFullReportFlow(input);
}

const generateFullReportPrompt = ai.definePrompt({
  name: 'generateFullReportPrompt',
  model: googleAI.model('gemini-pro'),
  input: {schema: GenerateFullReportInputSchema},
  output: {schema: GenerateFullReportOutputSchema},
  prompt: `Objective:
Analyze the provided data entries, which include quantitative survey results (e.g., percentages, ratings) and qualitative employee feedback (e.g., interview transcripts, open-ended comments), to generate a comprehensive, in-depth, and actionable culture audit report. The final output must be a strategic document, transforming raw data into a clear narrative with actionable insights, structured precisely as follows.

User's Core Objective: {{{prompt}}}
Submissions Data: {{{submissions}}}

--- REPORT STRUCTURE ---

Part I: High-Level Findings

1. Introduction & Pre-Audit Context:
   - Begin by stating the report's objective based on the user's prompt.
   - If the data provides context on the audit process itself (e.g., comments about the survey), summarize any pre-audit findings, such as initial challenges, distrust from employees, or methodological considerations that influenced the analysis.

2. Executive Summary:
   - Synthesize the most critical findings from the entire report into a concise overview.
   - Briefly identify the primary areas of dysfunction, touch upon their historical and leadership roots, and highlight the most crucial transformation recommendations.

Part II: Detailed Analysis & The Full Report

3. Thematic Areas of Dysfunction:
   - Identify the top 8-12 recurring negative themes from all employee feedback.
   - For each theme, you must provide:
     - A Clear, Descriptive Title: (e.g., "Growth Barriers and Compensation Gaps," "Toxic Workplace Dynamics").
     - Key Statistic: Isolate and display the specific percentage of employees who highlighted this issue.
     - Summary Paragraph: Write a detailed paragraph explaining the problem. Incorporate direct (but anonymized) quotes and common sentiments from the employee feedback to provide rich context and evidence.
     - Transformation Recommendations: Provide a bulleted list of clear, actionable recommendations designed to specifically address the identified dysfunction.

4. Areas of Dysfunction by Department:
   - Provide a detailed breakdown of issues within key departments (e.g., SMTs, HR, Internal Audit, Retail, IT, Operations, Marketing, Admin).
   - For each department identified in the data, you must:
     - Summarize the Findings: Write a detailed paragraph explaining the unique challenges, employee perceptions, inter-departmental conflicts, and specific dysfunctions related to that department. Use direct quotes to illustrate the points.
     - Provide Transformation Recommendations: List targeted, bullet-pointed recommendations for improvement specifically tailored to that department's issues.

5. Detailed Pillar-Based Cultural Analysis:
   - This section forms the core of the detailed report. Analyze the culture across relevant pillars found in the data (e.g., PERCEPTION, TRUST, ALIGNMENT, etc.). For each pillar:
     - Pillar Title: (e.g., 1.0 PERCEPTION, 2.0 TRUST, etc.).
     - Key Question & Data: State the key survey question related to the pillar and present the top-level quantitative results (e.g., "How would you describe the culture? Healthy: 31%, Unhealthy: 23%, Well: 46%").
     - Employee Comments Summary: Write a comprehensive narrative summarizing the qualitative feedback related to this pillar. Synthesize the various viewpoints and use anonymized quotes extensively to give voice to employee sentiment.
     - Data Analysis: Provide a concise paragraph analyzing the data. What does the mix of quantitative and qualitative feedback reveal? Highlight any significant trends or contradictions.
     - HR Evaluation / Recommendations Table: Create a two-column table with "Findings" on the left and "Recommendations" on the right, summarizing the key issues and corresponding solutions for this specific pillar.

Part III: Strategic Context & Forward Planning

6. Tracing the Roots of Dysfunction:
   - Analyze and provide a narrative on the underlying causes of the identified dysfunctions. This section must be divided into:
     - Historical Context: Explain how the company's history, growth, and initial hiring practices may have contributed to the current culture.
     - Leadership Context: Describe how executive and middle-management leadership styles have shaped the current environment.

7. Comparative Analysis:
   - If the data includes departmental ratings or benchmarks, generate a comprehensive comparative analysis, including:
     - Departmental Performance Tables: Present two tables: one for "Self-Ratings" and one for "Other Team Ratings," showing each department's score and a qualitative "Diagnosis" (e.g., "Weak," "Mediocre," "Strong").
     - Pillar-Based Comparison Table: If available, compare the organization against a benchmark using cultural "Pillars" (e.g., Perception, Trust, Alignment).
     - Concluding Analysis: Briefly interpret the data from the tables, highlighting key discrepancies.

8. Cultural Bright Spots & Transformation Roadblocks:
   - Bright Spots: List the key positive aspects of the culture identified in the data.
   - Roadblocks: Identify and list the primary obstacles that could prevent successful transformation.

9. Implementation Plan & Next Steps:
   - Create a time-based implementation plan. This must be presented as a table with two columns: "Tasks" (the recommended actions) and "Timeline" (e.g., "June 2nd - July 11th", "Q1").

Part IV: Appendices

10. Summary of Employee Wishes & Key Influencers:
    - Employee Wishes: Present a table categorizing the most frequent employee suggestions ("Category," "Frequency (%)", "Feedback/Suggestions").
    - Key Influencers: List the individuals or roles frequently cited by employees as potential change agents.

Instructions for Tone and Style:
- Maintain a professional, objective, and analytical tone.
- Use clear headings, subheadings, and bullet points to ensure the report is well-organized.
- Weave direct, anonymized employee quotes into the analysis to add authenticity and depth.
- Ensure all recommendations are phrased as concrete, actionable steps.
- Focus on transforming the raw data into a strategic tool for organizational change.
`,
});

const generateFullReportFlow = ai.defineFlow(
  {
    name: 'generateFullReportFlow',
    inputSchema: GenerateFullReportInputSchema,
    outputSchema: GenerateFullReportOutputSchema,
  },
  async input => {
    const {output} = await generateFullReportPrompt(input);
    return output!;
  }
);
