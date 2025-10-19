'use client';

import type { GenerateFullReportOutput } from '@/ai/flows/generate-full-report';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Separator } from '../ui/separator';

const SectionCard = ({ title, subtitle, children }: { title: string, subtitle?: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-xl">{title}</CardTitle>
            {subtitle && <CardDescription>{subtitle}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
);

const renderTextWithBreaks = (text: string) => {
    return text.split('\n').map((line, index) => (
        <span key={index}>
            {line}
            <br />
        </span>
    ));
}

export function FullReportDisplay({ data }: { data: GenerateFullReportOutput }) {
  if (!data) return null;

  return (
    <div className="space-y-8 font-body">
        
        {/* Part I: High-Level Findings */}
        <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold">Part I: High-Level Findings</h2>
            <SectionCard title="1. Introduction & Pre-Audit Context">
                <div className="space-y-2">
                    <h3 className="font-semibold">Objective</h3>
                    <p className="text-muted-foreground">{data.introductionAndContext?.objective}</p>
                    <h3 className="font-semibold pt-2">Pre-Audit Context</h3>
                    <p className="text-muted-foreground">{data.introductionAndContext?.preAuditContext}</p>
                </div>
            </SectionCard>
            <SectionCard title="2. Executive Summary">
                <p className="text-muted-foreground whitespace-pre-wrap">{data.executiveSummary}</p>
            </SectionCard>
        </div>

        <Separator />

        {/* Part II: Detailed Analysis */}
        <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold">Part II: Detailed Analysis & The Full Report</h2>
            <SectionCard title="3. Thematic Areas of Dysfunction">
                <Accordion type="multiple" className="w-full space-y-4">
                    {data.thematicAreasOfDysfunction?.map((item, index) => (
                        <AccordionItem value={`dysfunction-${index}`} key={index} className="rounded-lg border bg-muted/20 px-4">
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
            </SectionCard>
            <SectionCard title="4. Areas of Dysfunction by Department">
                <Accordion type="multiple" className="w-full space-y-4">
                    {data.areasOfDysfunctionByDepartment?.map((item, index) => (
                         <AccordionItem value={`dept-dysfunction-${index}`} key={index} className="rounded-lg border bg-muted/20 px-4">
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
            </SectionCard>
             <SectionCard title="5. Detailed Pillar-Based Cultural Analysis">
                <Accordion type="multiple" className="w-full space-y-4">
                    {data.detailedPillarBasedAnalysis?.map((pillar, index) => (
                         <AccordionItem value={`pillar-${index}`} key={index} className="rounded-lg border bg-muted/20 px-4">
                            <AccordionTrigger className="text-lg font-headline font-semibold hover:no-underline">{pillar.pillarTitle}</AccordionTrigger>
                            <AccordionContent className="space-y-6 pt-2">
                                <div>
                                    <h4 className="font-semibold mb-2">Key Question & Data:</h4>
                                    <p className="text-muted-foreground">{pillar.keyQuestionAndData}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold mb-2">Employee Comments Summary:</h4>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{pillar.employeeCommentsSummary}</p>
                                </div>
                                 <div>
                                    <h4 className="font-semibold mb-2">Data Analysis:</h4>
                                    <p className="text-muted-foreground whitespace-pre-wrap">{pillar.dataAnalysis}</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-2">HR Evaluation / Recommendations:</h4>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Finding</TableHead>
                                                <TableHead>Recommendation</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {pillar.hrEvaluation?.map((evalItem, i) => (
                                                <TableRow key={i}>
                                                    <TableCell>{evalItem.finding}</TableCell>
                                                    <TableCell>{evalItem.recommendation}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
             </SectionCard>
        </div>

        <Separator />

        {/* Part III: Strategic Context */}
        <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold">Part III: Strategic Context & Forward Planning</h2>
            <SectionCard title="6. Tracing the Roots of Dysfunction">
                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-lg">Historical Context</h3>
                        <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{data.tracingTheRootsOfDysfunction?.historicalContext}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">Leadership Context</h3>
                        <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{data.tracingTheRootsOfDysfunction?.leadershipContext}</p>
                    </div>
                </div>
            </SectionCard>
            <SectionCard title="7. Comparative Analysis">
                 <div className="space-y-6">
                    <div>
                        <h4 className="font-semibold mb-2">Departmental Performance: Self-Ratings</h4>
                        <Table>
                           <TableHeader><TableRow><TableHead>Department</TableHead><TableHead>Score</TableHead><TableHead>Diagnosis</TableHead></TableRow></TableHeader>
                           <TableBody>
                                {data.comparativeAnalysis?.selfRatings?.map((item, i) => <TableRow key={`self-${i}`}><TableCell>{item.department}</TableCell><TableCell>{item.score}</TableCell><TableCell>{item.diagnosis}</TableCell></TableRow>)}
                           </TableBody>
                        </Table>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Departmental Performance: Other Team Ratings</h4>
                        <Table>
                           <TableHeader><TableRow><TableHead>Department</TableHead><TableHead>Score</TableHead><TableHead>Diagnosis</TableHead></TableRow></TableHeader>
                           <TableBody>
                                {data.comparativeAnalysis?.otherTeamRatings?.map((item, i) => <TableRow key={`other-${i}`}><TableCell>{item.department}</TableCell><TableCell>{item.score}</TableCell><TableCell>{item.diagnosis}</TableCell></TableRow>)}
                           </TableBody>
                        </Table>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Concluding Analysis</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{data.comparativeAnalysis?.concludingAnalysis}</p>
                    </div>
                 </div>
            </SectionCard>
            <SectionCard title="8. Cultural Bright Spots & Transformation Roadblocks">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2">Bright Spots</h4>
                        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {data.culturalBrightSpotsAndRoadblocks?.brightSpots.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Roadblocks</h4>
                         <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                            {data.culturalBrightSpotsAndRoadblocks?.roadblocks.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            </SectionCard>
            <SectionCard title="9. Implementation Plan & Next Steps">
                <Table>
                    <TableHeader><TableRow><TableHead>Task</TableHead><TableHead>Timeline</TableHead></TableRow></TableHeader>
                    <TableBody>
                        {data.implementationPlan?.map((item, i) => (
                            <TableRow key={i}>
                                <TableCell>{item.task}</TableCell>
                                <TableCell>{item.timeline}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </SectionCard>
        </div>

        <Separator />

        {/* Part IV: Appendices */}
         <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold">Part IV: Appendices</h2>
            <SectionCard title="10. Summary of Employee Wishes & Key Influencers">
                <div className="space-y-6">
                    <div>
                        <h4 className="font-semibold mb-2">Employee Wishes</h4>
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
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Key Influencers</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.keyInfluencers?.map((item, i) => <Badge key={i} variant="outline">{item}</Badge>)}
                        </div>
                    </div>
                </div>
            </SectionCard>
        </div>
    </div>
  )
}
