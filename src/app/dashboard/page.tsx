
import { getAllSurveySubmissions } from "@/lib/data";
import { getEngagementByDepartment, getSurveyResponseRate, getSatisfactionTrends, getSentimentOverTime, getPillarScores } from "@/lib/data";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
    // Fetch all submissions once to avoid multiple database reads
    const allSubmissions = await getAllSurveySubmissions(true);

    const [
        engagementByDepartmentData,
        responseRateData,
        satisfactionTrendsData,
        sentimentOverTimeData,
        pillarScores,
    ] = await Promise.all([
        getEngagementByDepartment(allSubmissions),
        getSurveyResponseRate(allSubmissions),
        getSatisfactionTrends(allSubmissions),
        getSentimentOverTime(allSubmissions),
        getPillarScores(allSubmissions),
    ]);

  return (
    <DashboardClient
      engagementByDepartmentData={engagementByDepartmentData}
      responseRateData={responseRateData}
      satisfactionTrendsData={satisfactionTrendsData}
      sentimentOverTimeData={sentimentOverTimeData}
      pillarScores={pillarScores}
    />
  );
}
