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
  themes: z
    .string()
    .describe('The themes identified in the comments based on the prompt.'),
  sentiment: z
    .string()
    .describe('The overall sentiment of the comments based on the prompt.'),
  significantQuotes: z
    .string()
    .describe('Significant quotes from the comments that are relevant to the prompt.'),
  charts: z
    .string()
    .describe('Charts or visualizations that represent the analysis of the comments.'),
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
  prompt: `You are an AI assistant specializing in analyzing comments and extracting insights.

You will analyze the provided comments based on the user's prompt and provide the following information:

- Themes: Identify the main themes present in the comments.
- Sentiment: Determine the overall sentiment expressed in the comments.
- Significant Quotes: Extract key quotes that exemplify the identified themes and sentiment.
- Charts: Suggest appropriate charts or visualizations to represent the data.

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
