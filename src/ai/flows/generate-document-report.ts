
'use server';

/**
 * @fileOverview A flow for generating a DOCX report from structured JSON data of a full AI report.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { GenerateFullReportOutput } from './generate-full-report';

const GenerateDocumentReportInputSchema = z.object({
  reportData: z.any().describe("The JSON object of the full AI report."),
  format: z.enum(['docx', 'pdf']),
});

export type GenerateDocumentReportInput = z.infer<typeof GenerateDocumentReportInputSchema>;
type GenerateDocumentReportOutput = z.infer<typeof z.string>;

export async function generateDocumentReport(
  input: GenerateDocumentReportInput
): Promise<GenerateDocumentReportOutput> {
  return generateDocumentReportFlow(input);
}

const generateDocumentReportFlow = ai.defineFlow(
  {
    name: 'generateDocumentReportFlow',
    inputSchema: GenerateDocumentReportInputSchema,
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

    const data = reportData as GenerateFullReportOutput;

    if (format === 'pdf') {
      throw new Error('PDF generation is not yet implemented.');
    }
    
    const docChildren: any[] = [];

    const addHeading = (text: string, level: HeadingLevel = HeadingLevel.HEADING_1) => {
        docChildren.push(new Paragraph({ heading: level, children: [new TextRun(text)] }));
    }
    const addParagraph = (text: string | (TextRun | string)[], style?: { bullet?: { level: number }}) => {
        if (typeof text === 'string') {
            docChildren.push(new Paragraph({ children: [new TextRun(text)], ...style }));
        } else {
            docChildren.push(new Paragraph({ children: text.map(t => typeof t === 'string' ? new TextRun(t) : t), ...style }));
        }
    }
    const addSpacer = () => docChildren.push(new Paragraph(""));
    
    // Title
    docChildren.push(new Paragraph({ text: "Culture Compass: Full AI-Generated Report", heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER }));
    addSpacer();

    // Part I
    addHeading("Part I: High-Level Findings");
    
    addHeading("1. Introduction & Pre-Audit Context", HeadingLevel.HEADING_2);
    addParagraph([new TextRun({ text: "Objective: ", bold: true }), new TextRun(data.introductionAndContext?.objective || "")]);
    addParagraph([new TextRun({ text: "Pre-Audit Context: ", bold: true }), new TextRun(data.introductionAndContext?.preAuditContext || "")]);
    addSpacer();

    addHeading("2. Executive Summary", HeadingLevel.HEADING_2);
    (data.executiveSummary || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
    addSpacer();

    // Part II
    addHeading("Part II: Detailed Analysis & The Full Report");

    addHeading("3. Thematic Areas of Dysfunction", HeadingLevel.HEADING_2);
    data.thematicAreasOfDysfunction?.forEach(item => {
        addParagraph([
            new TextRun({ text: item.title, bold: true, size: 28 }), // 14pt
            new TextRun({ text: ` (${item.keyStatistic})`, color: "E53935", bold: true, size: 28 })
        ]);
        (item.summaryParagraph || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
        addParagraph([new TextRun({ text: "Transformation Recommendations:", bold: true })]);
        item.transformationRecommendations.forEach(rec => addParagraph(rec, { bullet: { level: 0 } }));
        addSpacer();
    });

    addHeading("4. Areas of Dysfunction by Department", HeadingLevel.HEADING_2);
    data.areasOfDysfunctionByDepartment?.forEach(item => {
        addHeading(item.departmentName, HeadingLevel.HEADING_3);
        addParagraph([new TextRun({ text: "Summary of Findings:", bold: true })]);
        (item.summaryOfFindings || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
        addParagraph([new TextRun({ text: "Transformation Recommendations:", bold: true })]);
        item.transformationRecommendations.forEach(rec => addParagraph(rec, { bullet: { level: 0 } }));
        addSpacer();
    });

    addHeading("5. Detailed Pillar-Based Cultural Analysis", HeadingLevel.HEADING_2);
    data.detailedPillarBasedAnalysis?.forEach(pillar => {
        addHeading(pillar.pillarTitle, HeadingLevel.HEADING_3);
        addParagraph([new TextRun({ text: "Key Question & Data: ", bold: true }), new TextRun(pillar.keyQuestionAndData)]);
        addParagraph([new TextRun({ text: "Employee Comments Summary:", bold: true })]);
        (pillar.employeeCommentsSummary || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
        addParagraph([new TextRun({ text: "Data Analysis:", bold: true })]);
        (pillar.dataAnalysis || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
        
        const table = new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                new TableRow({ children: [ new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Finding", bold: true })]})]}), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Recommendation", bold: true })]})]}) ]}),
                ...(pillar.hrEvaluation || []).map(evalItem => new TableRow({ children: [new TableCell({children: [new Paragraph(evalItem.finding)]}), new TableCell({children: [new Paragraph(evalItem.recommendation)]})]}))
            ]
        });
        docChildren.push(table);
        addSpacer();
    });


    // Part III
    addHeading("Part III: Strategic Context & Forward Planning");

    addHeading("6. Tracing the Roots of Dysfunction", HeadingLevel.HEADING_2);
    addHeading("Historical Context", HeadingLevel.HEADING_3);
    (data.tracingTheRootsOfDysfunction?.historicalContext || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
    addHeading("Leadership Context", HeadingLevel.HEADING_3);
    (data.tracingTheRootsOfDysfunction?.leadershipContext || "").split('\n').filter(p => p.trim() !== '').forEach(p => addParagraph(p));
    addSpacer();

    addHeading("7. Comparative Analysis", HeadingLevel.HEADING_2);
     if (data.comparativeAnalysis?.selfRatings?.length) {
        docChildren.push(new Paragraph({children: [new TextRun({text: "Self-Ratings", bold: true})]}));
        docChildren.push(new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Department", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Score", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Diagnosis", bold: true })]})] })] }),
                ...data.comparativeAnalysis.selfRatings.map(d => new TableRow({ children: [new TableCell({ children: [new Paragraph(d.department)] }), new TableCell({ children: [new Paragraph(d.score)] }), new TableCell({ children: [new Paragraph(d.diagnosis)] })] }))
            ],
        }));
        addSpacer();
    }
    if (data.comparativeAnalysis?.otherTeamRatings?.length) {
        docChildren.push(new Paragraph({children: [new TextRun({text: "Other Team Ratings", bold: true})]}));
        docChildren.push(new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
                new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Department", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Score", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Diagnosis", bold: true })]})] })] }),
                ...data.comparativeAnalysis.otherTeamRatings.map(d => new TableRow({ children: [new TableCell({ children: [new Paragraph(d.department)] }), new TableCell({ children: [new Paragraph(d.score)] }), new TableCell({ children: [new Paragraph(d.diagnosis)] })] }))
            ],
        }));
        addSpacer();
    }
    addParagraph([new TextRun({ text: "Concluding Analysis: ", bold: true }), new TextRun(data.comparativeAnalysis?.concludingAnalysis || "")]);
    addSpacer();

    addHeading("8. Cultural Bright Spots & Transformation Roadblocks", HeadingLevel.HEADING_2);
    addParagraph([new TextRun({ text: "Bright Spots", bold: true})]);
    (data.culturalBrightSpotsAndRoadblocks?.brightSpots || []).forEach(bs => addParagraph(bs, { bullet: { level: 0 } }));
    addSpacer();
    addParagraph([new TextRun({ text: "Roadblocks", bold: true})]);
    (data.culturalBrightSpotsAndRoadblocks?.roadblocks || []).forEach(rb => addParagraph(rb, { bullet: { level: 0 } }));
    addSpacer();

    addHeading("9. Implementation Plan & Next Steps", HeadingLevel.HEADING_2);
    const planTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
            new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Task", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Timeline", bold: true })]})] })] }),
            ...(data.implementationPlan || []).map(task => new TableRow({ children: [new TableCell({ children: [new Paragraph(task.task)] }), new TableCell({ children: [new Paragraph(task.timeline)] })] }))
        ],
    });
    docChildren.push(planTable);
    addSpacer();

    // Part IV
    addHeading("Part IV: Appendices");

    addHeading("10. Summary of Employee Wishes & Key Influencers", HeadingLevel.HEADING_2);
    addHeading("Employee Wishes", HeadingLevel.HEADING_3);
    const wishesTable = new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
            new TableRow({ children: [new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Category", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Frequency", bold: true })]})] }), new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: "Feedback/Suggestions", bold: true })]})] })] }),
            ...(data.summaryOfEmployeeWishes || []).map(wish => new TableRow({ children: [new TableCell({ children: [new Paragraph(wish.category)] }), new TableCell({ children: [new Paragraph(wish.frequency)] }), new TableCell({ children: [new Paragraph(wish.feedbackAndSuggestions)] })] }))
        ],
    });
    docChildren.push(wishesTable);
    addSpacer();

    addHeading("Key Influencers", HeadingLevel.HEADING_3);
    (data.keyInfluencers || []).forEach(ki => addParagraph(ki, { bullet: { level: 0 } }));
    addSpacer();


    const doc = new Document({
      sections: [{ children: docChildren }],
    });

    const buffer = await Packer.toBuffer(doc);
    return buffer.toString('base64');
  }
);
