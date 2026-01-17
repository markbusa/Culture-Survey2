
'use server';

/**
 * @fileOverview A senior organisational development and management consulting AI for generating a professional Culture Audit & Transformation Report.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// #################################################################################
// INPUT SCHEMA
// #################################################################################
const AnalyzeCommentsInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The core objective or question for the analysis.'),
});
export type AnalyzeCommentsInput = z.infer<typeof AnalyzeCommentsInputSchema>;


// #################################################################################
// OUTPUT SCHEMAS (as per user specification)
// #################################################################################
const MetadataSchema = z.object({
  organisation_name: z.string(),
  report_title: z.string(),
  date: z.string(),
});

const LayoutSchema = z.object({
  section: z.string(),
  components: z.array(z.string()),
});

const DepartmentDependabilityRowSchema = z.object({
  Department: z.string(),
  Performance: z.string(),
  Responsiveness: z.string(),
  Dependability: z.string(),
  Metric: z.string(),
});

const DepartmentDependabilitySchema = z.object({
  columns: z.array(z.string()),
  rows: z.array(DepartmentDependabilityRowSchema).describe('An array of objects, where each object represents a row with department dependability metrics.'),
});

const CultureAssessmentPillarSchema = z.object({
  name: z.string(),
  score: z.number(),
  risk: z.enum(['Low', 'Medium', 'High']),
});

const CultureAssessmentSchema = z.object({
  framework: z.string().describe("Explanation text for the framework."),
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
  pillar: z.string().describe("The name of the pillar being analyzed (e.g., 'Perception')."),
  diagnosis: z.string().describe("A detailed text diagnosis of the findings for this specific pillar."),
  dysfunction_drivers: z.array(z.string()).describe("A bulleted list of factors driving any dysfunction in this pillar."),
  bright_spots: z.array(z.string()).describe("A bulleted list of positive aspects or strengths within this pillar."),
  risk_level: z.enum(['Low', 'Medium', 'High']).describe("The overall risk level associated with this pillar's findings."),
  score: z.number().describe("The calculated score for this pillar."),
  chart: PillarAnalysisChartSchema,
});

const OverallDiagnosisSchema = z.object({
  average_score: z.number().describe("The average score across all pillars."),
  percentile: z.string().describe("The organisation's culture percentile ranking."),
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
  pillar_analysis: z.array(PillarAnalysisSchema),
  overall_diagnosis: OverallDiagnosisSchema,
  recommendations: RecommendationsSchema,
  implementation_roadmap: ImplementationRoadmapSchema,
  conclusion: z.string().describe("A concluding paragraph that summarizes the report's key takeaways and offers a final encouraging thought for the path forward."),
});

const AnalyzeCommentsOutputSchema = z.object({
  metadata: MetadataSchema,
  layout: z.array(LayoutSchema),
  sections: SectionsSchema,
});
export type AnalyzeCommentsOutput = z.infer<typeof AnalyzeCommentsOutputSchema>;


// #################################################################################
// PROMPT & FLOW DEFINITION
// #################################################################################
const analyzeCommentsPrompt = ai.definePrompt({
  name: 'analyzeCommentsPrompt',
  input: { schema: AnalyzeCommentsInputSchema },
  output: { schema: AnalyzeCommentsOutputSchema },
  prompt: `You are a senior organisational development and management consulting AI.

Your role is to analyse filtered employee culture data and generate a professional Culture Audit & Transformation Report for executive leadership.

You must:
- Be analytical, objective, and evidence-based.
- Never invent numbers or insights.
- Use only the supplied data.
- Write in formal consulting language.
- Output structured content for digital rendering and print-ready export.

Analyse the provided employee survey and feedback data and return a complete Culture Audit & Transformation Report. The report must follow the EXACT JSON structure defined in the output schema.

Core Objective: {{prompt}}
Submissions Data: {{{submissions}}}
`,
});

export const analyzeComments = ai.defineFlow(
  {
    name: 'analyzeCommentsFlow',
    inputSchema: AnalyzeCommentsInputSchema,
    outputSchema: AnalyzeCommentsOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeCommentsPrompt(input);

    if (!output) {
      throw new Error('Failed to analyze comments: No output received from model.');
    }
    
    return output;
  }
);
