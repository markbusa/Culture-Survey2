
"use client";

import { useState, useMemo, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Eye, MoreHorizontal, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteSurveySubmissionAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";


type Submission = {
  id: string;
  intervieweeName: string;
  organisationName: string;
  role: string;
  department: string;
  location: string;
  submittedAt: string | null;
  templateName: string;
};

type SubmissionsClientProps = {
  submissions: Submission[];
};

export function SubmissionsClient({ submissions }: SubmissionsClientProps) {
  const [filters, setFilters] = useState({
    name: "",
    surveyName: "all",
  });
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { toast } = useToast();

  const handleFilterChange = (
    type: "name" | "surveyName",
    value: string
  ) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const nameMatch = submission.intervieweeName
        .toLowerCase()
        .includes(filters.name.toLowerCase());
       const surveyNameMatch =
        filters.surveyName === "all" || submission.templateName === filters.surveyName;
      return nameMatch && surveyNameMatch;
    });
  }, [submissions, filters]);

  const surveyNames = useMemo(
    () => [...new Set(submissions.map((s) => s.templateName).filter(Boolean))],
    [submissions]
  );
  
  const handleDelete = (submissionId: string) => {
    setDeletingId(submissionId);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!deletingId) return;

    startTransition(async () => {
      const result = await deleteSurveySubmissionAction(deletingId);
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Submission has been deleted.",
        });
      }
      setShowDeleteDialog(false);
      setDeletingId(null);
    });
  };


  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Survey Submissions</CardTitle>
          <CardDescription>
            A list of all completed survey submissions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Filter by name..."
                className="pl-10"
                value={filters.name}
                onChange={(e) => handleFilterChange("name", e.target.value)}
              />
            </div>
            <Select
              onValueChange={(value) => handleFilterChange("surveyName", value)}
              defaultValue="all"
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Survey Name" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Surveys</SelectItem>
                {surveyNames.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Export as CSV</DropdownMenuItem>
                <DropdownMenuItem>Export as PDF</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Interviewee Name</TableHead>
                <TableHead>Survey</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Submission Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubmissions.map((submission) => (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium">
                    {submission.intervieweeName}
                  </TableCell>
                  <TableCell>{submission.templateName}</TableCell>
                  <TableCell>{submission.department || "N/A"}</TableCell>
                  <TableCell>{submission.location || "N/A"}</TableCell>
                  <TableCell>
                    {submission.submittedAt || "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm" className="mr-2">
                      <Link href={`/dashboard/survey/submissions/${submission.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                      </Link>
                    </Button>
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">More actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => handleDelete(submission.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredSubmissions.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-muted-foreground"
                  >
                    No matching submissions found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this survey submission.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={isPending}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
