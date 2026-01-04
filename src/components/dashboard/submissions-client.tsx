"use client";

import { useState, useMemo } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Eye, Search } from "lucide-react";
import Link from "next/link";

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
    department: "all",
    location: "all",
    surveyName: "all",
  });

  const handleFilterChange = (
    type: "name" | "department" | "location" | "surveyName",
    value: string
  ) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((submission) => {
      const nameMatch = submission.intervieweeName
        .toLowerCase()
        .includes(filters.name.toLowerCase());
      const departmentMatch =
        filters.department === "all" ||
        submission.department === filters.department;
      const locationMatch =
        filters.location === "all" || submission.location === filters.location;
       const surveyNameMatch =
        filters.surveyName === "all" || submission.templateName === filters.surveyName;
      return nameMatch && departmentMatch && locationMatch && surveyNameMatch;
    });
  }, [submissions, filters]);

  const departments = useMemo(
    () => [...new Set(submissions.map((s) => s.department).filter(Boolean))],
    [submissions]
  );
  const locations = useMemo(
    () => [...new Set(submissions.map((s) => s.location).filter(Boolean))],
    [submissions]
  );
  const surveyNames = useMemo(
    () => [...new Set(submissions.map((s) => s.templateName).filter(Boolean))],
    [submissions]
  );

  return (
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
          <Select
            onValueChange={(value) => handleFilterChange("department", value)}
            defaultValue="all"
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            onValueChange={(value) => handleFilterChange("location", value)}
            defaultValue="all"
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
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
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/dashboard/survey/submissions/${submission.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                    </Link>
                  </Button>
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
  );
}