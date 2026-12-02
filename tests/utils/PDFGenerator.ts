import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { ActionResult } from './actionLogger';

export class PDFGenerator {

    async generate(
        results: ActionResult[],
        testName: string,
        reportDir: string
    ): Promise<string> {

        fs.mkdirSync(reportDir, {
            recursive: true
        });

        const safeName = testName.replace(
            /[^a-zA-Z0-9_-]/g,
            '_'
        );

        const outputFile = path.join(
            reportDir,
            `${safeName}-Report.pdf`
        );

        const passed = results.filter(
            item => item.status === 'PASS'
        ).length;

        const failed = results.filter(
            item => item.status === 'FAIL'
        ).length;

        const doc = new PDFDocument({
            size: 'A4',
            margins: {
                top: 45,
                bottom: 45,
                left: 45,
                right: 45
            }
        });

        const stream = fs.createWriteStream(outputFile);

        doc.pipe(stream);

        // =========================
        // PAGE 1 - SUMMARY
        // =========================

        doc.fontSize(20)
            .fillColor('#163A70')
            .font('Helvetica-Bold')
            .text('BAF Mobile Automation Reports');

        doc.moveDown(0.5);

        doc.fontSize(11)
            .fillColor('#555555')
            .font('Helvetica')
            .text(`Test Case : ${testName}`)
            .text(`Date : ${new Date().toLocaleString()}`)
            .text(`Total Actions : ${results.length}`);

        doc.moveDown();

        // Summary box
        const summaryY = doc.y;

        doc.roundedRect(
            45,
            summaryY,
            505,
            75,
            8
        )
        .fill('#F3F6FA');

        doc.fontSize(12)
            .fillColor('#222222')
            .font('Helvetica-Bold');

        doc.text(
            `PASSED: ${passed}`,
            65,
            summaryY + 20
        );

        doc.fillColor('#D62828');

        doc.text(
            `FAILED: ${failed}`,
            300,
            summaryY + 20
        );

        doc.moveDown(7);

        // Overall result
        doc.fontSize(14)
            .font('Helvetica-Bold')
            .fillColor(
                failed === 0 ? '#16803C' : '#D62828'
            )
            .text(
                failed === 0
                    ? 'OVERALL RESULT: PASSED'
                    : 'OVERALL RESULT: FAILED',
                    50,
                    doc.y,
                    {
                        width: 505,
                        align: 'left'
                    }
            );

        doc.moveDown();

        // Action summary table
        doc.fontSize(13)
            .fillColor('#163A70')
            .text('ACTION SUMMARY',
                50,
                doc.y,
                {
                    width: 505,
                    align: 'left'
                }
            );

        doc.moveDown(0.5);

        results.forEach(item => {

            const statusColor =
                item.status === 'PASS'
                    ? '#16803C'
                    : '#D62828';

            doc.fontSize(10)
                .fillColor('#222222')
                .font('Helvetica')
                .text(
                    `Step ${String(item.step).padStart(3, '0')} - ${item.action}`,
                    50,
                    doc.y,
                    { continued: true }
                );

            doc.font('Helvetica-Bold')
                .fillColor(statusColor)
                .text(`  ${item.status}`);

            doc.moveDown(0.3);
        });

        // =========================
        // ACTION DETAIL PAGES
        // =========================

        for (const item of results) {

            doc.addPage();

            // Step title
            doc.fontSize(18)
                .font('Helvetica-Bold')
                .fillColor('#163A70')
                .text(
                    `STEP ${String(item.step).padStart(3, '0')}`
                );

            doc.moveDown(1);

            // Action
            doc.fontSize(13)
                .font('Helvetica-Bold')
                .fillColor('#222222')
                .text('ACTION');

            doc.moveDown(0.4);

            doc.fontSize(12)
                .font('Helvetica')
                .fillColor('#555555')
                .text(item.action);

            doc.moveDown(1);

            // Status
            doc.fontSize(13)
                .font('Helvetica-Bold')
                .fillColor('#222222')
                .text('STATUS');

            doc.moveDown(0.4);

            const statusColor =
                item.status === 'PASS'
                    ? '#16803C'
                    : '#D62828';

            doc.fontSize(14)
                .font('Helvetica-Bold')
                .fillColor(statusColor)
                .text(item.status);

            doc.moveDown(1);

            // Screenshot title
            doc.fontSize(13)
                .font('Helvetica-Bold')
                .fillColor('#163A70')
                .text('SCREENSHOT EVIDENCE');

            doc.moveDown(0.5);

            // Screenshot
            if (
                fs.existsSync(item.screenshot) &&
                fs.statSync(item.screenshot).size > 0
            ) {

                const imageY = doc.y;

                doc.image(
                    item.screenshot,
                    55,
                    imageY,
                    {
                        fit: [485, 560],
                        align: 'center',
                        valign: 'center'
                    }
                );

            } else {

                doc.fontSize(11)
                    .font('Helvetica')
                    .fillColor('#D62828')
                    .text('Screenshot not available');
            }
        }

        // Finish PDF
        const finished = new Promise<void>(
            (resolve, reject) => {
                stream.once('finish', resolve);
                stream.once('error', reject);
            }
        );

        doc.end();

        await finished;

        return outputFile;
    }
}
