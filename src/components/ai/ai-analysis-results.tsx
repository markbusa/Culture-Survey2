
'use client';

import React from 'react';
import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

// #region Helper Components

const SectionCard = ({ title, children, description }: { title: string, children: React.ReactNode, description?: string }) => (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-xl">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
            {children}
        </CardContent>
    </Card>
);

// #endregion

export function AnalysisResults({ data, reportTitle, orgName, date }: { data: AnalyzeCommentsOutput; reportTitle: string; orgName: string; date: string; }) {
    if (!data) {
        return <Card><CardContent><p className="text-muted-foreground p-6">The analysis returned an unexpected format.</p></CardContent></Card>
    }

    const { 
        objective,
        executiveSummary,
        areasOfDysfunction,
        brightSpots,
        transformationRoadblocks,
        departmentDependability,
        cultureAssessment,
        detailedPillarAnalysis,
        cultureTransformationRecommendations,
        hrAudit
     } = data;

    return (
        <div className="space-y-6 font-body">
            <Card className="bg-primary/10">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-3xl">{reportTitle}</CardTitle>
                    <CardDescription>{orgName} - {new Date(date).toLocaleDateString()}</CardDescription>
                </CardHeader>
            </Card>

            <SectionCard title="Objective">
                <p>{objective}</p>
            </SectionCard>

            <SectionCard title="Executive Summary">
                <p>{executiveSummary}</p>
            </SectionCard>

            <SectionCard title="Areas of Dysfunction">
                <ul className="list-disc pl-5 space-y-2">
                    {areasOfDysfunction.map((item, index) => (
                        <li key={index}>
                           <strong className="text-foreground">{item.title}</strong>
                           <p>{item.summary}</p>
                        </li>
                    ))}
                </ul>
            </SectionCard>

            <SectionCard title="Bright Spots">
                 <ul className="list-disc pl-5 space-y-2">
                    {brightSpots.map((item, index) => (
                        <li key={index}>
                           <strong className="text-foreground">{item.title}</strong>
                           <p>{item.summary}</p>
                        </li>
                    ))}
                </ul>
            </SectionCard>
            
            <SectionCard title="Transformation Roadblocks">
                <ul className="list-disc pl-5 space-y-2">
                    {transformationRoadblocks.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </SectionCard>

            <SectionCard title="Department Dependability">
                 <Table>
                    <TableHeader>
                        <TableRow>
                            {departmentDependability.columns.map((col) => <TableHead key={col}>{col}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {departmentDependability.rows.map((row, i) => (
                            <TableRow key={i}>
                                {departmentDependability.columns.map((col) => <TableCell key={col}>{(row as any)[col]}</TableCell>)}
                            </TableRow>
                        ))}
                        {departmentDependability.totalAverage && (
                            <TableRow className="font-bold bg-muted/50">
                                {departmentDependability.columns.map((col) => <TableCell key={col}>{(departmentDependability.totalAverage as any)[col]}</TableCell>)}
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </SectionCard>
            
            <SectionCard title="Culture Assessment">
                <p>{cultureAssessment.introduction}</p>
                <div dangerouslySetInnerHTML={{ __html: cultureAssessment.categoryTableText.replace(/\\n/g, '<br/>') }} className="my-4 rounded-lg border p-4 bg-background whitespace-pre-wrap font-mono text-sm" />
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Pillar</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Risk</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cultureAssessment.pillars.map((pillar) => (
                            <TableRow key={pillar.name}>
                                <TableCell>{pillar.name}</TableCell>
                                <TableCell>{pillar.score.toFixed(1)}%</TableCell>
                                <TableCell><Badge>{pillar.risk}</Badge></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </SectionCard>

            {Object.entries(detailedPillarAnalysis).map(([pillarTitle, pillarData], i) => (
                <SectionCard key={pillarTitle} title={`${i + 1}.0 ${pillarTitle}`}>
                    <p className="whitespace-pre-wrap">{pillarData.introduction}</p>
                    
                    <div className="mt-6 space-y-8">
                        {pillarData.questionByQuestionAnalysis.map((qa, index) => (
                            <div key={index}>
                                <h4 className="font-bold text-foreground italic">Analysis of: "{qa.question}"</h4>
                                <p className="mt-2 whitespace-pre-wrap">{qa.analysis}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6">
                        <h4 className="font-bold text-foreground">Data Analysis</h4>
                        <div className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: pillarData.dataAnalysis.replace(/\\n/g, '<br/>')}}/>
                    </div>
                     <div className="mt-6 flex gap-4 rounded-lg border bg-background p-4">
                         <div>
                            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
                            <p className="text-2xl font-bold">{pillarData.averageScore}%</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Diagnosis</p>
                            <p className="text-2xl font-bold">{pillarData.diagnosis}</p>
                        </div>
                    </div>
                </SectionCard>
            ))}

            <SectionCard title="Culture Transformation Recommendations">
                <ul className="list-disc pl-5 space-y-2">
                    {cultureTransformationRecommendations.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </SectionCard>

            <SectionCard title="HR Audit">
                {hrAudit.map((section, index) => (
                    <div key={index} className={index > 0 ? 'mt-8' : ''}>
                        <h3 className="text-lg font-bold text-foreground">{section.title}</h3>
                        <div className="mt-2">
                            <h4 className="font-semibold text-foreground">Audit Resources:</h4>
                            <ul className="list-disc pl-5 text-sm">
                                {section.auditResources.map((res, i) => <li key={i}>{res}</li>)}
                            </ul>
                        </div>
                         <div className="mt-4">
                            <h4 className="font-semibold text-foreground">Findings:</h4>
                            <p className="whitespace-pre-wrap">{section.findings}</p>
                        </div>
                        <div className="mt-4">
                            <h4 className="font-semibold text-foreground">Recommendations:</h4>
                            <ul className="list-disc pl-5">
                                {section.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                            </ul>
                        </div>
                    </div>
                ))}
            </SectionCard>

        </div>
    );
}
