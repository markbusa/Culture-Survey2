'use server';

/**
 * @fileOverview An AI agent for analyzing comments based on a given prompt.
 *
 * - analyzeComments - A function that analyzes comments using a provided prompt.
 * - AnalyzeCommentsInput - The input type for the analyzeComments function.
 * - AnalyzeCommentsOutput - The return type for the analyzeComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommentsInputSchema = z.object({
  comments: z
    .string()
    .describe('The comments to analyze, provided as a single string.'),
  prompt: z.string().describe('The prompt to use for analyzing the comments.'),
});
export type AnalyzeCommentsInput = z.infer<typeof AnalyzeCommentsInputSchema>;

const AnalyzeCommentsOutputSchema = z.object({
  wordCloud: z
    .string()
    .describe(
      'A comma-separated list of recurring terms for a word cloud (e.g., "work,life,balance,communication").'
    ),
  tags: z
    .string()
    .describe(
      'A comma-separated list of themes or topics that can be used as tags (e.g., "Work-Life Balance, Communication, Management").'
    ),
  sentimentHeatmap: z.array(z.object({
      group: z.string().describe("The group or theme being analyzed (e.g., 'Engineering', 'Work-Life Balance')."),
      sentiment: z.number().min(0).max(100).describe("The overall sentiment score for the group, from 0 (very negative) to 100 (very positive).")
    })).describe(
      'A structured list of groups and their sentiment scores for a heatmap visualization.'
    ),
  narrativeSummary: z
    .string()
    .describe(
      'A detailed narrative summary of the findings, organized by pillar, question, or theme.'
    ),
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
  prompt: `You are an expert AI assistant specializing in analyzing open-ended feedback and survey comments.

Analyze the provided comments based on the user's prompt and generate the following structured output:

- Word Cloud Terms: Identify the most frequent and significant recurring terms. Provide them as a comma-separated string.
- Thematic Tags: Identify the core themes or topics. Provide them as a comma-separated string to be used as tags.
- Sentiment Heatmap: Identify 3-5 key groups or themes from the comments. For each group, calculate an overall sentiment score from 0 (very negative) to 100 (very positive). Provide this as a structured list of objects.
- Narrative Summary: Write a comprehensive summary of the key findings, insights, and actionable recommendations. Structure the narrative by the main themes discovered.

Comments: {{{comments}}}

Prompt: {{{prompt}}}`,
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
