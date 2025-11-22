
import {
  getEngagementByDepartment,
  getPillarScores,
  getSatisfactionTrends,
  getSentimentOverTime,
  getSurveyResponseRate,
} from "@/lib/data";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardOverviewPage() {
  const engagementByDepartmentData = await getEngagementByDepartment();
  const responseRateData = await getSurveyResponseRate();
  const satisfactionTrendsData = await getSatisfactionTrends();
  const sentimentOverTimeData = await getSentimentOverTime();
  const pillarScores = await getPillarScores();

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
