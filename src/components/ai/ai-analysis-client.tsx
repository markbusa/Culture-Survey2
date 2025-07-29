'use client'

import { useState } from 'react'
import { useFormState } from 'react-dom'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { placeholderComments } from '@/lib/placeholder-data'
import { analyzeCommentsAction } from '@/lib/actions'
import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments'
import { Bot, Quote, Sparkles, TrendingUp } from 'lucide-react'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'

const initialState: {
  data?: AnalyzeCommentsOutput
  error?: string
} = {}

function AnalysisResults({ data }: { data: AnalyzeCommentsOutput }) {
  const themes = data.themes?.split(',').map(theme => theme.trim());

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Themes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {themes?.map((theme, i) => <Badge key={i} variant="secondary">{theme}</Badge>)}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Sentiment</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">{data.sentiment}</p>
        </CardContent>
      </Card>
      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center gap-2">
          <Quote className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Significant Quotes</CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
            {data.significantQuotes}
          </blockquote>
        </CardContent>
      </Card>
       <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline">Chart Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{data.charts}</p>
        </CardContent>
      </Card>
    </div>
  )
}

function LoadingSkeleton() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-8 w-1/3" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
                <CardContent><Skeleton className="h-8 w-1/4" /></CardContent>
            </Card>
            <Card className="md:col-span-2">
                <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
                <CardContent><Skeleton className="h-16 w-full" /></CardContent>
            </Card>
             <Card className="md:col-span-2">
                <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
                <CardContent><Skeleton className="h-10 w-full" /></CardContent>
            </Card>
        </div>
    )
}


export default function AiAnalysisClient() {
  const [state, formAction] = useFormState(analyzeCommentsAction, initialState)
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
                Comments
              </label>
              <Textarea
                id="comments"
                name="comments"
                placeholder="Paste comments here..."
                rows={10}
                defaultValue={placeholderComments}
                className="bg-background"
                required
              />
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

      {state?.error && <p className="text-destructive">{state.error}</p>}
      
      {state?.data && !pending && <AnalysisResults data={state.data} />}
    </div>
  )
}
