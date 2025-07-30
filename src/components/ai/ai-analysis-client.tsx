'use client'

import { useState, useActionState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { analyzeCommentsAction } from '@/lib/actions'
import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments'
import { Bot, Cloud, Hash, Map, MessageSquareText } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'
import { HeatmapChart } from './sentiment-heatmap-chart'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert'

const initialState: {
  data?: AnalyzeCommentsOutput
  error?: string
} = {}

function AnalysisResults({ data }: { data: AnalyzeCommentsOutput }) {
  const tags = data.tags?.split(',').map(tag => tag.trim());
  const wordCloudTerms = data.wordCloud?.split(',').map(term => term.trim());

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <MessageSquareText className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Narrative Summary</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{data.narrativeSummary}</p>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
            <Cloud className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Word Cloud Terms</CardTitle>
            </CardHeader>
            <CardContent>
            <div className="flex flex-wrap gap-2">
                {wordCloudTerms?.map((term, i) => <Badge key={i} variant="secondary">{term}</Badge>)}
            </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
            <Hash className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Thematic Tags</CardTitle>
            </CardHeader>
            <CardContent>
             <div className="flex flex-wrap gap-2">
                {tags?.map((tag, i) => <Badge key={i}>{tag}</Badge>)}
            </div>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <Map className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Sentiment Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
            <HeatmapChart data={data.sentimentHeatmap || []} />
        </CardContent>
      </Card>
    </div>
  )
}

function LoadingSkeleton() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader><Skeleton className="h-6 w-1/4" /></CardHeader>
                <CardContent><Skeleton className="h-24 w-full" /></CardContent>
            </Card>
             <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-8 w-1/3" />
                            <Skeleton className="h-8 w-1/4" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                    <CardContent className="space-y-2">
                       <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-8 w-1/3" />
                            <Skeleton className="h-8 w-1/4" />
                            <Skeleton className="h-8 w-1/3" />
                        </div>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
                <CardContent><Skeleton className="h-24 w-full" /></CardContent>
            </Card>
        </div>
    )
}


export default function AiAnalysisClient({ comments }: { comments: string }) {
  const [state, formAction] = useActionState(analyzeCommentsAction, initialState)
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    const formData = new FormData(event.currentTarget);
    await formAction(formData);
    setPending(false);
  };


  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="comments" className="font-medium">
                Survey Comments
              </label>
              <Textarea
                id="comments"
                name="comments"
                placeholder="Paste comments here..."
                rows={10}
                defaultValue={comments}
                className="bg-background"
                required
                readOnly
              />
              <p className="text-sm text-muted-foreground">
                Showing all open-ended comments from submitted surveys.
              </p>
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
                defaultValue="Summarize the key themes and overall sentiment."
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="accent" disabled={pending}>
                {pending ? 'Analyzing...' : 'Run Analysis'}
                {pending && <Bot className="ml-2 h-4 w-4 animate-spin" />}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {pending && <LoadingSkeleton />}

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Analysis Failed</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      
      {state?.data && !pending && <AnalysisResults data={state.data} />}
    </div>
  )
}
