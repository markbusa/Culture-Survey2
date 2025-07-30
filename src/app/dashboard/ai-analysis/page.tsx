import AiAnalysisClient from "@/components/ai/ai-analysis-client";
import { getAllSurveyComments } from "@/lib/data";

export default async function AiAnalysisPage() {
  const comments = await getAllSurveyComments();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          AI Comment Analysis
        </h2>
        <p className="text-muted-foreground">
          Use AI to uncover themes, sentiment, and insights from all submitted survey comments.
        </p>
      </div>
      <AiAnalysisClient comments={comments} />
    </div>
  );
}
