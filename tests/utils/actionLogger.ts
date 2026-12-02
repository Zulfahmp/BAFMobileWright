import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

export interface ActionResult {
    step: number;
    action: string;
    status: 'PASS' | 'FAIL';
    screenshot: string;
}

type ExecuteCallback = () => Promise<unknown> | unknown;

export class ActionLogger {

    private results: ActionResult[] = [];
    private step = 0;

    public readonly reportDir: string;
    private screenshotDir: string;

    constructor(
        private deviceSerial?: string,
        reportName: string = 'Automation'
    ) {
        this.reportDir = path.resolve(
            'reports',
            reportName.replace(/[^a-zA-Z0-9_-]/g, '_')
        );

        this.screenshotDir = path.join(
            this.reportDir,
            'screenshots'
        );

        fs.mkdirSync(this.screenshotDir, {
            recursive: true
        });
    }

    async run(
        action: string,
        executes: ExecuteCallback[]
    ): Promise<void> {

        const step = ++this.step;

        let status: 'PASS' | 'FAIL' = 'PASS';
        let executionError: unknown;

        const screenshot = path.join(
            this.screenshotDir,
            `step-${String(step).padStart(3, '0')}.png`
        );

        // Execute actions sequentially
        try {

            for (const execute of executes) {
                await execute();
            }

        } catch (error) {

            status = 'FAIL';
            executionError = error;

            console.error(
                `Action FAILED: ${action}`,
                error
            );
        }

        // Capture screenshot after all executes
        try {

            const adbArgs = this.deviceSerial
                ? [
                    '-s',
                    this.deviceSerial,
                    'exec-out',
                    'screencap',
                    '-p'
                ]
                : [
                    'exec-out',
                    'screencap',
                    '-p'
                ];

            const image = execFileSync(
                'adb',
                adbArgs,
                {
                    maxBuffer: 30 * 1024 * 1024
                }
            );

            fs.writeFileSync(screenshot, image);

        } catch (error) {

            console.error(
                `Screenshot failed at step ${step}:`,
                error
            );
        }

        // Save action result
        this.results.push({
            step,
            action,
            status,
            screenshot
        });

        this.saveJSON();

        // Stop execution if action failed
        if (status === 'FAIL') {
            throw executionError;
        }
    }

    private saveJSON(): void {

        fs.mkdirSync(this.reportDir, {
            recursive: true
        });

        fs.writeFileSync(
            path.join(
                this.reportDir,
                'test-results.json'
            ),
            JSON.stringify(this.results, null, 2)
        );
    }

    getResults(): ActionResult[] {
        return [...this.results];
    }

    reset(): void {
        this.results = [];
        this.step = 0;
    }
}
