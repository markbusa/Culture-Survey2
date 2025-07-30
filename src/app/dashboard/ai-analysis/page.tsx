
"use client";

import { useState, useMemo, useActionState } from 'react';
import AiAnalysisClient from "@/components/ai/ai-analysis-client";
import { getAllSurveySubmissions, getAllSurveyComments } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { analyzeCommentsAction } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AnalysisResults } from '@/components/ai/ai-analysis-results';

type Submission = {
  id: string;
  intervieweeName: string;
  organisationName: string;
  role: string;
  department: string;
  location: string;
  submittedAt: Date | null;
  templateName: string;
  answers: Record<string, any>;
};

const LoadingSkeleton = () => (
    <div className="space-y-6">
        <Card>
            <CardContent className="p-6">
                <Skeleton className="h-24 w-full" />
            </CardContent>
        </Card>
    </div>
);

export default function AiAnalysisPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filters, setFilters] = useState({
    name: "",
    department: "all",
    location: "all",
    surveyName: "all",
  });
  const [comments, setComments] = useState('');
  const [prompt, setPrompt] = useState('Summarize the key themes and overall sentiment.');
  const [isLoading, setIsLoading] = useState(true);

  const [state, formAction, isPending] = useActionState(analyzeCommentsAction, {});

  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const fetchedSubmissions = await getAllSurveySubmissions(true) as Submission[];
      setSubmissions(fetchedSubmissions);
      setIsLoading(false);
    };
    fetchData();
  }, []);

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

  React.useEffect(() => {
    const newComments = getAllSurveyComments(filteredSubmissions);
    setComments(newComments);
  }, [filteredSubmissions]);
  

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
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('comments', comments);
    formAction(formData);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          AI Comment Analysis
        </h2>
        <p className="text-muted-foreground">
          Use AI to uncover themes, sentiment, and insights from submitted survey comments.
        </p>
      </div>

       <Card>
        <CardContent className="p-6">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center flex-wrap">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Filter by name..."
                  className="pl-10"
                  value={filters.name}
                  onChange={(e) => handleFilterChange("name", e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Select
                onValueChange={(value) => handleFilterChange("surveyName", value)}
                defaultValue="all"
                disabled={isLoading}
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
                disabled={isLoading}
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
                disabled={isLoading}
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
            </div>
            <p className="text-sm text-muted-foreground mb-4">
                Showing comments from {filteredSubmissions.length} of {submissions.length} total submissions.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label htmlFor="comments" className="font-medium">
                        Filtered Survey Comments
                    </label>
                    {isLoading ? (
                      <Skeleton className="h-40 w-full" />
                    ) : (
                      <Textarea
                          id="comments"
                          name="comments"
                          placeholder="Comments from filtered submissions will appear here..."
                          rows={10}
                          value={comments}
                          className="bg-background"
                          readOnly
                      />
                    )}
                </div>
                <div className="space-y-2">
                    <label htmlFor="prompt" className="font-medium">
                        Analysis Prompt
                    </label>
                    <Input
                        id="prompt"
                        name="prompt"
                        placeholder="e.g., 'What are the main concerns about work-life balance?'"
                        required
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                </div>
                <div className="flex justify-end">
                    <Button type="submit" variant="accent" disabled={isPending || isLoading}>
                        {isPending ? 'Analyzing...' : 'Run Analysis'}
                        {isPending && <Bot className="ml-2 h-4 w-4 animate-spin" />}
                    </Button>
                </div>
            </form>
        </CardContent>
      </Card>
      
      {isPending && <LoadingSkeleton />}

      {state?.error && !isPending && (
        <Alert variant="destructive">
          <AlertTitle>Analysis Failed</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      
      {state?.data && !isPending && <AnalysisResults data={state.data} />}
    </div>
  );
}
