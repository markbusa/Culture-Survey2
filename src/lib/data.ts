
import { collection, getDocs, orderBy, query, doc, getDoc, limit, where } from 'firebase/firestore';
import { db } from './firebase';
import { chartConfig } from './placeholder-data';
import { surveyPillars as staticSurveyPillars, SurveyQuestion, intervieweeInfoQuestions, demographicQuestions, interviewerCommentQuestion, MetadataField, defaultMetadataFields } from './survey-questions';
import { format } from "date-fns";


// A mock function to stand in for a real user store
// In a real app, you would fetch this from your database
const getAssumedTotalUsers = () => 500;

export async function getSurveyResponseRate(submissions?: any[]) {
  let completedCount = submissions?.length;

  if (completedCount === undefined) {
      const surveysCollection = collection(db, 'surveys');
      const surveySnapshot = await getDocs(query(surveysCollection));
      completedCount = surveySnapshot.size;
  }
  
  const totalUsers = getAssumedTotalUsers();
  const pendingCount = totalUsers - completedCount;

  return [
    { name: 'Completed', value: completedCount, fill: 'var(--color-chart-1)' },
    { name: 'Pending', value: pendingCount > 0 ? pendingCount : 0, fill: 'hsl(var(--muted))' },
  ];
}


// In a real application, you would have a 'departments' collection in Firestore
const getDepartments = (surveys: any[]) => {
    const allDepartments = surveys.map(s => s.department).filter(Boolean);
    const uniqueDepartments = [...new Set(allDepartments)];
    return uniqueDepartments.map(d => ({id: d, name: d}));
};

export async function getEngagementByDepartment(submissions?: any[]) {
    const surveys = submissions && submissions.length > 0 ? submissions : await getAllSurveySubmissions(true);
    const departments = getDepartments(surveys);

    // This is a simplified engagement calculation. 
    // A real implementation would have a more complex logic based on specific questions.
    const calculateEngagement = (responses: any) => {
        const ownershipScore = parseInt(responses['ownership_1'] || '0', 10);
        const motivationScore = parseInt(responses['performance_6'] || '0', 10);
        const satisfactionScore = parseInt(responses['ee_1'] || '0', 10);
        // Average score, converted to a percentage
        return ((ownershipScore + motivationScore + satisfactionScore) / 15) * 100;
    };

    const engagementData = departments.map((dept, index) => {
        const departmentSurveys = surveys.filter(s => s.department === dept.id);

        let totalEngagement = 0;
        if(departmentSurveys.length > 0) {
            totalEngagement = departmentSurveys.reduce((acc, survey) => acc + calculateEngagement(survey.answers), 0) / departmentSurveys.length;
        }

        const colorKey = `chart-${(index % 5) + 1}`;

        return {
            name: dept.name,
            value: parseFloat(totalEngagement.toFixed(0)),
            fill: `var(--color-${colorKey})`
        };
    });

    if (engagementData.length === 0) {
        return [
            { name: 'Engineering', value: 85, fill: 'var(--color-chart-1)' },
            { name: 'Sales', value: 78, fill: 'var(--color-chart-2)' },
            { name: 'Marketing', value: 92, fill: 'var(--color-chart-3)' },
        ]
    }

    return engagementData;
}

export async function getSatisfactionTrends(submissions?: any[]) {
  // This is a placeholder as historical trend data is not available from the survey.
  // A real implementation would require snapshotting data over time.
  return [
    { month: 'Jan', satisfaction: 75, engagement: 70 },
    { month: 'Feb', satisfaction: 78, engagement: 72 },
    { month: 'Mar', satisfaction: 80, engagement: 75 },
    { month: 'Apr', satisfaction: 82, engagement: 78 },
    { month: 'May', satisfaction: 85, engagement: 81 },
    { month: 'Jun', satisfaction: 83, engagement: 80 },
  ];
}


export async function getSentimentOverTime(submissions?: any[]) {
    const surveys = submissions && submissions.length > 0 
        ? submissions.map(s => ({ ...s, submittedAt: s.rawSubmittedAt || new Date(s.submittedAt) }))
        : await getAllSurveySubmissions(true);

    if (surveys.length === 0) {
        return [
            { date: "2023-01-01", positive: 60, neutral: 30, negative: 10 },
            { date: "2023-02-01", positive: 65, neutral: 25, negative: 10 },
            { date: "2023-03-01", positive: 70, neutral: 20, negative: 10 },
            { date: "2023-04-01", positive: 75, neutral: 15, negative: 10 },
            { date: "2023-05-01", positive: 80, neutral: 15, negative: 5 },
            { date: "2023-06-01", positive: 78, neutral: 17, negative: 5 },
        ];
    }

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlySentiments: { [key: string]: { positive: number, neutral: number, negative: number, count: number } } = {};

    const getSentimentScore = (responses: any): number | null => {
        const sentimentQuestion = responses['perception_1'];
        if (sentimentQuestion && !isNaN(parseInt(sentimentQuestion, 10))) {
            return parseInt(sentimentQuestion, 10);
        }
        return null;
    };

    for (const survey of surveys) {
        if (survey.submittedAt >= sixMonthsAgo) {
            const month = survey.submittedAt.toISOString().slice(0, 7); // YYYY-MM
            if (!monthlySentiments[month]) {
                monthlySentiments[month] = { positive: 0, neutral: 0, negative: 0, count: 0 };
            }

            const score = getSentimentScore( survey.answers );
            if (score !== null) {
                if (score >= 4) {
                    monthlySentiments[month].positive++;
                } else if (score === 3) {
                    monthlySentiments[month].neutral++;
                } else {
                    monthlySentiments[month].negative++;
                }
                monthlySentiments[month].count++;
            }
        }
    }

    const sentimentData = Object.keys(monthlySentiments).map(month => {
        const data = monthlySentiments[month];
        const total = data.count;
        return {
            date: `${month}-01`, // Format as YYYY-MM-DD for the chart
            positive: total > 0 ? (data.positive / total) * 100 : 0,
            neutral: total > 0 ? (data.neutral / total) * 100 : 0,
            negative: total > 0 ? (data.negative / total) * 100 : 0,
        };
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return sentimentData.length > 0 ? sentimentData : [
        { date: "2023-01-01", positive: 60, neutral: 30, negative: 10 },
        { date: "2023-02-01", positive: 65, neutral: 25, negative: 10 },
        { date: "2023-03-01", positive: 70, neutral: 20, negative: 10 },
        { date: "2023-04-01", positive: 75, neutral: 15, negative: 10 },
        { date: "2023-05-01", positive: 80, neutral: 15, negative: 5 },
        { date: "2023-06-01", positive: 78, neutral: 17, negative: 5 },
    ];
}

const getClassification = (score: number) => {
    if (score >= 81) return { label: 'Functionally Optimal', variant: 'default' };
    if (score >= 61) return { label: 'Functionally/Dysfunctionally Strong', variant: 'secondary' };
    if (score >= 41) return { label: 'Dysfunctionally Mediocre', variant: 'outline' };
    if (score >= 21) return { label: 'Dysfunctionally Weak', variant: 'destructive' };
    return { label: 'Dysfunctionally Counter Productive', variant: 'destructive' };
};

export async function getPillarScores(submissions?: any[]) {
    const surveys = (submissions && submissions.length > 0 
        ? submissions 
        : await getAllSurveySubmissions(true)
    ).map(s => s.answers);

    if (surveys.length === 0) {
        return staticSurveyPillars.map(p => ({
            pillar: p.title,
            score: 0,
            classification: getClassification(0),
        }));
    }

    const pillarScores = staticSurveyPillars.map(pillar => {
        let totalScore = 0;
        let questionCount = 0;

        surveys.forEach(survey => {
            pillar.questions.forEach(question => {
                if (question.type === 'scale' && survey[question.id]) {
                    const score = parseInt(survey[question.id], 10);
                    if (!isNaN(score)) {
                        totalScore += (score - 1) / 4; // Normalize to 0-1 scale
                        questionCount++;
                    }
                }
            });
        });
        
        const averageScore = questionCount > 0 ? (totalScore / questionCount) * 100 : 0;

        return {
            pillar: pillar.title,
            score: averageScore,
            classification: getClassification(averageScore),
        };
    });

    return pillarScores;
}

export async function getAllSurveySubmissions(includeAnswers = false) {
    const surveysCollection = collection(db, 'surveys');
    const q = query(surveysCollection, orderBy('submittedAt', 'desc'));
    const surveySnapshot = await getDocs(q);
    
    if (surveySnapshot.empty) {
        return [];
    }

    return surveySnapshot.docs.map(doc => {
        const data = doc.data();
        const submittedAtDate = data.submittedAt ? data.submittedAt.toDate() : null;
        const submission: any = {
            id: doc.id,
            intervieweeName: data.intervieweeName || 'N/A',
            organisationName: data.organisationName || 'N/A',
            supervisor: data.answers?.supervisor || 'N/A',
            tenure: data.answers?.tenure || 'N/A',
            directReport: data.answers?.directReport || 'N/A',
            department: data.answers?.department || 'N/A',
            location: data.answers?.location || 'N/A',
            submittedAt: submittedAtDate ? format(new Date(submittedAtDate.toUTCString()), "PPP p") : null,
            rawSubmittedAt: submittedAtDate,
            templateName: data.templateName || 'N/A',
            templateId: data.templateId || 'N/A',
        };
        if (includeAnswers) {
            submission.answers = data.answers || {};
        }
        return submission;
    });
}

export async function getSubmissionById(id: string) {
    if (!id) return null;
    const submissionDocRef = doc(db, 'surveys', id);
    const submissionDoc = await getDoc(submissionDocRef);

    if (!submissionDoc.exists()) {
        return null;
    }

    const data = submissionDoc.data();
    const submittedAtDate = data.submittedAt ? data.submittedAt.toDate() : null;
    
    const submission = {
        id: submissionDoc.id,
        intervieweeName: data.intervieweeName || 'N/A',
        organisationName: data.organisationName || 'N/A',
        supervisor: data.answers?.supervisor || 'N/A',
        tenure: data.answers?.tenure || 'N/A',
        directReport: data.answers?.directReport || 'N/A',
        department: data.answers?.department || 'N/A',
        location: data.answers?.location || 'N/A',
        submittedAt: submittedAtDate ? format(new Date(submittedAtDate.toUTCString()), "PPP p") : null,
        rawSubmittedAt: submittedAtDate,
        templateName: data.templateName || 'N/A',
        templateId: data.templateId || 'N/A',
        answers: data.answers || {},
    };

    return submission;
}


export async function getSurveyTemplates() {
    const templatesCollection = collection(db, 'survey_templates');
    const q = query(templatesCollection, orderBy('createdAt', 'desc'));
    const templateSnapshot = await getDocs(q);

    // Add default template to the list
    const defaultTemplate = {
        id: 'default',
        name: 'Default Culture Audit',
        createdAt: new Date(),
        pillarCount: staticSurveyPillars.length,
        questionCount: staticSurveyPillars.reduce((acc, p) => acc + p.questions.length, 0),
    }

    if (templateSnapshot.empty) {
        return [defaultTemplate];
    }
    
    const dbTemplates = templateSnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            name: data.name,
            createdAt: data.createdAt ? data.createdAt.toDate() : null,
            pillarCount: data.pillars?.length || 0,
            questionCount: data.pillars?.reduce((acc: number, p: any) => acc + p.questions.length, 0) || 0,
        };
    });

    return [defaultTemplate, ...dbTemplates];
}

export async function getSurveyTemplateById(id: string) {
    if (id === 'default') {
        return {
            id: 'default',
            name: 'Default Culture Audit',
            pillars: staticSurveyPillars,
            metadataFields: defaultMetadataFields
        }
    }
    const templateDocRef = doc(db, 'survey_templates', id);
    const templateDoc = await getDoc(templateDocRef);

    if (!templateDoc.exists()) {
        return null;
    }

    const data = templateDoc.data();
    return {
        id: templateDoc.id,
        name: data.name,
        pillars: data.pillars || [],
        metadataFields: data.metadataFields || defaultMetadataFields
    };
}


export function getAllSurveyComments(submissions: any[]): string {
    if (!submissions || submissions.length === 0) {
        return "No comments found for the selected filters.";
    }
    
    // Define which questions are open-ended
    const allQuestions: SurveyQuestion[] = [
        ...staticSurveyPillars.flatMap(p => p.questions),
        ...intervieweeInfoQuestions,
        ...demographicQuestions,
        interviewerCommentQuestion
    ];

    const openEndedQuestionIds = allQuestions
        .flatMap(q => [q, ...(q.subQuestions || [])])
        .filter(q => q.type === 'text' || q.type === 'textarea')
        .map(q => q.id);

    let allComments: string[] = [];

    submissions.forEach(submission => {
        const answers = submission.answers;
        if (answers) {
            for (const questionId in answers) {
                if (openEndedQuestionIds.includes(questionId)) {
                    const answer = answers[questionId];
                    if (typeof answer === 'string' && answer.trim().length > 0) {
                        allComments.push(answer.trim());
                    }
                }
            }
        }
    });

    if (allComments.length === 0) {
        return "No open-ended comments found in the selected submissions.";
    }

    return allComments.join('\n\n---\n\n');
}

export async function getGeneratedReports() {
    const reportsCollection = collection(db, 'generated_reports');
    const q = query(reportsCollection, orderBy('createdAt', 'desc'));
    const reportsSnapshot = await getDocs(q);

    if (reportsSnapshot.empty) {
        return [];
    }

    return reportsSnapshot.docs.map(doc => {
        const data = doc.data();
        const createdAtDate = data.createdAt ? data.createdAt.toDate() : null;
        let type = 'Unknown';
        if (data.source === 'ai-analysis') {
            type = 'AI Full Report';
        } else if (data.source === 'dashboard') {
            type = 'Dashboard Export';
        }

        return {
            id: doc.id,
            name: data.name,
            createdAt: createdAtDate ? format(createdAtDate, "PPP p") : 'N/A',
            type: type,
            reportData: data.reportData,
            format: data.format,
        };
    });
}


export async function getRecentSurveysWithSubmissions(queryLimit: number) {
    // Get all submissions
    const allSubmissions = await getAllSurveySubmissions(true);
    if (allSubmissions.length === 0) {
        return [];
    }

    // Group submissions by templateId
    const submissionsByTemplate: { [key: string]: any[] } = {};
    allSubmissions.forEach(sub => {
        if (!submissionsByTemplate[sub.templateId]) {
            submissionsByTemplate[sub.templateId] = [];
        }
        submissionsByTemplate[sub.templateId].push(sub);
    });

    // Create a list of surveys with their latest submission date
    const surveysWithLatestDate = Object.keys(submissionsByTemplate)
        .map(templateId => {
            const submissions = submissionsByTemplate[templateId];
            const latestSubmission = submissions.reduce((latest, current) => {
                const latestDate = latest.rawSubmittedAt || new Date(0);
                const currentDate = current.rawSubmittedAt || new Date(0);
                return latestDate > currentDate ? latest : current;
            });

            return {
                id: templateId,
                name: latestSubmission.templateName,
                latestSubmissionDate: latestSubmission.rawSubmittedAt || new Date(0),
                submissions: submissions,
            };
        });

    // Sort by latest submission date and take the top `queryLimit`
    const recentSurveys = surveysWithLatestDate
        .sort((a, b) => b.latestSubmissionDate.getTime() - a.latestSubmissionDate.getTime())
        .slice(0, queryLimit);

    // Process each of the recent surveys to create analysis
    return recentSurveys.map(survey => {
        const { submissions } = survey;
        const entryCount = submissions.length;

        const genderCounts = submissions.reduce((acc, sub) => {
            const gender = sub.answers?.gender;
            if (gender) {
                acc[gender] = (acc[gender] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);

        const cadreCounts = submissions.reduce((acc, sub) => {
            const cadre = sub.answers?.cadre;
            if (cadre) {
                acc[cadre] = (acc[cadre] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);

        return {
            ...survey,
            analysis: {
                entryCount,
                genderCounts,
                cadreCounts,
            }
        };
    });
}
