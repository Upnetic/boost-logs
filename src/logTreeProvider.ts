import * as vscode from 'vscode';
import * as path from 'path';
import { LogLocation } from './logFinder';

export class LogItem extends vscode.TreeItem {
    constructor(
        public readonly log: LogLocation,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState
    ) {
        super(
            `Line ${log.line + 1}: ${log.text}`,
            collapsibleState
        );

        this.description = `Line ${log.line + 1}`;
        this.tooltip = this.generateTooltip();
        this.iconPath = this.getIcon();
        this.command = this.generateCommand();
    }

    private generateTooltip(): string {
        const file = vscode.workspace.asRelativePath(this.log.file);
        const status = this.log.isCommented ? '⚠️ Commented' : '✓ Active';
        return `${status}\n${file}:${this.log.line + 1}\n${this.log.text}`;
    }

    private getIcon(): vscode.ThemeIcon {
        if (this.log.isCommented) {
            return new vscode.ThemeIcon('comment', new vscode.ThemeColor('editor.foreground'));
        }

        switch (this.log.text) {
            case /console\.error/.test(this.log.text) ? this.log.text : '':
                return new vscode.ThemeIcon('error', new vscode.ThemeColor('errorForeground'));
            case /console\.warn/.test(this.log.text) ? this.log.text : '':
                return new vscode.ThemeIcon('warning', new vscode.ThemeColor('warningForeground'));
            case /console\.debug/.test(this.log.text) ? this.log.text : '':
                return new vscode.ThemeIcon('debug', new vscode.ThemeColor('debugConsole.infoForeground'));
            default:
                return new vscode.ThemeIcon('output', new vscode.ThemeColor('foreground'));
        }
    }

    private generateCommand(): vscode.Command | undefined {
        return {
            title: 'Jump to Log',
            command: 'enhanced-console-log.jumpToLog',
            arguments: [
                vscode.Uri.file(this.log.file),
                new vscode.Position(this.log.line, this.log.column)
            ]
        };
    }
}

export class LogFileNode extends vscode.TreeItem {
    constructor(
        public readonly filePath: string,
        public readonly logs: LogLocation[]
    ) {
        super(
            path.basename(filePath),
            vscode.TreeItemCollapsibleState.Collapsed
        );

        this.tooltip = filePath;
        this.description = `${logs.length} log(s)`;
        this.iconPath = new vscode.ThemeIcon('file');

        this.contextValue = 'logFile';
    }
}

export class LogTreeProvider implements vscode.TreeDataProvider<LogItem | LogFileNode> {
    private _onDidChangeTreeData = new vscode.EventEmitter<LogItem | LogFileNode | undefined | null | void>();
    readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

    private logs: LogLocation[] = [];
    private workspaceRoot: string | undefined;

    constructor() {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        this.workspaceRoot = workspaceFolders?.[0]?.uri.fsPath;
    }

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    setLogs(logs: LogLocation[]): void {
        this.logs = logs;
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: LogItem | LogFileNode): vscode.TreeItem {
        return element;
    }

    getChildren(element?: LogItem | LogFileNode): LogItem[] | LogFileNode[] | undefined {
        if (!element) {
            // Root level: group logs by file
            return this.groupLogsByFile();
        }

        if (element instanceof LogFileNode) {
            // File node: show individual logs
            return element.logs.map(log => new LogItem(log, vscode.TreeItemCollapsibleState.None));
        }

        return undefined;
    }

    private groupLogsByFile(): LogFileNode[] {
        const files = new Map<string, LogLocation[]>();

        this.logs.forEach(log => {
            const relativePath = this.workspaceRoot
                ? path.relative(this.workspaceRoot, log.file)
                : log.file;

            const existing = files.get(relativePath) || [];
            existing.push(log);
            files.set(relativePath, existing);
        });

        return Array.from(files.entries()).map(
            ([filePath, logs]) => new LogFileNode(filePath, logs)
        );
    }

}
