import * as vscode from 'vscode';
import { ASTParser } from './astParser';

export interface LogStatement {
    line: number;
    column: number;
    text: string;
    isCommented: boolean;
    range: vscode.Range;
}

export class LogManager {
    private parser: ASTParser;

    constructor() {
        this.parser = new ASTParser();
    }

    /**
     * Insert a console.log statement for the selected variable or expression
     */
    async insertLog(editor: vscode.TextEditor): Promise<void> {
        const document = editor.document;
        const selection = editor.selection;
        const selectedText = document.getText(selection).trim();

        if (!selectedText) {
            vscode.window.showWarningMessage('Please select a variable or expression');
            return;
        }

        // Check if language is supported
        if (!this.parser.isLanguageSupported(document.languageId)) {
            vscode.window.showWarningMessage(
                `Language "${document.languageId}" is not supported yet. Supported: ${this.parser.getSupportedLanguages().join(', ')}`
            );
            return;
        }

        // Get the line where we'll insert the log
        const line = selection.active.line;
        const lineText = document.lineAt(line).text;
        const indentation = this.getIndentation(lineText);

        // Generate log statement based on language
        const logStatement = this.parser.generateLogStatement(
            document,
            selectedText,
            line,
            indentation
        );

        // Insert at the next line
        const position = new vscode.Position(line + 1, 0);
        await editor.edit(editBuilder => {
            editBuilder.insert(position, logStatement + '\n');
        });

        // Move cursor to the inserted line
        const newPosition = position.translate(1, 0);
        editor.selection = new vscode.Selection(newPosition, newPosition);
    }

    /**
     * Find all console.log statements in the current file
     */
    findLogsInFile(document: vscode.TextDocument): LogStatement[] {
        const text = document.getText();
        const logs: LogStatement[] = [];
        const lines = text.split('\n');

        // Regex to find console.log statements (including commented ones)
        const logRegex = /^(\s*)(\/\/)?\s*console\.(log|warn|error|info|debug|table)\s*\(/;

        lines.forEach((line, index) => {
            const match = line.match(logRegex);
            if (match) {
                const isCommented = !!match[2];
                const startChar = match[1]?.length || 0;
                const endChar = line.length;

                logs.push({
                    line: index,
                    column: startChar,
                    text: line.trim(),
                    isCommented,
                    range: new vscode.Range(
                        new vscode.Position(index, 0),
                        new vscode.Position(index, endChar)
                    )
                });
            }
        });

        return logs;
    }

    /**
     * Delete all console.log statements in the current file
     */
    async deleteLogsInFile(editor: vscode.TextEditor): Promise<number> {
        const document = editor.document;
        const logs = this.findLogsInFile(document);

        if (logs.length === 0) {
            return 0;
        }

        await editor.edit(editBuilder => {
            // Delete in reverse order to maintain correct positions
            logs.reverse().forEach(log => {
                // Delete the entire line including newline
                const fullLineRange = new vscode.Range(
                    new vscode.Position(log.line, 0),
                    new vscode.Position(log.line + 1, 0)
                );
                editBuilder.delete(fullLineRange);
            });
        });

        return logs.length;
    }

    /**
     * Comment all console.log statements in the current file
     */
    async commentLogs(editor: vscode.TextEditor): Promise<number> {
        const document = editor.document;
        const logs = this.findLogsInFile(document);
        const uncommentedLogs = logs.filter(log => !log.isCommented);

        if (uncommentedLogs.length === 0) {
            return 0;
        }

        await editor.edit(editBuilder => {
            uncommentedLogs.forEach(log => {
                const lineText = document.lineAt(log.line).text;
                const indentation = this.getIndentation(lineText);
                const commentedText = lineText.replace(
                    /^(\s*)console\./,
                    `${indentation}// console.`
                );

                editBuilder.replace(log.range, commentedText);
            });
        });

        return uncommentedLogs.length;
    }

    /**
     * Uncomment all console.log statements in the current file
     */
    async uncommentLogs(editor: vscode.TextEditor): Promise<number> {
        const document = editor.document;
        const logs = this.findLogsInFile(document);
        const commentedLogs = logs.filter(log => log.isCommented);

        if (commentedLogs.length === 0) {
            return 0;
        }

        await editor.edit(editBuilder => {
            commentedLogs.forEach(log => {
                const lineText = document.lineAt(log.line).text;
                const uncommentedText = lineText.replace(/\/\/\s*console\./, 'console.');

                editBuilder.replace(log.range, uncommentedText);
            });
        });

        return commentedLogs.length;
    }

    /**
     * Get the indentation of a line
     */
    private getIndentation(line: string): string {
        const match = line.match(/^(\s*)/);
        return match ? match[1] : '';
    }
}
