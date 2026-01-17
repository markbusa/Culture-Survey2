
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
  Metric: z.string(),
});

const DepartmentDependabilitySchema = z.object({
  columns: z.array(z.string()).describe("The column headers for the table."),
  rows: z.array(DepartmentDependabilityRowSchema).describe('An array of objects, where each object represents a row with department dependability metrics.'),
});

const CultureAssessmentPillarSchema = z.object({
  name: z.string(),
  score: z.number(),
  risk: z.enum(['Low', 'Medium', 'High']),
});

const CultureAssessmentSchema = z.object({
  framework: z.string().describe("A brief explanation of the cultural framework used in the assessment."),
  pillars: z.array(CultureAssessmentPillarSchema),
});

const PillarAnalysisChartDataSchema = z.object({
  label: z.string(),
  value: z.number(),
});

const PillarAnalysisChartSchema = z.object({
  type: z.enum(['donut']),
  title: z.string(),
  data: z.array(PillarAnalysisChartDataSchema),
});

const PillarAnalysisSchema = z.object({
  diagnosis: z.string().describe("A detailed text diagnosis of the findings for this specific pillar."),
  dysfunction_drivers: z.array(z.string()).describe("A bulleted list of factors driving any dysfunction in this pillar."),
  bright_spots: z.array(z.string()).describe("A bulleted list of positive aspects or strengths within this pillar."),
  risk_level: z.enum(['Low', 'Medium', 'High']).describe("The overall risk level associated with this pillar's findings."),
  score: z.number().describe("The calculated score for this pillar."),
  chart: PillarAnalysisChartSchema,
});

const OverallDiagnosisSchema = z.object({
  average_score: z.number().describe("The average score across all pillars."),
  percentile: z.string().describe("The organisation's estimated culture percentile ranking."),
  commentary: z.string().describe("A summary commentary on the overall diagnosis."),
});

const RecommendationsSchema = z.object({
  short_term: z.array(z.string()).describe("Actionable recommendations for the next 0-3 months."),
  mid_term: z.array(z.string()).describe("Actionable recommendations for the next 3-6 months."),
  long_term: z.array(z.string()).describe("Actionable recommendations for the next 6-12 months."),
});

const ImplementationRoadmapPhaseSchema = z.object({
  phase: z.string(),
  focus: z.string(),
});

const ImplementationRoadmapSchema = z.object({
  type: z.enum(['process_flow']),
  phases: z.array(ImplementationRoadmapPhaseSchema),
});

const SectionsSchema = z.object({
  objective: z.string().describe("A one-sentence summary of the report's main objective, derived from the user's prompt."),
  executive_summary: z.string().describe("A concise, high-level summary of the most critical findings and recommendations from the entire report."),
  areas_of_dysfunction: z.array(z.string()).describe("A bulleted list of the top 3-5 recurring negative themes or issues identified in the data."),
  bright_spots: z.array(z.string()).describe("A bulleted list of the top 3-5 positive themes or strengths identified in the data."),
  transformation_roadblocks: z.array(z.string()).describe("A bulleted list of the top 3-5 potential obstacles or challenges that could prevent successful culture change, based on the data."),
  department_dependability: DepartmentDependabilitySchema,
  culture_assessment: CultureAssessmentSchema,
  pillar_analysis: z.object({
    Perception: PillarAnalysisSchema,
    Trust: PillarAnalysisSchema,
    Alignment: PillarAnalysisSchema,
    'Ownership & Initiative': PillarAnalysisSchema,
    Performance: PillarAnalysisSchema,
    Synergy: PillarAnalysisSchema,
    'Client Focus': PillarAnalysisSchema,
    'Employee Experience': PillarAnalysisSchema,
    Leadership: PillarAnalysisSchema,
    Sustainability: PillarAnalysisSchema,
  }).describe("An object containing detailed analysis for each of the 10 cultural pillars. Each key is a pillar name."),
  overall_diagnosis: OverallDiagnosisSchema,
  recommendations: RecommendationsSchema,
  implementation_roadmap: ImplementationRoadmapSchema,
  conclusion: z.string().describe("A concluding paragraph that summarizes the report's key takeaways and offers a final encouraging thought for the path forward."),
});

// The AI is only responsible for generating the 'sections' object.
export type AnalyzeCommentsOutput = z.infer<typeof SectionsSchema>;


// #################################################################################
// PROMPT & FLOW DEFINITION
// #################################################################################
const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: { schema: AnalyzeCommentsInputSchema },
  // The output is just the sections, not the full report structure.
  output: { schema: SectionsSchema },
  prompt: `You are a senior organisational development and management consulting AI. Your task is to analyse employee survey data and generate the content for a professional Culture Audit & Transformation Report.

You must be analytical, objective, and evidence-based. Use only the supplied data. Write in formal consulting language. The output MUST be a single JSON object that strictly follows the output schema, representing the 'sections' of the report.

Core Objective: {{prompt}}

{{#if isSample}}
Submissions Data Summary: {{{submissions}}}

--- REPORT GENERATION INSTRUCTIONS (from Summary) ---

Based on the summary data provided, generate the content for each key in the 'sections' JSON object.

1.  **objective**: A one-sentence summary of the report's main objective, derived from the user's prompt.
2.  **executive_summary**: Synthesize the key findings from the qualitative feedback and department scores into a high-level summary.
3.  **areas_of_dysfunction**: Extract the top 3-5 recurring negative themes from the 'qualitative_feedback'.
4.  **bright_spots**: Extract the top 3-5 positive themes from the 'qualitative_feedback'.
5.  **transformation_roadblocks**: Infer potential obstacles to change based on the negative feedback.
6.  **department_dependability**: Use the 'department_scores' from the input data to populate this table. The 'Metric' column can be a calculated average or a qualitative summary.
7.  **culture_assessment**:
    -   **framework**: Provide a brief, generic explanation of a cultural framework.
    -   **pillars**: Based on the qualitative feedback, provide an estimated score (0-100) and risk level (Low, Medium, High) for each of the 10 pillars. You will need to thematically group the feedback to do this.
8.  **pillar_analysis**: Populate the 'pillar_analysis' object with an analysis for each of the 10 pillars as defined in the schema. For each pillar, provide:
    -   **diagnosis**: A detailed text diagnosis based on relevant qualitative comments.
    -   **dysfunction_drivers**: Bulleted list of factors driving dysfunction, derived from the feedback.
    -   **bright_spots**: Bulleted list of positive aspects, derived from the feedback.
    -   **risk_level** and **score**: Match the values from your 'culture_assessment' section.
    -   **chart**: For the 'Perception' pillar, use the 'culture_health' data from the 'survey_summary'. For other pillars, estimate the distribution based on the qualitative feedback you've analyzed.
9.  **overall_diagnosis**:
    -   **average_score**: The average of all pillar scores you estimated.
    -   **percentile**: Provide a qualitative percentile, e.g., "Top 50th percentile".
    -   **commentary**: A summary commentary on the overall diagnosis.
10. **recommendations**: Provide actionable short, mid, and long-term recommendations based on the 'areas_of_dysfunction' and 'transformation_roadblocks'.
11. **implementation_roadmap**: Outline the focus for each implementation phase based on the recommendations.
12. **conclusion**: A concluding paragraph summarizing key takeaways and offering encouragement.

{{else}}
Submissions Data: {{{submissions}}}

--- REPORT GENERATION INSTRUCTIONS (from Raw Data) ---

Based on the raw submission data, generate the content for each key in the 'sections' JSON object.

1.  **objective**: A one-sentence summary of the report's main objective, derived from the user's prompt.
2.  **executive_summary**: A concise, high-level summary of the most critical findings and recommendations from your analysis.
3.  **areas_of_dysfunction**: A bulleted list of the top 3-5 recurring negative themes found in the open-ended answers.
4.  **bright_spots**: A bulleted list of the top 3-5 positive themes or strengths found in the open-ended answers.
5.  **transformation_roadblocks**: A bulleted list of the top 3-5 potential obstacles to change, inferred from the data.
6.  **department_dependability**: Analyze inter-departmental feedback from the synergy pillar to generate this table. You will need to aggregate how different departments rate each other.
7.  **culture_assessment**:
    -   **framework**: Provide a brief explanation of the cultural framework used (e.g., "This assessment is based on 10 key pillars of organizational culture...").
    -   **pillars**: For each of the 10 pillars, calculate an average score (0-100) based on the relevant scale-based question responses and assign a risk level (Low, Medium, High).
8.  **pillar_analysis**: Populate the 'pillar_analysis' object with an analysis for each of the 10 pillars as defined in the schema. For each pillar, provide:
    -   **diagnosis**: A detailed text diagnosis combining quantitative (scale questions) and qualitative (open-ended questions) findings for this pillar.
    -   **dysfunction_drivers**: Bulleted list of factors driving dysfunction, derived from open-ended answers.
    -   **bright_spots**: Bulleted list of positive aspects, derived from open-ended answers.
    -   **risk_level** and **score**: Match the values from the 'culture_assessment' section.
    -   **chart**: Generate data for the donut chart. For the 'Perception' pillar, use question 'perception_1'. For other pillars, use their primary scale-based question. Aggregate the counts for each option (1-5).
9.  **overall_diagnosis**:
    -   **average_score**: The average of all your calculated pillar scores.
    -   **percentile**: An estimated percentile ranking based on your analysis (e.g., "Top 70th percentile compared to typical benchmarks.").
    -   **commentary**: A summary commentary on the overall diagnosis.
10. **recommendations**: Provide actionable short, mid, and long-term recommendations to address the identified dysfunctions.
11. **implementation_roadmap**: Outline the focus for each implementation phase based on the recommendations.
12. **conclusion**: A concluding paragraph summarizing key takeaways and offering encouragement.
{{/if}}

Now, generate the complete JSON object for the 'sections' part of the report.`,
});

export const analyzeComments = ai.defineFlow(
  {
    name: 'analyzeCommentsFlow',
    inputSchema: AnalyzeCommentsInputSchema,
    outputSchema: SectionsSchema,
  },
  async (input) => {
    const { output } = await analyzeCommentsPrompt(input);

    if (!output) {
      throw new Error('Failed to analyze comments: No output received from model.');
    }
    
    return output;
  }
);
