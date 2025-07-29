import AiAnalysisClient from "@/components/ai/ai-analysis-client";

export default function AiAnalysisPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          AI Comment Analysis
        </h2>
        <p className="text-muted-foreground">
          Use AI to uncover themes, sentiment, and insights from open-text feedback.
        </p>
      </div>
      <AiAnalysisClient />
    </div>
  );
}
