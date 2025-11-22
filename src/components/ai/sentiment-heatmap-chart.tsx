
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import {
  ChartContainer,
} from "@/components/ui/chart"

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Pillar
            </span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">
              Sentiment
            </span>
            <span className="font-bold text-foreground">
              {payload[0].value}%
            </span>
          </div>
        </div>
      </div>
    )
  }

  return null
}

const getSentimentColor = (value: number) => {
    if (value < 40) return "hsl(var(--destructive))";
    if (value < 60) return "hsl(var(--chart-5))";
    if (value < 80) return "hsl(var(--chart-4))";
    return "hsl(var(--chart-1))";
}

export function HeatmapChart({ data }: { data: { group: string; sentiment: number }[] }) {
    if (!data || data.length === 0) {
        return <p className="text-muted-foreground text-center py-8">No sentiment data to display.</p>
    }

  return (
    <ChartContainer config={{}} className="h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            left: 10,
            right: 10,
          }}
        >
          <CartesianGrid horizontal={false} stroke="var(--color-border)" />
          <XAxis type="number" dataKey="sentiment" hide domain={[0, 100]} />
          <YAxis
            type="category"
            dataKey="group"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            width={100}
            tick={{ fontSize: 12 }}
          />
          <Tooltip cursor={{ fill: 'hsl(var(--muted)/0.5)' }} content={<CustomTooltip />} />
          <Bar dataKey="sentiment" radius={4}>
            {data.map((entry, index) => (
              <rect key={`cell-${index}`} fill={getSentimentColor(entry.sentiment)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
