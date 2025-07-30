

'use server'

import { analyzeComments, AnalyzeCommentsInput } from '@/ai/flows/analyze-comments'
import { z } from 'zod'
import { surveyPillars, demographicQuestions, SurveyPillar, SurveyQuestion, intervieweeInfoQuestions, interviewerCommentQuestion } from './survey-questions'
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const analyzeActionSchema = z.object({
  comments: z.string(),
  prompt: z.string(),
})

export async function analyzeCommentsAction(prevState: any, formData: FormData) {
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


const generateSchema = (pillars: SurveyPillar[], demographics: SurveyQuestion[], intervieweeInfo: SurveyQuestion[], interviewerComment: SurveyQuestion) => {
  const shape: { [key: string]: z.ZodTypeAny } = {};

  const allQuestions = [
    ...intervieweeInfo,
    ...demographics,
    ...pillars.flatMap(p => p.questions),
    interviewerComment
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
    const surveySchema = generateSchema(surveyPillars, demographicQuestions, intervieweeInfoQuestions, interviewerCommentQuestion);

    const parsed = surveySchema.safeParse(data);

    if (!parsed.success) {
        console.error(parsed.error);
        return {
            error: 'Invalid survey data provided.'
        }
    }

    try {
        await addDoc(collection(db, "surveys"), {
            ...parsed.data,
            submittedAt: serverTimestamp(),
        });
        return { success: 'Survey submitted successfully!' }
    } catch (error) {
        console.error("Error writing document: ", error);
        return {
            error: 'There was an error submitting your survey to the database.'
        }
    }
}


const questionSchema = z.object({
  id: z.string(),
  text: z.string(),
  type: z.enum(["scale", "text", "textarea", "radio", "checkbox"]),
});

const pillarSchema = z.object({
  id: z.string(),
  title: z.string(),
  questions: z.array(questionSchema),
});

const surveyTemplateSchema = z.object({
  name: z.string().min(1, { message: "Survey name is required." }),
  pillars: z.array(pillarSchema).min(1, { message: "Survey must have at least one pillar." }),
});

export async function saveSurveyTemplateAction(surveyData: any) {
  const parsed = surveyTemplateSchema.safeParse(surveyData);

  if (!parsed.success) {
    console.error(parsed.error.flatten());
    return {
      error: "Invalid survey template data. Make sure all fields are filled correctly.",
    };
  }

  try {
    const docRef = await addDoc(collection(db, "survey_templates"), {
      ...parsed.data,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error writing document: ", error);
    return {
      error: "There was an error saving your survey template to the database.",
    };
  }
}
