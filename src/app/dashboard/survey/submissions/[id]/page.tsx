
import { getSubmissionById, getSurveyTemplateById } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import type { SurveyPillar, SurveyQuestion } from "@/lib/survey-questions";
import { demographicQuestions, intervieweeInfoQuestions, interviewerCommentQuestion } from "@/lib/survey-questions";

const getAllQuestions = (pillars: SurveyPillar[]): SurveyQuestion[] => {
    return [
        ...intervieweeInfoQuestions,
        ...demographicQuestions,
        ...pillars.flatMap(p => p.questions),
        interviewerCommentQuestion,
    ].flatMap(q => [q, ...(q.subQuestions || [])]) as SurveyQuestion[];
};

const getQuestionById = (allQuestions: SurveyQuestion[], questionId: string): SurveyQuestion | undefined => {
    return allQuestions.find(q => q.id === questionId);
};


const getOptionLabel = (question: SurveyQuestion | undefined, value: string) => {
    if (!question || !question.options) return value;
    const option = question.options.find(opt => opt.value === value);
    return option ? option.label : value;
}

export default async function SubmissionDetailPage({ params }: { params: { id: string } }) {
  const submission = await getSubmissionById(params.id);

  if (!submission) {
    notFound();
  }

  const template = await getSurveyTemplateById(submission.templateId);

  if (!template) {
    notFound();
  }

  const allQuestions = getAllQuestions(template.pillars);
  const { answers, ...info } = submission;
  const infoDetails = [
    { label: "Interviewee", value: info.intervieweeName },
    { label: "Organisation", value: info.organisationName },
    { label: "Supervisor", value: info.supervisor },
    { label: "Tenure", value: info.tenure },
    { label: "Direct Report", value: info.directReport },
    { label: "Location", value: info.location },
    { label: "Department", value: info.department || 'N/A' },
    { label: "Submitted At", value: info.submittedAt },
  ];

  const renderAnswer = (questionId: string, answer: any) => {
     if (answer === undefined || answer === null || answer === '' || (Array.isArray(answer) && answer.length === 0)) {
         return <p className="mt-2 text-sm text-muted-foreground/60 italic">No answer provided.</p>
     }
     
     const question = getQuestionById(allQuestions, questionId);

     if (!question) {
        return <p className="mt-2 text-sm text-destructive">Error: Question definition not found.</p>
     }

     return (
        <div className="mt-2 text-muted-foreground">
            {question.type === 'scale' && (
                <p className="flex items-center gap-2">
                    <Badge variant="outline">{answer}</Badge>
                    <span className="text-foreground">{getOptionLabel(question, answer)}</span>
                </p>
            )}
            {question.type === 'radio' && <p className="text-foreground">{getOptionLabel(question, answer)}</p>}
            {(question.type === 'text' || question.type === 'textarea') && <p className="whitespace-pre-wrap text-foreground">{answer}</p>}
            {question.type === 'checkbox' && Array.isArray(answer) && (
                <div className="flex flex-wrap gap-2">
                    {answer.map((a: string) => <Badge key={a} variant="secondary">{getOptionLabel(question, a)}</Badge>)}
                </div>
            )}
            
            {question.subQuestions?.map(sq => {
                const subAnswer = answers[sq.id];
                if (subAnswer) {
                    return (
                        <div key={sq.id} className="mt-4 rounded-md border bg-muted/50 p-4">
                            <p className="font-semibold text-sm text-foreground">{sq.text}</p>
                            <p className="mt-1 text-sm whitespace-pre-wrap text-foreground">{subAnswer}</p>
                        </div>
                    )
                }
                return null;
            })}
        </div>
     )
  }

  const sections = [
    { title: "Interviewee Information", questions: intervieweeInfoQuestions.map(q => q.id) },
    { title: "Demographics", questions: demographicQuestions.map(q => q.id) },
    ...template.pillars.map(p => ({ title: p.title, questions: p.questions.map(q => q.id) })),
    { title: "Interviewer's Comment", questions: [interviewerCommentQuestion.id] }
  ];


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="font-headline text-3xl font-semibold tracking-tight">
                Survey Submission
            </h2>
            <p className="text-muted-foreground">
                Viewing submission for: <strong className="text-foreground">{info.intervieweeName}</strong>
            </p>
        </div>
        <Badge variant="secondary">{info.templateName}</Badge>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Submission Details</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6">
              {infoDetails.map(detail => (
                  <div key={detail.label}>
                      <p className="text-sm font-medium text-muted-foreground">{detail.label}</p>
                      <p className="text-base font-semibold">{detail.value}</p>
                  </div>
              ))}
          </CardContent>
      </Card>
      
      <div className="space-y-6">
        {sections.map(section => {
            const sectionHasContent = section.questions.some(qId => {
                const question = getQuestionById(allQuestions, qId);
                const answer = answers[qId];
                if (answer !== undefined && answer !== null && answer !== '' && (!Array.isArray(answer) || answer.length > 0)) return true;

                return question?.subQuestions?.some(sq => {
                    const subAnswer = answers[sq.id];
                    return subAnswer !== undefined && subAnswer !== null && subAnswer !== '';
                }) || false;
            });
            
            if (!sectionHasContent) return null;

            return (
                <Card key={section.title}>
                    <CardHeader>
                        <CardTitle className="font-headline">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {section.questions.map((questionId, qIndex) => {
                            const question = getQuestionById(allQuestions, questionId);
                            if (!question) return null; // Should not happen if allQuestions is complete

                            return (
                                <div key={questionId}>
                                    {qIndex > 0 && <Separator className="mb-6" />}
                                    <p className="font-semibold text-base">{question.text}</p>
                                    {renderAnswer(questionId, answers[questionId])}
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            )
        })}
      </div>
    </div>
  );
}
