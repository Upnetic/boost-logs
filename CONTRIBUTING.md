# Contributing to Enhanced Console Log

Thank you for your interest in contributing to Enhanced Console Log! Here's how you can help.

## Development Setup

### Prerequisites
- Node.js 16+
- npm or yarn
- VS Code (for testing)

### Installation
```bash
# Clone repository
git clone https://github.com/yourusername/enhanced-console-log.git
cd enhanced-console-log

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes
npm run watch
```

## Project Structure

```
enhanced-console-log/
├── src/
│   ├── extension.ts           # Main extension entry point
│   ├── logManager.ts          # Core logging operations
│   ├── astParser.ts           # Language-specific log formatting
│   ├── logFinder.ts           # Workspace search functionality
│   └── logTreeProvider.ts     # Tree view UI provider
├── dist/                       # Compiled output
├── package.json               # Dependencies & metadata
├── tsconfig.json              # TypeScript config
└── README.md                  # User documentation
```

## Making Changes

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes following the code style
3. Test thoroughly in VS Code
4. Commit with clear messages: `git commit -m "Add feature description"`
5. Push and create a pull request

## Adding Language Support

To add a new language:

1. Edit `src/astParser.ts`
2. Add language config to `initializeLanguageConfigs()`
3. Include:
   - `languageId`: VSCode language identifier
   - `logPatterns`: Regex patterns for log detection
   - `logTemplate`: Function for generating log statements
   - `commentPrefix`: Single-line comment syntax

Example:
```typescript
this.languageConfigs.set('kotlin', {
    languageId: 'kotlin',
    logPatterns: ['println\\(', 'Log\\.d\\('],
    logTemplate: (fileName, line, varName) =>
        `println("[${fileName}:${line}] ${varName}: $${varName}")`,
    commentPrefix: '//'
});
```

## Testing

```bash
# Compile
npm run compile

# Run linter
npm run lint

# Test in VS Code
# Press F5 to open Extension Development Host
```

## Code Style

- Use TypeScript strict mode
- Add JSDoc comments for public methods
- Keep files under 300 lines (chunking principle)
- Use meaningful variable names
- No console.log in production code (use output channel instead)

## Reporting Bugs

- Check existing issues first
- Provide clear reproduction steps
- Include VS Code version and OS
- Share relevant logs from output channel

## License

By contributing, you agree your code is licensed under MIT License.
