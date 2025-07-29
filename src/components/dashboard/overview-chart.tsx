"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { chartConfig as rawChartConfig } from "@/lib/placeholder-data"

const chartConfig = rawChartConfig as any;

export function SentimentOverTimeChart({ data }: { data: any[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <AreaChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short' })}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}%`}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
         <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="positive"
          type="natural"
          fill="var(--color-positive)"
          fillOpacity={0.4}
          stroke="var(--color-positive)"
          stackId="a"
        />
        <Area
          dataKey="neutral"
          type="natural"
          fill="var(--color-neutral)"
          fillOpacity={0.4}
          stroke="var(--color-neutral)"
          stackId="a"
        />
         <Area
          dataKey="negative"
          type="natural"
          fill="var(--color-negative)"
          fillOpacity={0.4}
          stroke="var(--color-negative)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  )
}
