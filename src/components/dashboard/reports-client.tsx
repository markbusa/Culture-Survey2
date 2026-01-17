
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { generateReportAction } from "@/lib/actions";

type Report = {
  id: string;
  name: string;
  createdAt: string;
  type: string;
  reportData: any;
  format?: 'docx' | 'pdf';
};

export function ReportsClient({ reports }: { reports: Report[] }) {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState<string | null>(null);

  const handleDownloadClick = async (report: Report) => {
    if (report.type !== 'Dashboard Export') {
        toast({
            title: "Download Not Available",
            description: "DOCX export for AI-generated reports is being updated to support the new report format. Please check back later.",
            variant: "default",
        });
        return;
    }
      
    setIsDownloading(report.id);
    toast({
      title: "Download In Progress",
      description: `Generating and downloading "${report.name}"... This may take a moment.`,
    });

    let result;
    if (report.type === 'Dashboard Export') {
        result = await generateReportAction({ reportData: report.reportData, format: 'docx' });
    }
    // AI Report download logic would go here once re-implemented


    if (result && result.error) {
      toast({
        title: "Download Failed",
        description: result.error,
        variant: "destructive",
      });
    } else if (result && result.data) {
      const mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      const b64toBlob = (b64Data: string, contentType = '', sliceSize = 512) => {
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
        return new Blob(byteArrays, { type: contentType });
      };

      const blob = b64toBlob(result.data, mimeType);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const fileName = `${report.name.replace(/ /g, '_')}.docx`;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast({
        title: "Report Downloaded",
        description: `Your report has been successfully downloaded as ${fileName}.`,
      });
    }

    setIsDownloading(null);
  };

  return (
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
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                     <FileText className="h-4 w-4 text-muted-foreground"/> {report.name}
                  </TableCell>
                  <TableCell>{report.createdAt}</TableCell>
                  <TableCell>{report.type}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDownloadClick(report)}
                      disabled={isDownloading === report.id || report.type === 'AI Full Report'}
                      title={report.type === 'AI Full Report' ? 'Download for AI Reports is temporarily disabled' : 'Download Report'}
                    >
                      {isDownloading === report.id ? <Loader2 className="h-4 w-4 animate-spin"/> : <Download className="h-4 w-4" />}
                       <span className="sr-only">Download</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {reports.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                        No reports have been generated yet.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
  );
}
