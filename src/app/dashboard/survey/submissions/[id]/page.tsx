
import { getSubmissionById, getSurveyTemplateById } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import type { SurveyPillar, SurveyQuestion } from "@/lib/survey-questions";

const getQuestionById = (pillars: SurveyPillar[], questionId: string): SurveyQuestion | undefined => {
    for (const pillar of pillars) {
        for (const question of pillar.questions) {
            if (question.id === questionId) {
                return question;
            }
            if (question.subQuestions) {
                const subQuestion = question.subQuestions.find(sq => sq.id === questionId);
                if (subQuestion) {
                    return { ...subQuestion, text: subQuestion.text, type: 'textarea' };
                }
            }
        }
    }
    return undefined;
};

const getScaleOptionLabel = (question: SurveyQuestion, value: string) => {
    return question.options?.find(opt => opt.value === value)?.label || value;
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

  const { answers, ...info } = submission;
  const infoDetails = [
    { label: "Interviewee", value: info.intervieweeName },
    { label: "Organisation", value: info.organisationName },
    { label: "Supervisor", value: info.supervisor },
    { label: "Tenure", value: info.tenure },
    { label: "Direct Report", value: info.directReport },
    { label: "Location", value: info.location },
    { label: "Department", value: info.department },
    { label: "Submitted At", value: info.submittedAt },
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
        {template.pillars.map(pillar => (
            <Card key={pillar.id}>
                <CardHeader>
                    <CardTitle className="font-headline">{pillar.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {pillar.questions.map((question, qIndex) => {
                        const answer = answers[question.id];
                        const hasAnswer = answer !== undefined && answer !== null && answer !== '';
                        
                        return (
                            <div key={question.id}>
                                {qIndex > 0 && <Separator className="mb-6" />}
                                <p className="font-semibold text-base">{question.text}</p>
                                {hasAnswer ? (
                                    <div className="mt-2 text-muted-foreground">
                                        {question.type === 'scale' && (
                                            <p className="flex items-center gap-2">
                                                <Badge variant="outline">{answer}</Badge>
                                                <span>{getScaleOptionLabel(question, answer)}</span>
                                            </p>
                                        )}
                                        {question.type === 'radio' && <p>{getScaleOptionLabel(question, answer)}</p>}
                                        {(question.type === 'text' || question.type === 'textarea') && <p className="whitespace-pre-wrap">{answer}</p>}
                                        {question.type === 'checkbox' && Array.isArray(answer) && (
                                            <div className="flex flex-wrap gap-2">
                                                {answer.map((a: string) => <Badge key={a} variant="secondary">{getScaleOptionLabel(question, a)}</Badge>)}
                                            </div>
                                        )}
                                        
                                        {question.subQuestions?.map(sq => {
                                            const subAnswer = answers[sq.id];
                                            if (subAnswer) {
                                                return (
                                                    <div key={sq.id} className="mt-4 rounded-md border bg-muted/50 p-4">
                                                        <p className="font-semibold text-sm text-foreground">{sq.text}</p>
                                                        <p className="mt-1 text-sm whitespace-pre-wrap">{subAnswer}</p>
                                                    </div>
                                                )
                                            }
                                            return null;
                                        })}
                                    </div>
                                ) : (
                                    <p className="mt-2 text-sm text-muted-foreground/60 italic">No answer provided.</p>
                                )}
                            </div>
                        );
                    })}
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}