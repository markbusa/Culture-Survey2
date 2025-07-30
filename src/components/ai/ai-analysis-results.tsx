
'use client';

import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';
import { HeatmapChart } from './sentiment-heatmap-chart';
import { Bot, Cloud, Hash, Map, MessageSquareText } from 'lucide-react';


export function AnalysisResults({ data }: { data: AnalyzeCommentsOutput }) {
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
