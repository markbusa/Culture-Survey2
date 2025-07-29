export const engagementByDepartment = [
  { name: 'Engineering', value: 85, fill: 'var(--color-chart-1)' },
  { name: 'Sales', value: 78, fill: 'var(--color-chart-2)' },
  { name: 'Marketing', value: 92, fill: 'var(--color-chart-3)' },
  { name: 'HR', value: 88, fill: 'var(--color-chart-4)' },
  { name: 'Support', value: 75, fill: 'var(--color-chart-5)' },
];

export const satisfactionTrends = [
  { month: 'Jan', satisfaction: 75, engagement: 70 },
  { month: 'Feb', satisfaction: 78, engagement: 72 },
  { month: 'Mar', satisfaction: 80, engagement: 75 },
  { month: 'Apr', satisfaction: 82, engagement: 78 },
  { month: 'May', satisfaction: 85, engagement: 81 },
  { month: 'Jun', satisfaction: 83, engagement: 80 },
];

export const surveyResponseRate = [
    { name: 'Completed', value: 450, fill: 'var(--color-chart-1)' },
    { name: 'Pending', value: 150, fill: 'hsl(var(--muted))' },
];

export const sentimentOverTime = [
  { date: "2023-01", positive: 60, neutral: 30, negative: 10 },
  { date: "2023-02", positive: 65, neutral: 25, negative: 10 },
  { date: "2023-03", positive: 70, neutral: 20, negative: 10 },
  { date: "2023-04", positive: 75, neutral: 15, negative: 10 },
  { date: "2023-05", positive: 80, neutral: 15, negative: 5 },
  { date: "2023-06", positive: 78, neutral: 17, negative: 5 },
];

export const placeholderComments = `
"The new flexible work policy is a game-changer. I feel much more trusted and my work-life balance has improved significantly."
"I wish there were more opportunities for cross-departmental collaboration. Sometimes it feels like we are working in silos."
"Communication from upper management could be more transparent. We often hear about major decisions after they've been made."
"The quarterly all-hands meetings are great, but the Q&A sessions feel rushed. Maybe we could submit questions in advance?"
"I love my team and the work we do, but the compensation package hasn't kept up with the industry standard. It's becoming a concern."
"More investment in professional development and training would be appreciated. I want to grow my skills within the company."
"The office snacks are amazing! It's a small thing, but it makes a big difference in my day."
"Onboarding was a bit chaotic. A more structured process would be helpful for new hires to get up to speed faster."
`;

export const chartConfig = {
  satisfaction: {
    label: "Satisfaction",
    color: "hsl(var(--chart-1))",
  },
  engagement: {
    label: "Engagement",
    color: "hsl(var(--chart-2))",
  },
   positive: {
    label: "Positive",
    color: "hsl(var(--chart-1))",
  },
  neutral: {
    label: "Neutral",
    color: "hsl(var(--chart-5))",
  },
  negative: {
    label: "Negative",
    color: "hsl(var(--destructive))",
  },
  "Engineering": { label: "Engineering", color: "hsl(var(--chart-1))" },
  "Sales": { label: "Sales", color: "hsl(var(--chart-2))" },
  "Marketing": { label: "Marketing", color: "hsl(var(--chart-3))" },
  "HR": { label: "HR", color: "hsl(var(--chart-4))" },
  "Support": { label: "Support", color: "hsl(var(--chart-5))" },
};
