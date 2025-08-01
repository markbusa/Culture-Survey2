
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ListChecks, UploadCloud } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Settings
        </h2>
        <p className="text-muted-foreground">
          Manage your question banks and application settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ListChecks className="h-6 w-6" />
            Question Banks
          </CardTitle>
          <CardDescription>
            Manage the questions for your culture audits. You can import custom
            questions from a CSV file to create new survey templates.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <Alert>
                <UploadCloud className="h-4 w-4" />
                <AlertTitle>Import Custom Questions</AlertTitle>
                <AlertDescription>
                    To add a new question bank, prepare a CSV file with columns for 'pillar', 'question_id', 'question_text', and 'question_type'. Then, use the import functionality.
                </AlertDescription>
            </Alert>
            <div className="flex justify-end">
                <Button variant="accent" disabled>Import from CSV (Coming Soon)</Button>
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Default Question Set</CardTitle>
          <CardDescription>
            This is the default question set that comes pre-loaded with Culture Compass. It is used for the "Default Culture Audit" survey template.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                You can view the default questions when creating a new survey from a template or by examining the code in <code className="bg-muted px-1 py-0.5 rounded-sm">src/lib/survey-questions.ts</code>.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
