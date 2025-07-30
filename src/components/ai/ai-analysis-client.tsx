'use client'

import { useState, useActionState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { analyzeCommentsAction } from '@/lib/actions'
import { Bot } from 'lucide-react'
import { Skeleton } from '../ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '../ui/alert'
import { AnalysisResults } from './ai-analysis-results'

const initialState: {
  data?: any
  error?: string
} = {}

function LoadingSkeleton() {
    return (
        <div className="space-y-6">
            <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-24 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}

export default function AiAnalysisClient({ comments }: { comments: string }) {
  const [state, formAction, isPending] = useActionState(analyzeCommentsAction, initialState)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formAction(formData);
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
              <Button type="submit" variant="accent" disabled={isPending}>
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
  )
}
