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
import { FileDown, SlidersHorizontal } from "lucide-react";
import { EngagementByDepartmentChart } from "@/components/dashboard/pie-chart-card";
import { SatisfactionTrendChart } from "@/components/dashboard/trend-chart-card";
import { ResponseRateChart } from "@/components/dashboard/bar-chart-card";
import { SentimentOverTimeChart } from "@/components/dashboard/overview-chart";
import { getEngagementByDepartment, getSurveyResponseRate, getSatisfactionTrends, getSentimentOverTime, getPillarScores } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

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
              <div className="space-y-4">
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
              <Button className="w-full sm:w-auto" variant="accent">
                <FileDown className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Export as DOCX</DropdownMenuItem>
              <DropdownMenuItem>Export as PDF</DropdownMenuItem>
              <DropdownMenuItem>Export as CSV</DropdownMenuItem>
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
            <SentimentOverTimeChart data={sentimentOverTimeData}/>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <EngagementByDepartmentChart data={engagementByDepartmentData} />
        <ResponseRateChart data={responseRateData} />
        <SatisfactionTrendChart data={satisfactionTrendsData} />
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
