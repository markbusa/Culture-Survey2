
"use client"

import { Pie, PieChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { chartConfig as rawChartConfig } from "@/lib/placeholder-data"

const chartConfig = rawChartConfig as any;

export function EngagementByDepartmentChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) {
    return (
        <Card className="flex flex-col shadow-sm">
            <CardHeader>
                <CardTitle className="font-headline">Engagement by Department</CardTitle>
                <CardDescription>A breakdown of employee engagement scores across different departments.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
                <p className="text-sm text-muted-foreground">No engagement data available.</p>
            </CardContent>
        </Card>
    )
  }
  
  return (
    <Card className="flex flex-col shadow-sm">
      <CardHeader>
        <CardTitle className="font-headline">Engagement by Department</CardTitle>
        <CardDescription>A breakdown of employee engagement scores across different departments.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="name" hideLabel />}
            />
            <Pie data={data} dataKey="value" nameKey="name" />
             <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-translate-y-[2px] flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
