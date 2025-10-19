
'use server';

/**
 * @fileOverview A flow for generating reports (DOCX, PDF) from dashboard data.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PillarScoreSchema = z.object({
  pillar: z.string(),
  score: z.number(),
  classification: z.object({
    label: z.string(),
    variant: z.string(),
  }),
});

const EngagementDataSchema = z.object({
  name: z.string(),
  value: z.number(),
  fill: z.string(),
});

const SentimentDataSchema = z.object({
    date: z.string(),
    positive: z.number(),
    neutral: z.number(),
    negative: z.number(),
});

const SatisfactionDataSchema = z.object({
    month: z.string(),
    satisfaction: z.number(),
    engagement: z.number(),
});


const ReportDataSchema = z.object({
  pillarScores: z.array(PillarScoreSchema),
  engagementByDepartmentData: z.array(EngagementDataSchema),
  sentimentOverTimeData: z.array(SentimentDataSchema),
  satisfactionTrendsData: z.array(SatisfactionDataSchema),
});

const GenerateReportInputSchema = z.object({
  reportData: ReportDataSchema,
  format: z.enum(['docx', 'pdf']),
});

export type GenerateReportInput = z.infer<typeof GenerateReportInputSchema>;
type GenerateReportOutput = z.infer<typeof z.string>;

export async function generateReport(
  input: GenerateReportInput
): Promise<GenerateReportOutput> {
  return generateReportFlow(input);
}

const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GenerateReportInputSchema,
    outputSchema: z.string(),
  },
  async ({ reportData, format }) => {
    const {
      Document,
      Packer,
      Paragraph,
      TextRun,
      HeadingLevel,
      Table,
      TableRow,
      TableCell,
      WidthType,
      AlignmentType,
    } = await import('docx');
    const { Buffer } = await import('buffer');


    if (format === 'pdf') {
      // PDF generation would require a different library or a conversion service.
      // For now, we are focusing on DOCX.
      throw new Error('PDF generation is not yet implemented.');
    }

    // DOCX Generation
    const { 
        pillarScores, 
        engagementByDepartmentData, 
        sentimentOverTimeData, 
        satisfactionTrendsData 
    } = reportData;

    const doc = new Document({
      sections: [
        {
            children: [
                new Paragraph({
                    text: "Culture Compass Dashboard Report",
                    heading: HeadingLevel.TITLE,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    text: `Generated on: ${new Date().toLocaleDateString()}`,
                    alignment: AlignmentType.CENTER,
                }),
                 new Paragraph({ children: [new TextRun("")] }), // Spacer
            ]
        },
        {
            children: [
                new Paragraph({ text: "Pillar Functionality", heading: HeadingLevel.HEADING_1 }),
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph({ text: "Pillar", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Average Score", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Classification", style: "strong" })] }),
                            ],
                        }),
                        ...pillarScores.map(p => new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph(p.pillar)] }),
                                new TableCell({ children: [new Paragraph(`${p.score.toFixed(2)}%`)] }),
                                new TableCell({ children: [new Paragraph(p.classification.label)] }),
                            ]
                        }))
                    ],
                }),
                 new Paragraph({ children: [new TextRun("")] }),
            ]
        },
        {
            children: [
                new Paragraph({ text: "Engagement by Department", heading: HeadingLevel.HEADING_1 }),
                 new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph({ text: "Department", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Engagement Score", style: "strong" })] }),
                            ],
                        }),
                        ...engagementByDepartmentData.map(d => new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph(d.name)] }),
                                new TableCell({ children: [new Paragraph(`${d.value}%`)] }),
                            ]
                        }))
                    ],
                }),
                new Paragraph({ children: [new TextRun("")] }),
            ]
        },
        {
            children: [
                new Paragraph({ text: "Sentiment Overview (Last 6 Months)", heading: HeadingLevel.HEADING_1 }),
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph({ text: "Date", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Positive %", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Neutral %", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Negative %", style: "strong" })] }),
                            ],
                        }),
                        ...sentimentOverTimeData.map(d => new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph(new Date(d.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }))] }),
                                new TableCell({ children: [new Paragraph(`${d.positive.toFixed(1)}%`)] }),
                                new TableCell({ children: [new Paragraph(`${d.neutral.toFixed(1)}%`)] }),
                                new TableCell({ children: [new Paragraph(`${d.negative.toFixed(1)}%`)] }),
                            ]
                        }))
                    ],
                }),
                new Paragraph({ children: [new TextRun("")] }),
            ]
        },
        {
            children: [
                new Paragraph({ text: "Satisfaction & Engagement Trends", heading: HeadingLevel.HEADING_1 }),
                new Table({
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    rows: [
                        new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph({ text: "Month", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Satisfaction", style: "strong" })] }),
                                new TableCell({ children: [new Paragraph({ text: "Engagement", style: "strong" })] }),
                            ],
                        }),
                        ...satisfactionTrendsData.map(d => new TableRow({
                            children: [
                                new TableCell({ children: [new Paragraph(d.month)] }),
                                new TableCell({ children: [new Paragraph(d.satisfaction.toString())] }),
                                new TableCell({ children: [new Paragraph(d.engagement.toString())] }),
                            ]
                        }))
                    ],
                }),
            ]
        }
    ],
      styles: {
        paragraphStyles: [
          {
            id: "strong",
            name: "Strong",
            basedOn: "Normal",
            next: "Normal",
            quickFormat: true,
            run: {
              bold: true,
            },
          },
        ],
      },
    });

    const buffer = await Packer.toBuffer(doc);
    return buffer.toString('base64');
  }
);

    