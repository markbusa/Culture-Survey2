
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Users, Calendar, PersonStanding, FileText } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"

const reduceWithSeparator = (items: (JSX.Element | string)[]) => {
    if (!items || items.length === 0) return null;
    return items.reduce((prev: any, curr: any) => [prev, ' · ', curr]);
}

export function RecentSurveyCard({ survey }: { survey: any }) {
    const { analysis } = survey;

    const sortedCadres = Object.entries(analysis.cadreCounts).sort(([, a], [, b]) => (b as number) - (a as number));
    const top2Cadres = sortedCadres.slice(0, 2);
    const otherCadresCount = sortedCadres.slice(2).reduce((acc, [, count]) => acc + (count as number), 0);
    
    const cadreSummaryItems = top2Cadres.map(([name, count]) => (
        <span key={name}><strong className="text-foreground">{count as number}</strong> {name}</span>
    ));

    if (otherCadresCount > 0) {
        cadreSummaryItems.push(<span key="others"><strong className="text-foreground">{otherCadresCount}</strong> Others</span>);
    }

    const genderSummaryItems = Object.entries(analysis.genderCounts).map(([gender, count]) => (
        <span key={gender}><strong className="text-foreground">{count as number}</strong> {gender}</span>
    ));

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
                
                <Separator />

                <div className="space-y-2">
                    <h4 className="font-semibold text-sm flex items-center gap-2"><PersonStanding className="h-4 w-4 text-primary" /> Demographics</h4>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        {genderSummaryItems.length > 0 ? (
                             <div className="flex items-center gap-1">
                                {reduceWithSeparator(genderSummaryItems)}
                            </div>
                        ) : <p>No gender data</p>}

                        {cadreSummaryItems.length > 0 && (
                            <div className="flex items-center gap-1">
                                {reduceWithSeparator(cadreSummaryItems)}
                            </div>
                        )}
                    </div>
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
