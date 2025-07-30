
import { getSurveyTemplateById } from "@/lib/data";
import { notFound } from "next/navigation";
import { SurveyDisplayForm } from "@/components/dashboard/survey-display-form";

export default async function TakeSurveyPage({ params }: { params: { id: string } }) {
  const surveyTemplate = await getSurveyTemplateById(params.id);

  if (!surveyTemplate) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <h2 className="font-headline text-2xl font-semibold">{surveyTemplate.name}</h2>
      <SurveyDisplayForm template={surveyTemplate} />
    </div>
  );
}
