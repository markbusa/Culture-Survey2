'use server'

import { analyzeComments, AnalyzeCommentsInput } from '@/ai/flows/analyze-comments'
import { z } from 'zod'
import { surveyPillars, demographicQuestions, SurveyPillar, SurveyQuestion } from './survey-questions'

const analyzeActionSchema = z.object({
  comments: z.string(),
  prompt: z.string(),
})

export async function analyzeCommentsAction(formData: FormData) {
  const inputData = {
    comments: formData.get('comments'),
    prompt: formData.get('prompt'),
  }

  const parsed = analyzeActionSchema.safeParse(inputData)

  if (!parsed.success) {
    return {
      error: 'Invalid input.',
    }
  }

  try {
    const result = await analyzeComments(parsed.data as AnalyzeCommentsInput)
    return { data: result }
  } catch (e) {
    console.error(e)
    return {
      error: 'An error occurred during analysis.',
    }
  }
}


const generateSchema = (pillars: SurveyPillar[], demographics: SurveyQuestion[]) => {
  const shape: { [key: string]: z.ZodTypeAny } = {};

  const allQuestions = [
    ...demographics,
    ...pillars.flatMap(p => p.questions)
  ];

  allQuestions.forEach((q) => {
    switch (q.type) {
      case "scale":
      case "radio":
        shape[q.id] = z.string().min(1, { message: "Please select an option." }).optional().or(z.literal(''));
        break;
      case "text":
      case "textarea":
        shape[q.id] = z.string().optional();
        break;
      case "checkbox":
          shape[q.id] = z.array(z.string()).optional();
          break;
    }
    if (q.subQuestions) {
      q.subQuestions.forEach(sq => {
          shape[sq.id] = z.string().optional();
      })
    }
  });
  return z.object(shape);
};


export async function submitSurveyAction(data: any) {
    const surveySchema = generateSchema(surveyPillars, demographicQuestions);

    const parsed = surveySchema.safeParse(data);

    if (!parsed.success) {
        console.error(parsed.error);
        return {
            error: 'Invalid survey data provided.'
        }
    }

    // In a real application, you would save this data to a database.
    console.log('Survey data received:', parsed.data);

    // We can add logic here to calculate scores, etc.

    return { success: 'Survey submitted successfully!' }
}