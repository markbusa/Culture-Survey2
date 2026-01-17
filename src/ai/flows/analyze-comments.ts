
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
  pillar: z.string(),
  diagnosis: z.string(),
  dysfunction_drivers: z.array(z.string()),
  bright_spots: z.array(z.string()),
  risk_level: z.enum(['Low', 'Medium', 'High']),
  score: z.number(),
  chart: PillarAnalysisChartSchema,
});

const OverallDiagnosisSchema = z.object({
  average_score: z.number(),
  percentile: z.string(),
  commentary: z.string(),
});

const RecommendationsSchema = z.object({
  short_term: z.array(z.string()),
  mid_term: z.array(z.string()),
  long_term: z.array(z.string()),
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
  objective: z.string(),
  executive_summary: z.string(),
  areas_of_dysfunction: z.array(z.string()),
  bright_spots: z.array(z.string()),
  transformation_roadblocks: z.array(z.string()),
  department_dependability: DepartmentDependabilitySchema,
  culture_assessment: CultureAssessmentSchema,
  pillar_analysis: z.array(PillarAnalysisSchema),
  overall_diagnosis: OverallDiagnosisSchema,
  recommendations: RecommendationsSchema,
  implementation_roadmap: ImplementationRoadmapSchema,
  conclusion: z.string(),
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
