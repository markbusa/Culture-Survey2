import { getSurveyTemplates } from "@/lib/data";
import { SurveyTemplatesClient } from "@/components/dashboard/survey-templates-client";

export default async function SurveyTemplatesPage() {
  const templates = await getSurveyTemplates();
  return <SurveyTemplatesClient templates={templates} />;
}
