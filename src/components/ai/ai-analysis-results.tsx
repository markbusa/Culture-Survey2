
'use client';

import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';
import { Bot, Lightbulb, ThumbsUp, TrafficCone, Users, FileText, Anchor, UserCheck, Milestone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';


export function AnalysisResults({ data }: { data: AnalyzeCommentsOutput }) {
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{data.executiveSummary}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <ThumbsUp className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Key Areas of Dysfunction</CardTitle>
        </CardHeader>
        <CardContent>
            <Accordion type="multiple" className="w-full space-y-4">
                {data.keyAreasOfDysfunction?.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="rounded-lg border bg-muted/20 px-4">
                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                            <div className='flex items-center gap-4'>
                                <Badge variant="destructive">{item.keyStatistic}</Badge>
                                <span>{item.title}</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-2">
                            <p className="text-muted-foreground whitespace-pre-wrap">{item.summaryParagraph}</p>
                            <div>
                                <h4 className="font-semibold mb-2">Transformation Recommendations:</h4>
                                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                                    {item.transformationRecommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>

       <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <Anchor className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Root Cause Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h3 className="font-semibold text-lg flex items-center gap-2"><Milestone className="h-5 w-5" /> Historical Context</h3>
                <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{data.rootCauseAnalysis?.historicalContext}</p>
            </div>
             <div>
                <h3 className="font-semibold text-lg flex items-center gap-2"><UserCheck className="h-5 w-5" /> Leadership Context</h3>
                <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{data.rootCauseAnalysis?.leadershipContext}</p>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Department-Specific Analysis</CardTitle>
        </CardHeader>
        <CardContent>
             <Accordion type="multiple" className="w-full space-y-4">
                {data.departmentSpecificAnalysis?.map((item, index) => (
                    <AccordionItem value={`dept-${index}`} key={index} className="rounded-lg border bg-muted/20 px-4">
                        <AccordionTrigger className="text-lg font-semibold hover:no-underline">{item.departmentName}</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-2">
                            <p className="text-muted-foreground whitespace-pre-wrap">{item.summaryOfFindings}</p>
                            <div>
                                <h4 className="font-semibold mb-2">Transformation Recommendations:</h4>
                                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                                    {item.transformationRecommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                                </ul>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <Lightbulb className="h-6 w-6 text-primary" />
                <CardTitle className="font-headline">Cultural Bright Spots</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4 text-muted-foreground">
                    {data.positiveFindings?.map((item, i) => (
                        <li key={i} className="flex gap-4">
                            <Badge variant="secondary" className="h-fit">{item.statistic}</Badge>
                            <div>
                                <h4 className="font-semibold text-foreground">{item.strength}</h4>
                                <p className="text-sm">{item.summary}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center gap-2">
                <TrafficCone className="h-6 w-6 text-primary" />
                <CardTitle className="font-headline">Transformation Roadblocks</CardTitle>
            </CardHeader>
            <CardContent>
                 <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                    {data.transformationRoadblocks?.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Summary of Employee Wishes</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Category</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Feedback / Suggestions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.summaryOfEmployeeWishes?.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{item.category}</TableCell>
                            <TableCell><Badge variant="secondary">{item.frequency}</Badge></TableCell>
                            <TableCell>{item.feedbackAndSuggestions}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader className="flex flex-row items-center gap-2">
            <UserCheck className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">Key Influencers</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2">
                 {data.keyInfluencers?.map((item, i) => <Badge key={i} variant="outline">{item}</Badge>)}
            </div>
        </CardContent>
      </Card>
    </div>
  )
}
