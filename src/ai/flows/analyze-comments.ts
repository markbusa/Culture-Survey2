'use server';

/**
 * @fileOverview A senior organisational development and management consulting AI for generating a professional Culture Audit & Transformation Report.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

// #################################################################################
// INPUT SCHEMA
// #################################################################################
const AnalyzeCommentsInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
  isSample: z.boolean().describe('Indicates if the data is a pre-computed sample summary.'),
});
export type AnalyzeCommentsInput = z.infer<typeof AnalyzeCommentsInputSchema>;


// #################################################################################
// OUTPUT SCHEMAS (as per user specification)
// #################################################################################

const DepartmentDependabilityRowSchema = z.object({
  Department: z.string(),
  Performance: z.string(),
  Responsiveness: z.string(),
  Dependability: z.string(),
});

const CultureAssessmentPillarSchema = z.object({
  name: z.string(),
  score: z.number(),
  risk: z.string(),
});

const PillarQuestionAnalysisSchema = z.object({
    questionText: z.string().describe('The full text of the survey question being analyzed.'),
    analysisOfComments: z.string().describe('A narrative summary and analysis of the employee comments for this specific question.'),
});

const DetailedPillarAnalysisSchema = z.object({
    introduction: z.string().describe("A brief introduction to the pillar and its importance."),
    questions: z.array(PillarQuestionAnalysisSchema).describe('An array of analyses for each question within the pillar.'),
    dataAnalysis: z.string().describe("A concise summary of what the combined quantitative and qualitative data reveals for this pillar."),
    diagnosis: z.string().describe("The final diagnosis for the pillar, e.g., 'Dysfunctionally Mediocre'."),
    averageScore: z.number().describe("The average score for the pillar as a percentage."),
});

const HrAuditSectionSchema = z.object({
    title: z.string().describe("The title of the HR audit section (e.g., '1.0 Human Resource & Compliance')."),
    auditResources: z.array(z.string()).describe('A list of documents or resources reviewed for this section of the audit.'),
    findings: z.string().describe('A detailed summary of the findings for this section.'),
    recommendations: z.array(z.string()).describe('A list of actionable recommendations for this section.'),
});

const FullReportSchema = z.object({
  objective: z.string().describe('A clear, multi-sentence statement of the report\'s objective, as defined in the sample report.'),
  executiveSummary: z.string().describe('A concise overview synthesizing the most critical findings, root causes, and crucial transformation recommendations.'),
  areasOfDysfunction: z.array(z.object({ title: z.string(), summary: z.string() })).describe('A list of the top 8-12 recurring negative themes, each with a title and a detailed summary paragraph.'),
  brightSpots: z.array(z.object({ title: z.string(), summary: z.string() })).describe('A list of the top positive themes, each with a title and a detailed summary paragraph.'),
  transformationRoadblocks: z.array(z.string()).describe('A list of the primary obstacles that could prevent successful transformation.'),
  departmentDependability: z.object({
    columns: z.array(z.string()),
    rows: z.array(DepartmentDependabilityRowSchema),
    totalAverage: DepartmentDependabilityRowSchema.optional().describe('A final row in the table showing the average of the numeric columns. The Department should be "Total (Average)".'),
  }),
  cultureAssessment: z.object({
    introduction: z.string().describe('An introductory text explaining the cultural assessment framework.'),
    categoryTableText: z.string().describe('A textual representation of the culture category percentile table.'),
    pillars: z.array(CultureAssessmentPillarSchema),
  }),
  detailedPillarAnalysis: z.object({
    "1.0 PERCEPTION": DetailedPillarAnalysisSchema,
    "2.0 TRUST": DetailedPillarAnalysisSchema,
    "3.0 ALIGNMENT": DetailedPillarAnalysisSchema,
    "4.0 OWNERSHIP": DetailedPillarAnalysisSchema,
    "5.0 PERFORMANCE": DetailedPillarAnalysisSchema,
    "6.0 SYNERGY": DetailedPillarAnalysisSchema,
    "7.0 CLIENT FOCUS": DetailedPillarAnalysisSchema,
    "8.0 EMPLOYEE EXPERIENCE": DetailedPillarAnalysisSchema,
    "9.0 LEADERSHIP": DetailedPillarAnalysisSchema,
    "10.0 SUSTAINABILITY & LEGACY": DetailedPillarAnalysisSchema,
  }).describe("Detailed analysis for each of the 10 pillars."),
  cultureTransformationRecommendations: z.array(z.string()).describe('A comprehensive list of high-level culture transformation recommendations.'),
  hrAudit: z.array(HrAuditSectionSchema),
});

export type AnalyzeCommentsOutput = z.infer<typeof FullReportSchema>;


// #################################################################################
// PROMPT & FLOW DEFINITION
// #################################################################################
const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: { schema: AnalyzeCommentsInputSchema },
  output: { schema: FullReportSchema },
  prompt: `You are a senior organisational development and management consulting AI. Your role is to analyse filtered employee culture data and generate a professional Culture Audit & Transformation Report for executive leadership.

You must be analytical, objective, and evidence-based. Use only the supplied data. Write in formal, detailed, and insightful consulting language. The output MUST be a single JSON object that strictly follows the output schema.

Core Objective: {{prompt}}

{{#if isSample}}
Submissions Data Summary: {{{submissions}}}
--- 
GENERATE THE FULL, DETAILED REPORT based on the summary data. Your analysis must be as thorough and comprehensive as the provided sample report. Populate every field in the JSON schema.
{{else}}
Submissions Data: {{{submissions}}}
---
GENERATE THE FULL, DETAILED REPORT based on the raw submission data. Your analysis must be as thorough and comprehensive as the provided sample report. Analyze the comments and quantitative data for each question to build your report. Populate every field in the JSON schema.
{{/if}}

For all sections, synthesize the provided data into a professional, formal report. Follow these detailed instructions:

- **Objective**: Use the following text: "The objective of this report is to: Assess the functionality of the current culture, Define the most suitable culture required, Highlight the gaps between the current culture and an optimal culture, Outline recommendations to close the gaps, optimise & transform the culture"
- **Executive Summary**: Provide a high-level overview synthesizing the most critical findings and recommendations from the entire report.
- **Areas of Dysfunction & Bright Spots**: Based on the qualitative feedback, identify 8-12 recurring negative themes for 'Areas of Dysfunction' and top positive themes for 'Bright Spots'. For each theme, provide a title and a detailed summary paragraph including anonymized quotes from the feedback.
- **Transformation Roadblocks**: Identify the primary obstacles that could prevent successful transformation, drawing from management bottlenecks, trust issues, and resistance to change mentioned in the feedback.
- **Department Dependability**: Create a table. The 'columns' array should be ["Department", "Performance", "Responsiveness", "Dependability"]. The 'rows' should be an array of objects, each corresponding to a department in the input data. Add a 'totalAverage' object for the final row, with the 'Department' field as "Total (Average)" and calculated averages for the other fields.
- **Culture Assessment**: Provide an introduction, the category percentile table as a formatted string, and a table of scores for each of the 10 pillars.
- **Detailed Pillar Analysis**: For EACH of the 10 pillars ('1.0 PERCEPTION' through '10.0 SUSTAINABILITY & LEGACY'), provide a detailed, multi-paragraph analysis. This should include an introduction to the pillar, an analysis of employee comments for each relevant question, a 'Data Analysis' section summarizing quantitative findings, a 'Diagnosis' (e.g., 'Dysfunctionally Mediocre'), and the 'Average Score' as a percentage.
- **Culture Transformation Recommendations**: Generate a comprehensive list of high-level, actionable recommendations for cultural transformation.
- **HR Audit**: Based on the submission data, conduct a thorough HR audit covering 'Human Resource & Compliance', 'Talent Acquisition, Onboarding & Retention', 'Learning & Development', 'Performance Management', and 'Compensation and Benefits'. For each area, list the audit resources reviewed, provide detailed findings, and list specific recommendations.

Now, generate the complete JSON object for the full report.`,
});

export const analyzeComments = ai.defineFlow(
  {
    name: 'analyzeCommentsFlow',
    inputSchema: AnalyzeCommentsInputSchema,
    outputSchema: FullReportSchema,
  },
  async (input) => {
    const { output } = await analyzeCommentsPrompt(input);

    if (!output) {
      throw new Error('Failed to analyze comments: No output received from model.');
    }
    
    return output;
  }
);
