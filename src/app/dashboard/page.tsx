

import { getRecentSurveysWithSubmissions } from "@/lib/data";
import { RecentSurveyCard } from "@/components/dashboard/recent-survey-card";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";

export default async function DashboardPage() {
    const recentSurveys = await getRecentSurveysWithSubmissions(4);

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h2 className="font-headline text-3xl font-semibold tracking-tight">
                    Recent Surveys
                </h2>
                <p className="text-muted-foreground">
                    An overview of your organization's most recent survey activity.
                </p>
            </div>
            {recentSurveys.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {recentSurveys.map((survey) => (
                        <RecentSurveyCard key={survey.id} survey={survey} />
                    ))}
                </div>
            ) : (
                <Card className="mt-4">
                    <CardHeader>
                        <CardTitle>No Surveys Found</CardTitle>
                        <CardDescription>
                            There are no survey submissions yet. Once you collect some data, you'll see an overview here.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            You can start by taking a survey from the 'Survey' section in the sidebar.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
