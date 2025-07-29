import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileUp, ListChecks } from "lucide-react";
import { Input } from "@/components/ui/input";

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
            Import and manage the questions for your culture audits. You can
            upload DOCX, CSV, or other supported formats.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4 rounded-lg border border-dashed p-6">
            <div className="text-center">
              <FileUp className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">
                Import a new question bank
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Drag & drop a file here or click to select a file.
              </p>
            </div>
            <Input type="file" className="bg-background" />
          </div>
          <div className="flex justify-end">
            <Button variant="accent">Upload File</Button>
          </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Default Question Set</CardTitle>
          <CardDescription>
            This is the default question set that comes with Culture Compass.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                The default question set is pre-loaded. You can view or replace it by uploading a new file above.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
