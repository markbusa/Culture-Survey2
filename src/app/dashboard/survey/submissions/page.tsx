import { getAllSurveySubmissions } from "@/lib/data";
import { SubmissionsClient } from "@/components/dashboard/submissions-client";

export default async function SurveySubmissionsPage() {
  const submissions = await getAllSurveySubmissions();
  return <SubmissionsClient submissions={submissions} />;
}
