
"use client";

import React, { useState, useMemo, useActionState, useEffect } from 'react';
import { getAllSurveySubmissions, getSurveyTemplates } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { Search, Loader2, Info } from 'lucide-react';
import { analyzeCommentsAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AnalysisResults } from '@/components/ai/ai-analysis-results';
import { sampleAnalysisData } from '@/lib/sample-analysis-data';

type Submission = {
  id: string;
  intervieweeName: string;
  role: string;
  department: string;
  location: string;
  submittedAt: string | null;
  rawSubmittedAt: Date | null;
  templateName: string;
  templateId: string;
  answers?: any; // For sample data
};

type Template = {
    id: string;
    name: string;
    createdAt: Date | null;
    pillarCount: number;
    questionCount: number;
}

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
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filters, setFilters] = useState({
    name: "",
    surveyName: "all",
  });
  const [prompt, setPrompt] = useState('Summarize the key themes and overall sentiment.');
  const [isLoading, setIsLoading] = useState(true);
  const [usingSampleData, setUsingSampleData] = useState(false);

  const [state, formAction, isPending] = useActionState(analyzeCommentsAction, {});

  useEffect(() => {
    const fetchData = async () => {
        setIsLoading(true);
        const [fetchedSubmissions, fetchedTemplates] = await Promise.all([
            getAllSurveySubmissions(true),
            getSurveyTemplates()
        ]);
        
        if (fetchedSubmissions.length === 0) {
            setUsingSampleData(true);
        } else {
            setSubmissions(fetchedSubmissions as Submission[]);
            setUsingSampleData(false);
        }
        
        setTemplates(fetchedTemplates);
        setIsLoading(false);
    }
    fetchData();
  }, []);

  const handleFilterChange = (
    type: "name" | "surveyName",
    value: string
  ) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  const filteredSubmissions = useMemo(() => {
    if (usingSampleData || isLoading) return [];
    return submissions.filter((submission) => {
      const nameMatch = submission.intervieweeName
        .toLowerCase()
        .includes(filters.name.toLowerCase());
       const surveyNameMatch =
        filters.surveyName === "all" || submission.templateName === filters.surveyName;
      return nameMatch && surveyNameMatch;
    });
  }, [submissions, filters, isLoading, usingSampleData]);
  
  const surveyNames = useMemo(
    () => {
        if (usingSampleData) return [];
        const submissionTemplateIds = new Set(submissions.map(s => s.templateId));
        const names = templates
            .filter(t => submissionTemplateIds.has(t.id))
            .map(t => t.name)
            .filter(Boolean);
        return [...new Set(names)];
    },
    [submissions, templates, usingSampleData]
  );
  
  const submissionsToAnalyze = usingSampleData ? sampleAnalysisData : filteredSubmissions;
  const analysisTargetDescription = usingSampleData 
    ? "the provided sample data set."
    : `${filteredSubmissions.length} of ${submissions.length} total submissions.`;

  if (isLoading) {
    return (
         <div className="flex h-full w-full items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Loading submissions...</p>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-3xl font-semibold tracking-tight">
          AI Submission Analysis
        </h2>
        <p className="text-muted-foreground">
          Use AI to uncover themes, sentiment, and insights from submitted survey data.
        </p>
      </div>

       {usingSampleData && (
          <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Using Sample Data</AlertTitle>
              <AlertDescription>
                  No survey submissions were found in your database. Using a sample data summary for analysis.
              </AlertDescription>
          </Alert>
       )}

       <Card>
        <CardContent className="p-6">
            {!usingSampleData && (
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
                </div>
            )}

            <form action={formAction} className="space-y-6">
                <input type="hidden" name="submissions" value={JSON.stringify(submissionsToAnalyze)} />
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label htmlFor="prompt" className="font-medium">
                            Analysis Prompt
                        </label>
                        <p className="text-sm text-muted-foreground">
                            Analyzing {analysisTargetDescription}
                        </p>
                    </div>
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
                    <Button type="submit" variant="accent" disabled={isPending || isLoading || (!usingSampleData && filteredSubmissions.length === 0)}>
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
      
      {state?.data && !isPending && <AnalysisResults data={state.data} rawSubmissions={JSON.stringify(submissionsToAnalyze)} prompt={prompt} filters={{name: filters.name, surveyName: filters.surveyName, department: 'all', location: 'all'}}/>}

      {!isPending && !state?.data && !state?.error && !usingSampleData && filteredSubmissions.length === 0 && (
          <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                  No survey submissions match your current filters. Select a survey and other criteria to begin.
              </CardContent>
          </Card>
      )}
    </div>
  );
}
