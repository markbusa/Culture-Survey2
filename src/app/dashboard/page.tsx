
import { getEngagementByDepartment, getSurveyResponseRate, getSatisfactionTrends, getSentimentOverTime, getPillarScores } from "@/lib/data";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
    const [
        engagementByDepartmentData,
        responseRateData,
        satisfactionTrendsData,
        sentimentOverTimeData,
        pillarScores,
    ] = await Promise.all([
        getEngagementByDepartment(),
        getSurveyResponseRate(),
        getSatisfactionTrends(),
        getSentimentOverTime(),
        getPillarScores(),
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
