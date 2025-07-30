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

const ReportDataSchema = z.object({
  pillarScores: z.array(PillarScoreSchema),
  engagementByDepartmentData: z.array(EngagementDataSchema),
  // Add other data schemas as needed
});

export const GenerateReportInputSchema = z.object({
  reportData: ReportDataSchema,
  format: z.enum(['docx', 'pdf']),
});

export type GenerateReportInput = z.infer<typeof GenerateReportInputSchema>;

// The output is a base64 encoded string of the file
export const GenerateReportOutputSchema = z.string();
export type GenerateReportOutput = z.infer<typeof GenerateReportOutputSchema>;

export async function generateReport(
  input: GenerateReportInput
): Promise<GenerateReportOutput> {
  return generateReportFlow(input);
}

const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GenerateReportInputSchema,
    outputSchema: GenerateReportOutputSchema,
  },
  async ({ reportData, format }) => {
    // Moved imports inside the flow to ensure they are only loaded on the server.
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
      throw new Error('PDF generation is not yet implemented.');
    }

    // DOCX Generation
    const { pillarScores, engagementByDepartmentData } = reportData;

    const sections = [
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
                 new Paragraph({
                    children: [new TextRun("")], // Spacer
                }),
            ]
        },
        {
            children: [
                new Paragraph({
                    text: "Pillar Functionality",
                    heading: HeadingLevel.HEADING_1,
                }),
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
                 new Paragraph({
                    children: [new TextRun("")], // Spacer
                }),
            ]
        },
        {
            children: [
                new Paragraph({
                    text: "Engagement by Department",
                    heading: HeadingLevel.HEADING_1,
                }),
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
            ]
        }
    ];

    const doc = new Document({
      sections: sections,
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
