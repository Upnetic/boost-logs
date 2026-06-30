import * as vscode from 'vscode';
import * as path from 'path';
import { ASTParser } from './astParser';

export interface LogLocation {
    file: string;
    line: number;
    column: number;
    text: string;
    isCommented: boolean;
    language: string;
}

export class LogFinder {
    private parser: ASTParser;
    private outputChannel: vscode.OutputChannel;

    constructor() {
        this.parser = new ASTParser();
        this.outputChannel = vscode.window.createOutputChannel('Enhanced Console Log');
    }

    /**
     * Find all log statements in the workspace
     */
    async findAllLogs(): Promise<LogLocation[]> {
        const logs: LogLocation[] = [];
        const workspaceFolders = vscode.workspace.workspaceFolders;

        if (!workspaceFolders) {
            vscode.window.showWarningMessage('No workspace folder open');
            return logs;
        }

        this.outputChannel.appendLine('Searching for console logs in workspace...');

        // Get all supported languages
        const supportedLanguages = this.parser.getSupportedLanguages();

        // Create file patterns for each language
        const filePatterns = this.getFilePatterns(supportedLanguages);

        // Search for files
        const files = await vscode.workspace.findFiles(
            `**/*.{${filePatterns.join(',')}}`,
            '**/node_modules/**'
        );

        this.outputChannel.appendLine(`Found ${files.length} files to scan`);

        // Process each file
        for (const file of files) {
            const fileLogs = await this.findLogsInFile(file);
            logs.push(...fileLogs);
        }

        this.outputChannel.appendLine(`Total logs found: ${logs.length}`);
        return logs;
    }

    /**
     * Find log statements in a specific file
     */
    async findLogsInFile(uri: vscode.Uri): Promise<LogLocation[]> {
        const logs: LogLocation[] = [];

        try {
            const document = await vscode.workspace.openTextDocument(uri);
            const text = document.getText();
            const lines = text.split('\n');
            const languageId = document.languageId;

            // Check if language is supported
            if (!this.parser.isLanguageSupported(languageId)) {
                return logs;
            }

            const config = this.parser.getLanguageConfig(document);
            if (!config) {
                return logs;
            }

            // Create regex patterns for this language
            const patterns = config.logPatterns.map(p => new RegExp(p));
            const commentPrefix = config.commentPrefix;

            lines.forEach((line, index) => {
                const trimmedLine = line.trim();

                // Check if line contains any log pattern
                for (const pattern of patterns) {
                    if (pattern.test(line)) {
                        const isCommented = trimmedLine.startsWith(commentPrefix);
                        const column = line.search(/\S/); // First non-whitespace char

                        logs.push({
                            file: uri.fsPath,
                            line: index,
                            column: column >= 0 ? column : 0,
                            text: line.trim(),
                            isCommented,
                            language: languageId
                        });
                        break; // Found a match, no need to check other patterns
                    }
                }
            });
        } catch (error) {
            this.outputChannel.appendLine(`Error reading file ${uri.fsPath}: ${error}`);
        }

        return logs;
    }

    /**
     * Delete all log statements in the workspace
     */
    async deleteAllLogs(): Promise<number> {
        const logs = await this.findAllLogs();

        if (logs.length === 0) {
            return 0;
        }

        // Group logs by file
        const logsByFile = new Map<string, LogLocation[]>();
        logs.forEach(log => {
            const fileLogs = logsByFile.get(log.file) || [];
            fileLogs.push(log);
            logsByFile.set(log.file, fileLogs);
        });

        let totalDeleted = 0;

        // Process each file
        for (const [filePath, fileLogs] of logsByFile) {
            try {
                const uri = vscode.Uri.file(filePath);
                const document = await vscode.workspace.openTextDocument(uri);
                const edit = new vscode.WorkspaceEdit();

                // Sort logs by line number in reverse order to maintain positions
                const sortedLogs = fileLogs.sort((a, b) => b.line - a.line);

                sortedLogs.forEach(log => {
                    // Delete the entire line including newline
                    const range = new vscode.Range(
                        new vscode.Position(log.line, 0),
                        new vscode.Position(log.line + 1, 0)
                    );
                    edit.delete(uri, range);
                });

                const success = await vscode.workspace.applyEdit(edit);
                if (success) {
                    await document.save();
                    totalDeleted += sortedLogs.length;
                    this.outputChannel.appendLine(
                        `Deleted ${sortedLogs.length} logs from ${path.basename(filePath)}`
                    );
                }
            } catch (error) {
                this.outputChannel.appendLine(
                    `Error deleting logs from ${filePath}: ${error}`
                );
            }
        }

        return totalDeleted;
    }

    /**
     * Comment all log statements in the workspace
     */
    async commentAllLogs(): Promise<number> {
        const logs = await this.findAllLogs();
        const uncommentedLogs = logs.filter(log => !log.isCommented);

        if (uncommentedLogs.length === 0) {
            return 0;
        }

        // Group logs by file
        const logsByFile = new Map<string, LogLocation[]>();
        uncommentedLogs.forEach(log => {
            const fileLogs = logsByFile.get(log.file) || [];
            fileLogs.push(log);
            logsByFile.set(log.file, fileLogs);
        });

        let totalCommented = 0;

        // Process each file
        for (const [filePath, fileLogs] of logsByFile) {
            try {
                const uri = vscode.Uri.file(filePath);
                const document = await vscode.workspace.openTextDocument(uri);
                const edit = new vscode.WorkspaceEdit();

                fileLogs.forEach(log => {
                    const line = document.lineAt(log.line);
                    const commentPrefix = this.parser.getCommentPrefix(log.language);
                    const indentation = line.text.match(/^(\s*)/)?.[1] || '';
                    const commentedText = line.text.replace(
                        /^(\s*)/,
                        `${indentation}${commentPrefix} `
                    );

                    edit.replace(uri, line.range, commentedText);
                });

                const success = await vscode.workspace.applyEdit(edit);
                if (success) {
                    await document.save();
                    totalCommented += fileLogs.length;
                    this.outputChannel.appendLine(
                        `Commented ${fileLogs.length} logs in ${path.basename(filePath)}`
                    );
                }
            } catch (error) {
                this.outputChannel.appendLine(
                    `Error commenting logs in ${filePath}: ${error}`
                );
            }
        }

        return totalCommented;
    }

    /**
     * Get file patterns based on supported languages
     */
    private getFilePatterns(languages: string[]): string[] {
        const patterns: string[] = [];
        const languageExtensions: { [key: string]: string[] } = {
            javascript: ['js', 'mjs', 'cjs'],
            typescript: ['ts', 'mts', 'cts'],
            javascriptreact: ['jsx'],
            typescriptreact: ['tsx'],
            python: ['py'],
            php: ['php'],
            java: ['java'],
            csharp: ['cs'],
            go: ['go'],
            ruby: ['rb'],
            rust: ['rs']
        };

        languages.forEach(lang => {
            const exts = languageExtensions[lang];
            if (exts) {
                patterns.push(...exts);
            }
        });

        return [...new Set(patterns)]; // Remove duplicates
    }

    /**
     * Show output channel
     */
    show(): void {
        this.outputChannel.show();
    }
}
