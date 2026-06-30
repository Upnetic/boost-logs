import * as vscode from 'vscode';
import { LogManager } from './logManager';
import { LogFinder } from './logFinder';
import { LogTreeProvider } from './logTreeProvider';

let logManager: LogManager;
let logFinder: LogFinder;
let logTreeProvider: LogTreeProvider;

export function activate(context: vscode.ExtensionContext) {
    console.log('Enhanced Console Log extension is now active');

    logManager = new LogManager();
    logFinder = new LogFinder();
    logTreeProvider = new LogTreeProvider();

    // Register tree view for logs
    const treeView = vscode.window.createTreeView('enhancedConsoleLogView', {
        treeDataProvider: logTreeProvider,
        showCollapseAll: true
    });

    context.subscriptions.push(treeView);

    // Command: Insert console log
    const insertLogCommand = vscode.commands.registerCommand(
        'enhanced-console-log.insertLog',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found');
                return;
            }

            try {
                await logManager.insertLog(editor);
                vscode.window.showInformationMessage('Console log inserted successfully');
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to insert log: ${error}`);
            }
        }
    );

    // Command: Show all logs in workspace
    const showLogsCommand = vscode.commands.registerCommand(
        'enhanced-console-log.showLogs',
        async () => {
            try {
                const logs = await logFinder.findAllLogs();
                logTreeProvider.setLogs(logs);
                vscode.commands.executeCommand('enhancedConsoleLogView.focus');

                vscode.window.showInformationMessage(
                    `Found ${logs.length} console logs in workspace`
                );
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to find logs: ${error}`);
            }
        }
    );

    // Command: Delete all logs in workspace
    const deleteLogsCommand = vscode.commands.registerCommand(
        'enhanced-console-log.deleteLogs',
        async () => {
            const result = await vscode.window.showWarningMessage(
                'Delete all console logs in workspace?',
                { modal: true },
                'Delete',
                'Cancel'
            );

            if (result === 'Delete') {
                try {
                    const count = await logFinder.deleteAllLogs();
                    logTreeProvider.refresh();
                    vscode.window.showInformationMessage(
                        `Deleted ${count} console logs from workspace`
                    );
                } catch (error) {
                    vscode.window.showErrorMessage(`Failed to delete logs: ${error}`);
                }
            }
        }
    );

    // Command: Delete logs in current file
    const deleteLogsInFileCommand = vscode.commands.registerCommand(
        'enhanced-console-log.deleteLogsInFile',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found');
                return;
            }

            try {
                const count = await logManager.deleteLogsInFile(editor);
                vscode.window.showInformationMessage(
                    `Deleted ${count} console logs from current file`
                );
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to delete logs: ${error}`);
            }
        }
    );

    // Command: Comment logs
    const commentLogsCommand = vscode.commands.registerCommand(
        'enhanced-console-log.commentLogs',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found');
                return;
            }

            try {
                const count = await logManager.commentLogs(editor);
                vscode.window.showInformationMessage(
                    `Commented ${count} console logs`
                );
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to comment logs: ${error}`);
            }
        }
    );

    // Command: Uncomment logs
    const uncommentLogsCommand = vscode.commands.registerCommand(
        'enhanced-console-log.uncommentLogs',
        async () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                vscode.window.showErrorMessage('No active editor found');
                return;
            }

            try {
                const count = await logManager.uncommentLogs(editor);
                vscode.window.showInformationMessage(
                    `Uncommented ${count} console logs`
                );
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to uncomment logs: ${error}`);
            }
        }
    );

    // Command: Jump to log location
    const jumpToLogCommand = vscode.commands.registerCommand(
        'enhanced-console-log.jumpToLog',
        async (uri: vscode.Uri, position: vscode.Position) => {
            try {
                const document = await vscode.workspace.openTextDocument(uri);
                const editor = await vscode.window.showTextDocument(document);
                editor.selection = new vscode.Selection(position, position);
                editor.revealRange(
                    new vscode.Range(position, position),
                    vscode.TextEditorRevealType.InCenter
                );
            } catch (error) {
                vscode.window.showErrorMessage(`Failed to open file: ${error}`);
            }
        }
    );

    context.subscriptions.push(
        insertLogCommand,
        showLogsCommand,
        deleteLogsCommand,
        deleteLogsInFileCommand,
        commentLogsCommand,
        uncommentLogsCommand,
        jumpToLogCommand
    );
}

export function deactivate() {
    // Cleanup if needed
}
