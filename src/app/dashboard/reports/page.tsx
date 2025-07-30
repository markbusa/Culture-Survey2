
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

const generatedReports = [
  { id: 1, name: "Q2 2024 Culture Audit", date: "2024-07-15", type: "PDF" },
  { id: 2, name: "Engineering Dept. Deep Dive", date: "2024-07-10", type: "DOCX" },
  { id: 3, name: "Raw Sentiment Data", date: "2024-07-01", type: "CSV" },
  { id: 4, name: "Q1 2024 Culture Audit", date: "2024-04-15", type: "PDF" },
];

export default function ReportsPage() {
  const { toast } = useToast();

  const handleDownloadClick = (reportName: string) => {
    toast({
      title: "Download In Progress",
      description: `Downloading "${reportName}"... (This is a placeholder, functionality to be fully implemented).`,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          Reports
        </h2>
        <p className="text-muted-foreground">
          Download and manage your generated reports.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>
            Find all your previously generated culture reports here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Date Generated</TableHead>
                <TableHead>File Type</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {generatedReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                     <FileText className="h-4 w-4 text-muted-foreground"/> {report.name}
                  </TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>{report.type}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleDownloadClick(report.name)}>
                      <Download className="h-4 w-4" />
                       <span className="sr-only">Download</span>
                    </Button>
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
