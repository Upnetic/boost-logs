# Enhanced Console Log

Advanced console logging extension for VS Code with workspace-wide management and multi-language support.

## Features

✨ **Smart Console Logging**
- Insert console logs with intelligent placement using AST parsing
- Auto-detect variable/expression context
- Include file name and line number in log statements

🌍 **Multi-Language Support**
- JavaScript / TypeScript / JSX / TSX
- Python
- PHP
- Java
- C# / C++
- Go
- Ruby
- Rust
- Language-specific log formatting automatically applied

📊 **Workspace-Wide Management**
- Find all console logs across entire workspace
- Search and filter logs by file
- View logs in a tree view sidebar
- See active vs commented logs at a glance

🎯 **Log Operations**
- Delete all logs in current file or entire workspace
- Comment/uncomment logs for debugging
- Bulk operations with safety confirmations
- Preserves code indentation and formatting

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "Enhanced Console Log"
4. Click Install

Or install from marketplace: [Enhanced Console Log](https://marketplace.visualstudio.com/items?itemName=enhanced-console-log)

## Usage

### Insert Console Log
- **Shortcut**: `Cmd+Alt+L` (Mac) / `Ctrl+Alt+L` (Windows/Linux)
- Select a variable or expression
- Press the shortcut or use context menu
- Log inserted on next line with automatic indentation

### View All Logs
- **Shortcut**: `Cmd+Alt+K` (Mac) / `Ctrl+Alt+K` (Windows/Linux)
- Opens tree view showing all logs in workspace
- Click any log to jump to its location
- Grouped by file for easy navigation

### Delete Logs in Current File
- **Shortcut**: `Alt+Shift+D`
- Or use Command Palette: "Delete All Console Logs in Current File"
- Removes all logs from active file

### Delete All Logs
- Command Palette: "Delete All Console Logs"
- Removes all logs from entire workspace
- Requires confirmation before proceeding

### Comment/Uncomment Logs
- **Comment Logs**: `Alt+Shift+C`
- **Uncomment Logs**: `Alt+Shift+U`
- Toggle comment state for all logs in current file
- Useful for temporary debugging without deletion

## Keyboard Shortcuts

| Action | Mac | Windows/Linux |
|--------|-----|---------------|
| Insert Log | `Cmd+Alt+L` | `Ctrl+Alt+L` |
| Show All Logs | `Cmd+Alt+K` | `Ctrl+Alt+K` |
| Delete Logs in File | `Alt+Shift+D` | `Alt+Shift+D` |
| Comment Logs in File | `Alt+Shift+C` | `Alt+Shift+C` |
| Uncomment Logs in File | `Alt+Shift+U` | `Alt+Shift+U` |

## Configuration

Currently uses default settings. Future versions will include:
- Custom log formatting templates
- Configurable keyboard shortcuts
- Excluded directories for workspace search
- Log output styling preferences

## Supported Languages

| Language | Support | Log Method |
|----------|---------|-----------|
| JavaScript | ✅ | console.log/warn/error/info/debug/table |
| TypeScript | ✅ | console.log/warn/error/info/debug/table |
| JSX/TSX | ✅ | console.log/warn/error/info/debug/table |
| Python | ✅ | print / logging module |
| PHP | ✅ | var_dump / error_log |
| Java | ✅ | System.out.println / logger |
| C# | ✅ | Console.WriteLine / Debug.WriteLine |
| Go | ✅ | fmt.Println / log.Println |
| Ruby | ✅ | puts / p / Rails.logger |
| Rust | ✅ | println! / eprintln! / dbg! |

## Tips

- **Safe Deletion**: Use "Comment" feature first to test, then delete if confident
- **Workspace Search**: "Show Console Logs" gives overview of all debugging statements
- **Quick Debug**: Insert logs, run code, then use bulk delete to clean up
- **Cross-Language**: Works seamlessly when switching between different file types

## Privacy & Security

- All processing happens locally in your VS Code instance
- No data is sent to external servers
- No telemetry or tracking
- Fully open source

## Known Limitations

- Comments within log statements may affect detection
- Complex expressions might need manual adjustment
- Minified code won't be properly formatted

## Contributing

Found a bug or have a feature request? Let us know!

## License

MIT License - feel free to use, modify, and distribute
