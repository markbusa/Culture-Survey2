'use server';

/**
 * @fileOverview An AI agent for analyzing survey submissions based on a given prompt.
 *
 * - analyzeComments - A function that analyzes submissions using a provided prompt.
 * - AnalyzeCommentsInput - The input type for the analyzeComments function.
 * - AnalyzeCommentsOutput - The return type for the analyzeComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommentsInputSchema = z.object({
  submissions: z
    .string()
    .describe('A JSON string of all survey submissions to be analyzed.'),
  prompt: z.string().describe('The prompt to use for analyzing the submissions.'),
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
      'A structured list of groups and their sentiment scores for a heatmap visualization. The groups should be derived from the data based on the prompt.'
    ),
  narrativeSummary: z
    .string()
    .describe(
      'A detailed narrative summary of the findings, organized by pillar, question, or theme. It should answer the prompt directly, providing themed groupings, direct quote samples, sentiment distributions, and supporting charts/tables if applicable.'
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
  prompt: `You are an expert AI assistant specializing in analyzing full survey submissions, including quantitative (scale, radio) and qualitative (text) data.

Your task is to analyze the provided survey submissions based on the user's prompt. You must provide answers tailored to the prompt.

The submissions are provided as a JSON string. Each object in the array is a single survey submission with interviewee details and an 'answers' object containing question IDs and their corresponding responses.

Your analysis must be comprehensive and return the following structured output:

- Word Cloud Terms: Identify the most frequent and significant recurring terms from the qualitative data. Provide them as a comma-separated string.
- Thematic Tags: Identify the core themes or topics. Provide them as a comma-separated string to be used as tags.
- Sentiment Heatmap: Based on the prompt, identify 3-5 key groups or themes from the data (e.g., by department, by sentiment on a specific question). For each group, calculate an overall sentiment score from 0 (very negative) to 100 (very positive).
- Narrative Summary: Write a comprehensive summary of the key findings that directly answers the user's prompt. Structure the narrative logically. Include:
    - Themed groupings of insights.
    - Direct, anonymous quote samples to support your findings.
    - An overview of sentiment distributions.
    - Suggestions for charts or tables if the data supports it (e.g., "A bar chart showing satisfaction scores by department would be useful here.").

Submissions Data: {{{submissions}}}

User's Prompt: {{{prompt}}}`,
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
