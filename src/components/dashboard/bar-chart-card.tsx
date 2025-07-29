"use client"

import { Bar, BarChart, LabelList, RadialBar, RadialBarChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer } from "@/components/ui/chart"
import { chartConfig as rawChartConfig } from "@/lib/placeholder-data"

const chartConfig = rawChartConfig as any;

export function ResponseRateChart({ data }: { data: any[] }) {
    const total = data.reduce((acc, curr) => acc + curr.value, 0)
    const completed = data.find(item => item.name === 'Completed')?.value || 0;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <Card className="flex flex-col shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline">Survey Response Rate</CardTitle>
        <CardDescription>An overview of survey completion across the organization.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart 
            data={data} 
            startAngle={-90} 
            endAngle={270}
            innerRadius="70%"
            outerRadius="100%"
            barSize={20}
            >
            <RadialBar dataKey="value" background={{ fill: 'hsl(var(--muted))' }} />
            <g>
                <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-foreground text-4xl font-bold font-headline">
                    {`${percentage.toFixed(0)}%`}
                </text>
                 <text x="50%" y="65%" textAnchor="middle" dominantBaseline="middle" className="fill-muted-foreground text-sm">
                    Completed
                </text>
            </g>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
