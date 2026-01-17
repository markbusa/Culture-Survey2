
'use client';

import React from 'react';
import type { AnalyzeCommentsOutput } from '@/ai/flows/analyze-comments';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

// #region Helper Functions & Components

const SectionCard = ({ title, description, children, icon: Icon }: { title: string, description?: string, children: React.ReactNode, icon?: React.ElementType }) => (
    <Card>
        <CardHeader>
            {Icon && <Icon className="h-6 w-6 text-primary mb-2" />}
            <CardTitle className="font-headline text-xl">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
);

const BulletsComponent = ({ data, title }: { data: string[], title?: string }) => (
    <div>
        {title && <h3 className="font-semibold mb-2">{title}</h3>}
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {Array.isArray(data) && data.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    </div>
);

const TableComponent = ({ data }: { data: { columns: string[], rows: Record<string, string | number>[] } }) => (
    <Table>
        <TableHeader>
            <TableRow>
                {data.columns.map((col, i) => <TableHead key={i}>{col}</TableHead>)}
            </TableRow>
        </TableHeader>
        <TableBody>
            {data.rows.map((row, i) => (
                <TableRow key={i}>
                    {data.columns.map((col, j) => <TableCell key={j}>{String(row[data.columns[j]] ?? '')}</TableCell>)}
                </TableRow>
            ))}
        </TableBody>
    </Table>
);

const getRiskVariant = (risk: 'Low' | 'Medium' | 'High') => {
    switch (risk) {
        case 'High': return 'destructive';
        case 'Medium': return 'secondary';
        case 'Low': return 'default';
        default: return 'outline';
    }
}

const ScorecardComponent = ({ data }: { data: any }) => {
    if (!data) return null;
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg border bg-card text-card-foreground p-4">
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-2xl font-bold">{data.average_score?.toFixed(1)}%</p>
            </div>
            <div className="rounded-lg border bg-card text-card-foreground p-4">
                <p className="text-sm text-muted-foreground">Percentile</p>
                <p className="text-2xl font-bold">{data.percentile}</p>
            </div>
            <div className="col-span-1 md:col-span-3 rounded-lg border bg-card text-card-foreground p-4">
                <p className="text-sm text-muted-foreground">Commentary</p>
                <p className="text-muted-foreground mt-1">{data.commentary}</p>
            </div>
        </div>
    );
};

const ScorecardsComponent = ({ data }: { data: any }) => {
    if (!data?.pillars) return null;
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.pillars.map((pillar: any, index: number) => (
                <div key={index} className="rounded-lg border bg-card text-card-foreground p-4">
                     <p className="text-sm font-semibold truncate">{pillar.name}</p>
                     <p className="text-2xl font-bold">{pillar.score}%</p>
                     <Badge variant={getRiskVariant(pillar.risk)}>{pillar.risk} Risk</Badge>
                </div>
            ))}
        </div>
    )
}

const FrameworkComponent = ({ data }: { data: string }) => (
    <div className="prose prose-sm max-w-none text-muted-foreground">
        <p>{data}</p>
    </div>
);

const DonutChartComponent = ({ data, title }: { data: any, title?: string }) => {
  const COLORS = ['#E53935', '#FEC558', '#9E9E9E', '#4CAF50', '#2E7D32'];
  const chartData = data.data.filter((d:any) => d.value > 0);

  return (
    <div className="h-[250px] w-full">
        {title && <h3 className="text-center font-semibold text-muted-foreground mb-2">{title}</h3>}
         <ChartContainer config={{}} className="w-full h-full">
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="label"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        innerRadius={50}
                        labelLine={false}
                        label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                            const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                            const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                            const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                            return (
                                <text x={x} y={y} fill="currentColor" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" className="text-xs fill-foreground">
                                    {`${(percent * 100).toFixed(0)}%`}
                                </text>
                            );
                        }}
                    >
                        {chartData.map((_entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                     <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel />}
                    />
                </PieChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  )
};

const RecommendationsComponent = ({ data }: { data: any }) => (
    <div className="grid md:grid-cols-3 gap-6">
        <BulletsComponent title="Short Term" data={data.short_term} />
        <BulletsComponent title="Mid Term" data={data.mid_term} />
        <BulletsComponent title="Long Term" data={data.long_term} />
    </div>
);

const RoadmapComponent = ({ data }: { data: any }) => (
    <div className="flex flex-col md:flex-row justify-between items-center text-center gap-4">
        {data.phases.map((phase: any, index: number) => (
            <React.Fragment key={index}>
                <div className="flex flex-col items-center">
                    <div className="rounded-full bg-primary text-primary-foreground h-16 w-16 flex items-center justify-center font-bold font-headline">
                        {index + 1}
                    </div>
                    <h3 className="font-semibold mt-2">{phase.phase}</h3>
                    <p className="text-sm text-muted-foreground">{phase.focus}</p>
                </div>
                {index < data.phases.length - 1 && <div className="flex-1 h-px md:h-auto md:w-px bg-border my-4 md:my-0"></div>}
            </React.Fragment>
        ))}
    </div>
);

const componentMap: { [key: string]: React.FC<any> } = {
    text: ({ data }) => <p className="text-muted-foreground whitespace-pre-wrap">{data}</p>,
    bullets: BulletsComponent,
    table: TableComponent,
    framework: FrameworkComponent,
    scorecards: ScorecardsComponent,
    donut_chart: DonutChartComponent,
    scorecard: ScorecardComponent,
    infographic: ({data, layout}) => {
        if (layout.section === 'Recommendations') return <RecommendationsComponent data={data} />;
        if (layout.section === 'Implementation Roadmap') return <RoadmapComponent data={data} />;
        return <p>Infographic component for {layout.section}</p>;
    }
};

const sectionKeyMap: { [key: string]: string } = {
    'Objective': 'objective',
    'Executive Summary': 'executive_summary',
    'Areas of Dysfunction': 'areas_of_dysfunction',
    'Bright Spots': 'bright_spots',
    'Transformation Roadblocks': 'transformation_roadblocks',
    'Department Dependability': 'department_dependability',
    'Culture Assessment': 'culture_assessment',
    'Perception': 'pillar_analysis',
    'Trust': 'pillar_analysis',
    'Alignment': 'pillar_analysis',
    'Ownership & Initiative': 'pillar_analysis',
    'Performance': 'pillar_analysis',
    'Synergy': 'pillar_analysis',
    'Client Focus': 'pillar_analysis',
    'Employee Experience': 'pillar_analysis',
    'Leadership': 'pillar_analysis',
    'Sustainability': 'pillar_analysis',
    'Overall Diagnosis': 'overall_diagnosis',
    'Recommendations': 'recommendations',
    'Implementation Roadmap': 'implementation_roadmap',
    'Conclusion': 'conclusion',
};
// #endregion

export function AnalysisResults({ data }: { data: AnalyzeCommentsOutput; rawSubmissions?: string; prompt?: string; filters?: any; }) {
    if (!data || !data.layout || !data.sections) {
        return <Card><CardContent><p className="text-muted-foreground p-6">The analysis returned an unexpected format.</p></CardContent></Card>
    }

    const { metadata, layout, sections } = data;

    const findPillarData = (pillarName: string) => {
        const pillar = sections.pillar_analysis.find(p => p.pillar === pillarName);
        if (!pillar) return null;
        return {
            text: pillar.diagnosis,
            chart: pillar.chart,
        };
    };

    return (
        <div className="space-y-6 font-body">
            <Card className="bg-primary/10">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-3xl">{metadata.report_title}</CardTitle>
                    <CardDescription>{metadata.organisation_name} - {new Date(metadata.date).toLocaleDateString()}</CardDescription>
                </CardHeader>
            </Card>

            {layout.map((layoutItem, index) => {
                const sectionTitle = layoutItem.section;
                let sectionData: any;

                const key = sectionKeyMap[sectionTitle] || '';
                if (key === 'pillar_analysis') {
                    sectionData = findPillarData(sectionTitle);
                } else {
                    sectionData = (sections as any)[key];
                }
                
                if (!sectionData) {
                    return (
                        <SectionCard key={index} title={sectionTitle}>
                            <p className="text-destructive">Data not found for section: {sectionTitle}</p>
                        </SectionCard>
                    );
                }

                return (
                    <SectionCard key={index} title={sectionTitle}>
                        <div className="space-y-6">
                        {layoutItem.components.map(componentName => {
                            const Component = componentMap[componentName];
                            if (!Component) {
                                return <p key={componentName} className="text-destructive">Unknown component: {componentName}</p>;
                            }

                            // Determine what data to pass to the component
                            let componentData;
                            switch(componentName) {
                                case 'text':
                                    componentData = sectionData?.diagnosis || sectionData?.commentary || sectionData;
                                    break;
                                case 'donut_chart':
                                    componentData = sectionData.chart;
                                    break;
                                case 'framework':
                                    componentData = sectionData.framework;
                                    break;
                                case 'scorecards':
                                    componentData = sectionData;
                                    break;
                                case 'bullets':
                                     componentData = sectionData;
                                     break;
                                case 'table':
                                    componentData = sectionData;
                                    break;
                                case 'scorecard':
                                    componentData = sectionData;
                                    break;
                                case 'infographic':
                                    componentData = sectionData;
                                    break;
                                default:
                                    componentData = sectionData;
                                    break;
                            }
                            
                            // Prevent trying to render an object as a React child
                            if (typeof componentData === 'object' && !React.isValidElement(componentData) && componentName === 'text') {
                                console.warn(`Text component received an object for section: ${sectionTitle}. Rendering nothing.`);
                                return null;
                            }

                            return <Component key={componentName} data={componentData} layout={layoutItem} />;
                        })}
                        </div>
                    </SectionCard>
                )
            })}
        </div>
    );
}
