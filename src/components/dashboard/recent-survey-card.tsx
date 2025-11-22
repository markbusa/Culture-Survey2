
'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Users, Calendar, BarChart, PersonStanding, FileText } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"
import { HeatmapChart } from "../ai/sentiment-heatmap-chart"
import { useMemo } from "react"

export function RecentSurveyCard({ survey }: { survey: any }) {
    const { analysis } = survey;

    const cadreSummary = useMemo(() => {
        if (!analysis.cadreCounts) return [];
        const sortedCadres = Object.entries(analysis.cadreCounts).sort(([, a], [, b]) => (b as number) - (a as number));
        const top2 = sortedCadres.slice(0, 2);
        const othersCount = sortedCadres.slice(2).reduce((acc, [, count]) => acc + (count as number), 0);
        
        const summary = top2.map(([name, count]) => ({ name, count }));
        if (othersCount > 0) {
            summary.push({ name: 'Others', count: othersCount });
        }
        return summary;
    }, [analysis.cadreCounts]);

    const genderSummary = useMemo(() => {
        if (!analysis.genderCounts || Object.keys(analysis.genderCounts).length === 0) return [];
        return Object.entries(analysis.genderCounts).map(([gender, count]) => (
            <span key={gender}><strong className="text-foreground">{count as number}</strong> {gender}</span>
        ));
    }, [analysis.genderCounts]);


    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline">{survey.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 text-sm">
                   <Calendar className="h-4 w-4" /> Last submission {formatDistanceToNow(survey.latestSubmissionDate, { addSuffix: true })}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-lg font-semibold">
                    <Users className="h-5 w-5 text-primary" />
                    <span>{analysis.entryCount} Entries</span>
                </div>
                
                <div className="space-y-2">
                    <h4 className="font-semibold text-sm flex items-center gap-2"><PersonStanding className="h-4 w-4 text-primary" /> Demographics</h4>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {genderSummary.length > 0 ? (
                             <div className="flex items-center gap-2">
                                {genderSummary.reduce((prev, curr) => [prev, '·', curr] as any)}
                            </div>
                        ) : <p>No gender data</p>}

                        {cadreSummary.length > 0 && (
                            <div className="flex items-center gap-2">
                                {cadreSummary.map(({name, count}) => (
                                    <span key={name}><strong className="text-foreground">{count as number}</strong> {name}</span>
                                )).reduce((prev, curr) => [prev, '·', curr] as any)}
                            </div>
                        )}
                    </div>
                </div>

                <Separator />
                
                <div className="space-y-2">
                    <h4 className="font-semibold text-sm flex items-center gap-2"><BarChart className="h-4 w-4 text-primary" /> Sentiment by Pillar</h4>
                    <HeatmapChart data={analysis.sentimentByPillar} />
                </div>

            </CardContent>
            <CardFooter>
                 <Button asChild className="w-full" variant="outline">
                    <Link href="/dashboard/ai-analysis">
                        <FileText className="mr-2 h-4 w-4" /> View Full Report & Analysis
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    )
}
