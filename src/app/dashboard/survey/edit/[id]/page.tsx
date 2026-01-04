
import { getSurveyTemplateById } from "@/lib/data";
import { SurveyBuilder } from "@/components/dashboard/survey-builder";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";


export default async function EditSurveyPage({ params }: { params: { id: string } }) {
  // 'default' template is not editable
  if (params.id === 'default') {
    return (
      <Card className="m-auto mt-8 max-w-lg text-center">
        <CardHeader>
          <CardTitle className="flex justify-center">
            <ShieldAlert className="h-12 w-12 text-destructive"/>
          </CardTitle>
          <CardTitle>Cannot Edit Default Survey</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">The default survey template cannot be modified. Please create a new survey if you wish to make changes.</p>
        </CardContent>
      </Card>
    )
  }
  
  const surveyTemplate = await getSurveyTemplateById(params.id);

  if (!surveyTemplate) {
    notFound();
  }

  return <SurveyBuilder initialData={surveyTemplate} />;
}
