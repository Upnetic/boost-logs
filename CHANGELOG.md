# Changelog

All notable changes to Enhanced Console Log will be documented in this file.

## [1.0.0] - 2026-06-03

### Added
- Initial release of Enhanced Console Log extension
- Insert console logs with intelligent placement for selected variables
- Multi-language support: JavaScript, TypeScript, JSX, TSX, Python, PHP, Java, C#, Go, Ruby, Rust
- Workspace-wide log discovery and management
- Tree view UI for visualizing all logs in workspace
- Jump to log location from tree view with single click
- Language-specific log formatting (e.g., Python print, PHP error_log)
- Comment/uncomment logs for temporary debugging
- Bulk delete operations with safety confirmations
- Auto-detect language and apply appropriate log syntax
- Output channel for operation logging and debugging

### Features
- **Insert Log** (Cmd+Shift+L / Ctrl+Shift+L): Insert formatted log for selected variable
- **Show Logs** (Cmd+Shift+K / Ctrl+Shift+K): Display all logs in workspace tree view
- **Delete Logs in File** (Alt+Shift+L): Remove all logs from current file
- **Delete All Logs**: Remove all logs from entire workspace
- **Comment/Uncomment**: Toggle comment state for logs in current file
- **Jump to Log**: Click log in tree view to navigate to its location

### Known Limitations
- Comments within log statements may affect detection
- Complex nested expressions might need manual adjustment
- Minified code won't be properly formatted

## Future Planned Features

### 2.0.0
- Custom log formatting templates
- Configurable keyboard shortcuts
- Exclude directories for workspace search
- Log filtering and search in tree view
- Settings UI for preferences
- Performance optimizations for large workspaces

### 3.0.0
- Additional language support (Go, Kotlin, Swift, etc.)
- Log history and undo/redo
- Integration with debugger
- Performance profiling based on logs
- Export logs to file
- Collaboration features

## Support

For issues, feature requests, or contributions, please visit the GitHub repository.
