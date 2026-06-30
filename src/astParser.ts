import * as vscode from 'vscode';

export interface LanguageConfig {
    languageId: string;
    logPatterns: string[];
    logTemplate: (fileName: string, line: number, varName: string) => string;
    commentPrefix: string;
}

export class ASTParser {
    private languageConfigs: Map<string, LanguageConfig>;

    constructor() {
        this.languageConfigs = new Map();
        this.initializeLanguageConfigs();
    }

    /**
     * Initialize language-specific configurations
     */
    private initializeLanguageConfigs(): void {
        // JavaScript / TypeScript
        const jsConfig: LanguageConfig = {
            languageId: 'javascript',
            logPatterns: [
                'console\\.log',
                'console\\.warn',
                'console\\.error',
                'console\\.info',
                'console\\.debug',
                'console\\.table'
            ],
            logTemplate: (fileName, line, varName) =>
                `console.log('[${fileName}:${line}] ${varName}:', ${varName});`,
            commentPrefix: '//'
        };

        this.languageConfigs.set('javascript', jsConfig);
        this.languageConfigs.set('typescript', jsConfig);
        this.languageConfigs.set('javascriptreact', jsConfig);
        this.languageConfigs.set('typescriptreact', jsConfig);

        // Python
        this.languageConfigs.set('python', {
            languageId: 'python',
            logPatterns: [
                'print\\(',
                'logging\\.debug',
                'logging\\.info',
                'logging\\.warning',
                'logging\\.error',
                'logging\\.critical'
            ],
            logTemplate: (fileName, line, varName) =>
                `print(f'[${fileName}:${line}] ${varName}: {${varName}}')`,
            commentPrefix: '#'
        });

        // PHP
        this.languageConfigs.set('php', {
            languageId: 'php',
            logPatterns: [
                'var_dump\\(',
                'print_r\\(',
                'echo\\s+',
                'error_log\\('
            ],
            logTemplate: (fileName, line, varName) =>
                `error_log('[${fileName}:${line}] ${varName}: ' . print_r($${varName}, true));`,
            commentPrefix: '//'
        });

        // Java
        this.languageConfigs.set('java', {
            languageId: 'java',
            logPatterns: [
                'System\\.out\\.println',
                'System\\.err\\.println',
                'logger\\.debug',
                'logger\\.info',
                'logger\\.warn',
                'logger\\.error'
            ],
            logTemplate: (fileName, line, varName) =>
                `System.out.println("[${fileName}:${line}] ${varName}: " + ${varName});`,
            commentPrefix: '//'
        });

        // C# / C++
        const cConfig: LanguageConfig = {
            languageId: 'csharp',
            logPatterns: [
                'Console\\.WriteLine',
                'Debug\\.WriteLine',
                'Console\\.Write'
            ],
            logTemplate: (fileName, line, varName) =>
                `Console.WriteLine($"[${fileName}:${line}] ${varName}: {${varName}}");`,
            commentPrefix: '//'
        };

        this.languageConfigs.set('csharp', cConfig);

        // Go
        this.languageConfigs.set('go', {
            languageId: 'go',
            logPatterns: [
                'fmt\\.Println',
                'fmt\\.Printf',
                'log\\.Println',
                'log\\.Printf'
            ],
            logTemplate: (fileName, line, varName) =>
                `fmt.Printf("[${fileName}:${line}] ${varName}: %v\\n", ${varName})`,
            commentPrefix: '//'
        });

        // Ruby
        this.languageConfigs.set('ruby', {
            languageId: 'ruby',
            logPatterns: [
                'puts\\s+',
                'p\\s+',
                'pp\\s+',
                'Rails\\.logger'
            ],
            logTemplate: (fileName, line, varName) =>
                `puts "[${fileName}:${line}] ${varName}: #{${varName}}"`,
            commentPrefix: '#'
        });

        // Rust
        this.languageConfigs.set('rust', {
            languageId: 'rust',
            logPatterns: [
                'println!',
                'eprintln!',
                'dbg!'
            ],
            logTemplate: (fileName, line, varName) =>
                `println!("[${fileName}:${line}] ${varName}: {:?}", ${varName});`,
            commentPrefix: '//'
        });
    }

    /**
     * Get language configuration for the given document
     */
    getLanguageConfig(document: vscode.TextDocument): LanguageConfig | undefined {
        return this.languageConfigs.get(document.languageId);
    }

    /**
     * Detect if a line contains a log statement
     */
    isLogStatement(line: string, languageId: string): boolean {
        const config = this.languageConfigs.get(languageId);
        if (!config) {
            return false;
        }

        for (const pattern of config.logPatterns) {
            const regex = new RegExp(pattern);
            if (regex.test(line)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Generate log statement based on language
     */
    generateLogStatement(
        document: vscode.TextDocument,
        varName: string,
        line: number,
        indentation: string
    ): string {
        const config = this.getLanguageConfig(document);
        if (!config) {
            // Fallback to console.log
            const fileName = document.fileName.split('/').pop() || 'unknown';
            return `${indentation}console.log('[${fileName}:${line + 1}] ${varName}:', ${varName});`;
        }

        const fileName = document.fileName.split('/').pop() || 'unknown';
        const logStatement = config.logTemplate(fileName, line + 1, varName);
        return `${indentation}${logStatement}`;
    }

    /**
     * Get comment prefix for the language
     */
    getCommentPrefix(languageId: string): string {
        const config = this.languageConfigs.get(languageId);
        return config?.commentPrefix || '//';
    }

    /**
     * Check if the language is supported
     */
    isLanguageSupported(languageId: string): boolean {
        return this.languageConfigs.has(languageId);
    }

    /**
     * Get all supported languages
     */
    getSupportedLanguages(): string[] {
        return Array.from(this.languageConfigs.keys());
    }
}
