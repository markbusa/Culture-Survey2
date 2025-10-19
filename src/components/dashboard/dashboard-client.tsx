
'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileDown, SlidersHorizontal, Loader } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useState, useTransition, Suspense } from "react";
import { generateReportAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";


const ChartSkeleton = () => <Skeleton className="h-[250px] w-full" />;

const EngagementByDepartmentChart = dynamic(
  () => import("@/components/dashboard/pie-chart-card").then(mod => mod.EngagementByDepartmentChart),
  {
    ssr: false,
    loading: () => <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>,
  }
);

const SatisfactionTrendChart = dynamic(
  () => import("@/components/dashboard/trend-chart-card").then(mod => mod.SatisfactionTrendChart),
  {
    ssr: false,
    loading: () => <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>,
  }
);

const ResponseRateChart = dynamic(
  () => import("@/components/dashboard/bar-chart-card").then(mod => mod.ResponseRateChart),
  {
    ssr: false,
    loading: () => <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>,
  }
);

const SentimentOverTimeChart = dynamic(
  () => import("@/components/dashboard/overview-chart").then(mod => mod.SentimentOverTimeChart),
  {
    ssr: false,
    loading: () => <ChartSkeleton />,
  }
);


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

export function DashboardClient({
    engagementByDepartmentData,
    responseRateData,
    satisfactionTrendsData,
    sentimentOverTimeData,
    pillarScores
}: DashboardClientProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  const handleDownloadCsv = () => {
    const headers = [
      "DataType",
      "Name/Pillar/Month",
      "Score/Value/Positive",
      "Classification/Fill/Neutral",
      "Negative"
    ];

    const pillarRows = pillarScores.map(p => 
      ['Pillar Score', p.pillar, p.score.toFixed(2), p.classification.label, '']
    );

    const engagementRows = engagementByDepartmentData.map(d => 
      ['Engagement by Department', d.name, d.value, '', '']
    );
    
    const sentimentRows = sentimentOverTimeData.map(d =>
        ['Sentiment Over Time', d.date, d.positive, d.neutral, d.negative]
    );

    const satisfactionRows = satisfactionTrendsData.map(d => 
        ['Satisfaction Trend', d.month, d.satisfaction, d.engagement, '']
    );

    const allRows = [
      headers,
      ...pillarRows,
      ...engagementRows,
      ...sentimentRows,
      ...satisfactionRows,
    ];
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + allRows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "culture_compass_dashboard_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleDownloadReport = (format: "docx" | "pdf") => {
    startTransition(async () => {
        toast({
            title: "Generating Report...",
            description: `Your ${format.toUpperCase()} report is being created. This might take a moment.`,
        });

        const reportData = {
            pillarScores,
            engagementByDepartmentData,
            sentimentOverTimeData,
            satisfactionTrendsData,
        }

        const result = await generateReportAction({ reportData, format });
        
        if (result.error) {
            toast({
                title: "Report Generation Failed",
                description: result.error,
                variant: "destructive",
            });
        } else if (result.data) {
             const mimeType = format === 'docx' 
                ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' 
                : 'application/pdf';
            const b64toBlob = (b64Data: string, contentType='', sliceSize=512) => {
                const byteCharacters = atob(b64Data);
                const byteArrays = [];
                for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
                    const slice = byteCharacters.slice(offset, offset + sliceSize);
                    const byteNumbers = new Array(slice.length);
                    for (let i = 0; i < slice.length; i++) {
                        byteNumbers[i] = slice.charCodeAt(i);
                    }
                    const byteArray = new Uint8Array(byteNumbers);
                    byteArrays.push(byteArray);
                }
                return new Blob(byteArrays, {type: contentType});
            }

            const blob = b64toBlob(result.data, mimeType);
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `culture_compass_report.${format}`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            toast({
                title: "Report Downloaded",
                description: `Your ${format.toUpperCase()} report has been successfully downloaded.`,
            });
        }
    });
  };


  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-headline text-3xl font-semibold tracking-tight">
            Culture Dashboard
          </h2>
          <p className="text-muted-foreground">
            An overview of your organization's health.
          </p>
        </div>
        <div className="flex items-center gap-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-4" align="end">
              <div className="grid grid-cols-1 gap-4">
                 <div>
                    <label className="text-sm font-medium">Department</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Departments" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="hr">HR</SelectItem>
                        <SelectItem value="support">Support</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                 <div>
                    <label className="text-sm font-medium">Cadre / Job Level</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Levels" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="entry">Entry-Level</SelectItem>
                        <SelectItem value="mid">Mid-Level</SelectItem>
                        <SelectItem value="senior">Senior-Level</SelectItem>
                        <SelectItem value="management">Management</SelectItem>
                        <SelectItem value="executive">Executive</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                  <div>
                    <label className="text-sm font-medium">Tenure</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Tenures" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="all">All Tenures</SelectItem>
                         <SelectItem value="<1">Less than 1 year</SelectItem>
                         <SelectItem value="1-3">1-3 years</SelectItem>
                         <SelectItem value="3-5">3-5 years</SelectItem>
                         <SelectItem value="5+">5+ years</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                  <div>
                    <label className="text-sm font-medium">Age Group</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Ages" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="all">All Ages</SelectItem>
                         <SelectItem value="18-25">18-25</SelectItem>
                         <SelectItem value="26-35">26-35</SelectItem>
                         <SelectItem value="36-45">36-45</SelectItem>
                         <SelectItem value="46+">46+</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                 <div>
                    <label className="text-sm font-medium">Supervisor vs Direct Report</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Roles" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="all">All Roles</SelectItem>
                         <SelectItem value="supervisor">Is Supervisor</SelectItem>
                         <SelectItem value="direct-report">Is Direct Report</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
                 <div>
                    <label className="text-sm font-medium">Location</label>
                     <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="All Locations" />
                      </SelectTrigger>
                      <SelectContent>
                         <SelectItem value="all">All Locations</SelectItem>
                         <SelectItem value="sf">San Francisco</SelectItem>
                         <SelectItem value="ny">New York</SelectItem>
                         <SelectItem value="remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="w-full sm:w-auto" variant="accent" disabled={isPending}>
                {isPending ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <FileDown className="mr-2 h-4 w-4" />
                )}
                {isPending ? "Generating..." : "Download Report"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => handleDownloadReport("docx")} disabled={isPending}>Export as DOCX</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => handleDownloadReport("pdf")} disabled={true}>Export as PDF (Coming Soon)</DropdownMenuItem>
              <DropdownMenuItem onSelect={handleDownloadCsv} disabled={isPending}>Export as CSV</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Sentiment Overview</CardTitle>
            <CardDescription>
              Positive, neutral, and negative sentiment trends over the last 6 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<ChartSkeleton />}>
              <SentimentOverTimeChart data={sentimentOverTimeData}/>
            </Suspense>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Suspense fallback={<Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>}>
          <EngagementByDepartmentChart data={engagementByDepartmentData} />
        </Suspense>
        <Suspense fallback={<Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>}>
          <ResponseRateChart data={responseRateData} />
        </Suspense>
        <Suspense fallback={<Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>}>
          <SatisfactionTrendChart data={satisfactionTrendsData} />
        </Suspense>
      </div>

       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Pillar Functionality</CardTitle>
          <CardDescription>
            Average scores and functionality classification for each cultural pillar.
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
                  <TableCell className="text-right">{pillar.score.toFixed(2)}%</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={pillar.classification.variant as any}>{pillar.classification.label}</Badge>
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

    