






'use server'

import { analyzeComments, AnalyzeCommentsInput } from '@/ai/flows/analyze-comments'
import { z } from 'zod'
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

export async function submitSurveyAction(data: any) {
    // The schema is now generated on the client, so we trust the shape of the data.
    // In a production app, you might want more robust validation here,
    // maybe fetching the template from the DB to validate against.
    const { templateId, templateName, ...answers } = data;

    if (!templateId || !templateName) {
        return { error: 'Missing template information.' };
    }

    try {
        await addDoc(collection(db, "surveys"), {
            templateId,
            templateName,
            answers,
            submittedAt: serverTimestamp(),
            // Also save some key info for easy filtering on the submissions page
            intervieweeName: answers.intervieweeName || 'N/A',
            organisationName: answers.organisationName || 'N/A',
            role: answers.role || 'N/A',
            department: answers.department || 'N/A',
            location: answers.location || 'N/A',
        });
        return { success: 'Survey submitted successfully!' }
    } catch (error) {
        console.error("Error writing document: ", error);
        return {
            error: 'There was an error submitting your survey to the database.'
        }
    }
}

// More robust schema for survey template validation
const questionSchema = z.object({
  id: z.string(),
  text: z.string().min(1, "Question text cannot be empty"),
  type: z.enum(["scale", "text", "textarea", "radio", "checkbox"]),
  options: z.array(z.object({ value: z.string(), label: z.string() })).optional().nullable(),
  scale: z.object({ minLabel: z.string(), maxLabel: z.string() }).optional().nullable(),
  subQuestions: z.array(z.object({
    id: z.string(),
    text: z.string(),
    type: z.enum(['text', 'textarea']),
    triggerValues: z.array(z.string()).optional().nullable()
  })).optional().nullable()
}).passthrough(); // Use passthrough to allow other fields that might not be defined

const pillarSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Pillar title cannot be empty"),
  questions: z.array(questionSchema),
});

const surveyTemplateSchema = z.object({
  name: z.string().min(1, { message: "Survey name is required." }),
  pillars: z.array(pillarSchema).min(1, "Survey must have at least one pillar."),
});

export async function saveSurveyTemplateAction(surveyData: any) {
  const parsed = surveyTemplateSchema.safeParse(surveyData);

  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
    console.error("Survey template validation failed:", errorMessages);
    return {
      error: `Invalid survey data: ${errorMessages}`,
    };
  }

  try {
    const docRef = await addDoc(collection(db, "survey_templates"), {
      ...parsed.data,
      createdAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error writing document to Firestore: ", error);
    return {
      error: "There was an error saving your survey template to the database.",
    };
  }
}
