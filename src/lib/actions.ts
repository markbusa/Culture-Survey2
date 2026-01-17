
'use server'

import { analyzeComments, AnalyzeCommentsInput } from '@/ai/flows/analyze-comments'
import { generateReport, GenerateReportInput } from '@/ai/flows/generate-report'
import { z } from 'zod'
import { db } from './firebase';
import { collection, addDoc, serverTimestamp, setDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import { sampleAnalysisData } from './sample-analysis-data';

const analyzeActionSchema = z.object({
  submissions: z.string(),
  prompt: z.string(),
  isSample: z.string().transform(val => val === 'true'),
  surveyName: z.string(),
})

const staticLayout = [
    {"section":"Objective","components":["text"]},
    {"section":"Executive Summary","components":["text"]},
    {"section":"Areas of Dysfunction","components":["bullets"]},
    {"section":"Bright Spots","components":["bullets"]},
    {"section":"Transformation Roadblocks","components":["bullets"]},
    {"section":"Department Dependability","components":["table"]},
    {"section":"Culture Assessment","components":["framework","scorecards"]},
    {"section":"Perception","components":["text","donut_chart"]},
    {"section":"Trust","components":["text","donut_chart"]},
    {"section":"Alignment","components":["text","donut_chart"]},
    {"section":"Ownership & Initiative","components":["text","donut_chart"]},
    {"section":"Performance","components":["text","donut_chart"]},
    {"section":"Synergy","components":["text","donut_chart"]},
    {"section":"Client Focus","components":["text","donut_chart"]},
    {"section":"Employee Experience","components":["text","donut_chart"]},
    {"section":"Leadership","components":["text","donut_chart"]},
    {"section":"Sustainability","components":["text","donut_chart"]},
    {"section":"Overall Diagnosis","components":["text","scorecard"]},
    {"section":"Recommendations","components":["infographic","bullets"]},
    {"section":"Implementation Roadmap","components":["infographic"]},
    {"section":"Conclusion","components":["text"]}
  ];


export async function analyzeCommentsAction(prevState: any, formData: FormData) {
  const inputData = {
    submissions: formData.get('submissions'),
    prompt: formData.get('prompt'),
    isSample: formData.get('isSample'),
    surveyName: formData.get('surveyName'),
  }

  const parsed = analyzeActionSchema.safeParse(inputData)

  if (!parsed.success) {
    return {
      error: 'Invalid input.',
    }
  }

  try {
    const aiResultSections = await analyzeComments(parsed.data as AnalyzeCommentsInput);

    const orgName = parsed.data.isSample ? sampleAnalysisData.organisation : parsed.data.surveyName;

    const fullReport = {
        metadata: {
            organisation_name: orgName,
            report_title: "Culture Audit Report & Transformation Recommendations",
            date: new Date().toISOString(),
        },
        layout: staticLayout,
        sections: aiResultSections,
    };


    // Save the full report to Firestore
    if (fullReport.metadata?.organisation_name) {
       await addDoc(collection(db, "generated_reports"), {
            name: `AI Report: ${fullReport.metadata.organisation_name}`,
            type: 'AI Full Report',
            createdAt: serverTimestamp(),
            reportData: fullReport, // Save the entire report object
            prompt: parsed.data.prompt,
            source: 'ai-analysis',
        });
        revalidatePath('/dashboard/reports');
    }

    return { data: fullReport }
  } catch (e) {
    console.error(e)
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
    return {
      error: errorMessage,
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
            intervieweeName: answers.intervieweeName || 'N/A',
            supervisor: answers.supervisor || 'N/A',
            directReport: answers.directReport || 'N/A',
            department: answers.department || 'N/A',
            location: answers.location || 'N/A',
        });
        revalidatePath('/dashboard/survey/submissions');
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
  type: z.enum(["scale", "text", "textarea", "radio", "checkbox", "multi-text"]),
}).passthrough(); 

const pillarSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Pillar title cannot be empty"),
  questions: z.array(questionSchema),
}).passthrough();

const metadataFieldSchema = z.object({
    id: z.string(),
    label: z.string(),
    options: z.array(z.string()),
}).passthrough();

const surveyTemplateSchema = z.object({
  name: z.string().min(1, { message: "Survey name is required." }),
  pillars: z.array(pillarSchema).min(1, "Survey must have at least one pillar."),
  metadataFields: z.array(metadataFieldSchema).optional(),
}).passthrough();

export async function saveSurveyTemplateAction(surveyData: any) {
  const parsed = surveyTemplateSchema.safeParse(surveyData);

  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
    console.error("Survey validation failed:", errorMessages);
    return {
      error: `Invalid survey data: ${errorMessages}`,
    };
  }

  try {
    const docRef = await addDoc(collection(db, "survey_templates"), {
      ...parsed.data,
      createdAt: serverTimestamp(),
    });
    revalidatePath('/dashboard/survey/surveys');
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error writing document to Firestore: ", error);
    return {
      error: "There was an error saving your survey to the database.",
    };
  }
}

export async function updateSurveyTemplateAction(id: string, surveyData: any) {
  if (!id) {
    return { error: 'Survey ID is missing.' };
  }

  const parsed = surveyTemplateSchema.safeParse(surveyData);

  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join('; ');
    return {
      error: `Invalid survey data: ${errorMessages}`,
    };
  }

  try {
    const docRef = doc(db, 'survey_templates', id);
    await updateDoc(docRef, {
      ...parsed.data,
      updatedAt: serverTimestamp(),
    });
    revalidatePath('/dashboard/survey/surveys');
    revalidatePath(`/dashboard/survey/edit/${id}`);
    return { success: true, id: id };
  } catch (error) {
    console.error("Error updating document in Firestore: ", error);
    return {
      error: "There was an error updating your survey in the database.",
    };
  }
}

export async function deleteSurveyTemplateAction(templateId: string) {
    if (!templateId || templateId === 'default') {
        return { error: 'Invalid or protected template ID.' };
    }

    try {
        await deleteDoc(doc(db, 'survey_templates', templateId));
        revalidatePath('/dashboard/survey/surveys');
        return { success: 'Survey template deleted successfully.' };
    } catch (error) {
        console.error("Error deleting document from Firestore: ", error);
        return {
            error: "There was an error deleting the survey from the database.",
        };
    }
}

export async function deleteSurveySubmissionAction(submissionId: string) {
    if (!submissionId) {
        return { error: 'Invalid submission ID.' };
    }

    try {
        await deleteDoc(doc(db, 'surveys', submissionId));
        revalidatePath('/dashboard/survey/submissions');
        return { success: 'Survey submission deleted successfully.' };
    } catch (error) {
        console.error("Error deleting document from Firestore: ", error);
        return {
            error: "There was an error deleting the submission from the database.",
        };
    }
}


export async function generateReportAction(
  input: GenerateReportInput
) {
  try {
    const reportBase64 = await generateReport(input);

    await addDoc(collection(db, "generated_reports"), {
        name: `Dashboard Report`,
        type: 'Dashboard Export',
        format: input.format,
        createdAt: serverTimestamp(),
        reportData: input.reportData, // Save the data that generated the report
        source: 'dashboard',
    });
    
    revalidatePath('/dashboard/reports');

    return { data: reportBase64 };
  } catch (error) {
    console.error("Error generating report:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return { error: `Failed to generate report: ${errorMessage}` };
  }
}

// This action is temporarily removed as the report structure has changed.
// It can be re-added once a new DOCX generation flow for the new format is created.
// export async function downloadReportAction(report: GenerateDocumentReportInput) {
//     try {
//         const result = await generateDocumentReport(report);
//         return { data: result };
//     } catch(e) {
//         console.error(e);
//         const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during document generation.';
//         return {
//             error: errorMessage,
//         };
//     }
// }


const addAdminSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});

export async function addSuperAdminAction(prevState: any, formData: FormData) {
  const email = formData.get('email');
  const parsed = addAdminSchema.safeParse({ email });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }
  
  const validatedEmail = parsed.data.email.toLowerCase();

  try {
    // We use the email as the document ID for easy lookup.
    await setDoc(doc(db, 'admins', validatedEmail), {
      email: validatedEmail,
      role: 'super-admin',
      addedAt: serverTimestamp(),
    });
    return { success: `Successfully added ${validatedEmail} as a super admin.` };
  } catch (error) {
    console.error('Error adding super admin:', error);
    return { error: 'An unexpected error occurred while adding the admin.' };
  }
}
