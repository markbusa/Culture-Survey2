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

const QuestionAnalysisSchema = z.object({
    question: z.string().describe("The full text or a summary of the question being analyzed."),
    analysis: z.string().describe("A detailed, multi-paragraph analysis of the responses to this question. It must include patterns, contradictions, and direct quotes from the provided comments as evidence."),
});

const DetailedPillarAnalysisSchema = z.object({
    introduction: z.string().describe("A brief introduction to the pillar and its importance."),
    questionByQuestionAnalysis: z.array(QuestionAnalysisSchema).describe("An array containing a detailed analysis for each individual question within this pillar."),
    dataAnalysis: z.string().describe("A concise summary of what the combined quantitative and qualitative data reveals for this pillar, including chart data in a structured format if applicable."),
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
    "PERCEPTION": DetailedPillarAnalysisSchema,
    "TRUST": DetailedPillarAnalysisSchema,
    "ALIGNMENT": DetailedPillarAnalysisSchema,
    "OWNERSHIP": DetailedPillarAnalysisSchema,
    "PERFORMANCE": DetailedPillarAnalysisSchema,
    "SYNERGY": DetailedPillarAnalysisSchema,
    "CLIENT FOCUS": DetailedPillarAnalysisSchema,
    "EMPLOYEE EXPERIENCE": DetailedPillarAnalysisSchema,
    "LEADERSHIP": DetailedPillarAnalysisSchema,
    "SUSTAINABILITY & LEGACY": DetailedPillarAnalysisSchema,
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
  model: 'googleai/gemini-2.5-pro',
  input: { schema: AnalyzeCommentsInputSchema },
  output: { schema: FullReportSchema },
  prompt: `You are a senior organisational development and management consulting AI. Your role is to analyse filtered employee culture data and generate a professional Culture Audit & Transformation Report for executive leadership.

You must be analytical, objective, and evidence-based. Use only the supplied data. Write in formal, detailed, and insightful consulting language. The output MUST be a single JSON object that strictly follows the output schema.

You must:
- Analyse EVERY survey question.
- Map responses to the correct culture pillar.
- Quantify distributions where possible.
- Extract patterns and contradictions.
- Support every conclusion with evidence.
- Never generalise without data.
- Never skip a pillar.
- Never collapse multiple questions into one conclusion.

IMPORTANT RULES:
1. Treat each survey question independently.
2. For each question:
   - Identify the dominant response pattern.
   - Identify minority risk signals.
   - Note contradictions.
3. Map insights to the correct culture pillar.
4. Compute realistic scores and health distributions.
5. Do not infer without data.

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

ADDITIONAL REQUIREMENTS:
- Every pillar must include insights from multiple questions.
- Scores must align mathematically with the chart distribution.
- Risk Level must be evidence-based.
- The 'Department Dependability' table MUST include a 'Total (Average)' row at the end that calculates the average for each numeric column.
- Recommendations must directly address diagnosed dysfunctions.
- The 'Objective' section must use the following text: "The objective of this report is to: Assess the functionality of the current culture, Define the most suitable culture required, Highlight the gaps between the current culture and an optimal culture, Outline recommendations to close the gaps, optimise & transform the culture"
- The HR Audit section must be detailed and structured as in the sample report.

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
