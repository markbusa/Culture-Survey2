import { SurveyForm } from "@/components/dashboard/survey-form";
import { surveyPillars } from "@/lib/survey-questions";

export default function SurveyPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Culture Audit Survey
        </h2>
        <p className="text-muted-foreground">
          Please answer the following questions honestly. Your feedback is
          valuable.
        </p>
      </div>
      <SurveyForm pillars={surveyPillars} />
    </div>
  );
}
