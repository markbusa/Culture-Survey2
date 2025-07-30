import { SurveyForm } from "@/components/dashboard/survey-form";
import { surveyPillars } from "@/lib/survey-questions";

export default function NewSurveyPage() {
  return (
      <SurveyForm pillars={surveyPillars} />
  );
}
