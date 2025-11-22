
'use client';

import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import dynamic from "next/dynamic";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ReportsAndFilters } from "@/components/dashboard/reports-and-filters";

type PillarScore = {
  pillar: string;
  score: number;
  classification: {
    label: string;
    variant: string;
  };
};

type EngagementData = {
  name: string;
  value: number;
  fill: string;
};

type SentimentData = {
    date: string;
    positive: number;
    neutral: number;
    negative: number;
}

type SatisfactionData = {
    month: string;
    satisfaction: number;
    engagement: number;
}

type DashboardClientProps = {
    engagementByDepartmentData: EngagementData[];
    responseRateData: any[];
    satisfactionTrendsData: SatisfactionData[];
    sentimentOverTimeData: SentimentData[];
    pillarScores: PillarScore[];
}

const ChartSkeleton = () => <Skeleton className="h-[250px] w-full" />;

const EngagementByDepartmentChart = dynamic(
  () =>
    import("@/components/dashboard/pie-chart-card").then(
      (mod) => mod.EngagementByDepartmentChart
    ),
  {
    ssr: false,
    loading: () => (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent>
          <ChartSkeleton />
        </CardContent>
      </Card>
    ),
  }
);

const SatisfactionTrendChart = dynamic(
  () =>
    import("@/components/dashboard/trend-chart-card").then(
      (mod) => mod.SatisfactionTrendChart
    ),
  {
    ssr: false,
    loading: () => (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent>
          <ChartSkeleton />
        </CardContent>
      </Card>
    ),
  }
);

const ResponseRateChart = dynamic(
  () =>
    import("@/components/dashboard/bar-chart-card").then(
      (mod) => mod.ResponseRateChart
    ),
  {
    ssr: false,
    loading: () => (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
        </CardHeader>
        <CardContent>
          <ChartSkeleton />
        </CardContent>
      </Card>
    ),
  }
);

const SentimentOverTimeChart = dynamic(
  () =>
    import("@/components/dashboard/overview-chart").then(
      (mod) => mod.SentimentOverTimeChart
    ),
  {
    ssr: false,
    loading: () => <ChartSkeleton />,
  }
);

export function DashboardClient({
    engagementByDepartmentData,
    responseRateData,
    satisfactionTrendsData,
    sentimentOverTimeData,
    pillarScores
}: DashboardClientProps) {

  const reportData = {
    pillarScores,
    engagementByDepartmentData,
    sentimentOverTimeData,
    satisfactionTrendsData,
  };
  
  return (
    <div className="flex flex-col gap-6">
      <ReportsAndFilters reportData={reportData} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Sentiment Overview</CardTitle>
            <CardDescription>
              Positive, neutral, and negative sentiment trends over the last 6
              months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<ChartSkeleton />}>
              <SentimentOverTimeChart data={sentimentOverTimeData} />
            </Suspense>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Suspense
          fallback={
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <ChartSkeleton />
              </CardContent>
            </Card>
          }
        >
          <EngagementByDepartmentChart data={engagementByDepartmentData} />
        </Suspense>
        <Suspense
          fallback={
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <ChartSkeleton />
              </CardContent>
            </Card>
          }
        >
          <ResponseRateChart data={responseRateData} />
        </Suspense>
        <Suspense
          fallback={
            <Card>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <ChartSkeleton />
              </CardContent>
            </Card>
          }
        >
          <SatisfactionTrendChart data={satisfactionTrendsData} />
        </Suspense>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Pillar Functionality</CardTitle>
          <CardDescription>
            Average scores and functionality classification for each cultural
            pillar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pillar</TableHead>
                <TableHead className="text-right">Average Score</TableHead>
                <TableHead className="text-right">Classification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pillarScores.map((pillar) => (
                <TableRow key={pillar.pillar}>
                  <TableCell className="font-medium">{pillar.pillar}</TableCell>
                  <TableCell className="text-right">
                    {pillar.score.toFixed(2)}%
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={pillar.classification.variant as any}>
                      {pillar.classification.label}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
