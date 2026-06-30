# Quick Start Guide

Get started with Enhanced Console Log in 2 minutes!

## Installation

1. Open VS Code
2. Press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac)
3. Search for "Enhanced Console Log"
4. Click "Install"

## Basic Usage

### 1. Insert a Console Log

**Fastest way:**
1. Select any variable or expression in your code
2. Press `Cmd+Alt+L` (Mac) or `Ctrl+Alt+L` (Windows/Linux)
3. A formatted log appears on the next line!

**Example:**
```javascript
const userName = "John";
// Select "userName" and press Cmd+Alt+L
// Auto-inserts: console.log('[file.js:1] userName:', userName);
```

### 2. View All Logs in Workspace

**Find all your console logs:**
1. Press `Cmd+Alt+K` (Mac) or `Ctrl+Alt+K` (Windows/Linux)
2. Tree view opens showing all logs grouped by file
3. Click any log to jump to its location

### 3. Clean Up Logs

**Delete logs in current file:**
- Press `Alt+Shift+D`
- All console logs in active file are removed

**Delete all logs in workspace:**
- Open Command Palette: `Cmd+Shift+P` / `Ctrl+Shift+P`
- Type: "Delete All Console Logs"
- Confirm deletion

### 4. Temporary Disable Logs

Instead of deleting, you can comment them out:
1. Press `Alt+Shift+C` (or type "Comment Console Logs" in the Command Palette)
2. All logs in current file become commented
3. Press `Alt+Shift+U` (or type "Uncomment Console Logs" in the Command Palette) to restore them

## Multi-Language Support

Works automatically with:
- **JavaScript/TypeScript**: `console.log('[file.js:10] var:', var);`
- **Python**: `print(f'[file.py:10] var: {var}')`
- **PHP**: `error_log('[file.php:10] var: ' . print_r($var, true));`
- **Java**: `System.out.println("[File.java:10] var: " + var);`
- **Go**: `fmt.Printf("[file.go:10] var: %v\n", var)`
- **Ruby**: `puts "[file.rb:10] var: #{var}"`
- **Rust**: `println!("[file.rs:10] var: {:?}", var);`

## Tips & Tricks

### Tip 1: Quick Debug Workflow
1. Insert logs where needed
2. Run your code
3. Use "Delete All Console Logs" to clean up instantly

### Tip 2: Safe Testing
- Use "Comment Console Logs" first
- Test if you still need them
- Then delete permanently

### Tip 3: Find Forgotten Logs
- Press `Cmd+Alt+K` (Mac) / `Ctrl+Alt+K` (Windows/Linux) before committing code
- Review all logs in tree view
- Clean up any debug logs you forgot

### Tip 4: Context Menu
- Right-click in editor
- Find "Insert Console Log" and "Delete All Console Logs in Current File"

## Keyboard Shortcuts Summary

| Action | Mac | Windows/Linux |
|--------|-----|---------------|
| Insert Log | `Cmd+Alt+L` | `Ctrl+Alt+L` |
| Show All Logs | `Cmd+Alt+K` | `Ctrl+Alt+K` |
| Delete Logs in File | `Alt+Shift+D` | `Alt+Shift+D` |
| Comment Logs in File | `Alt+Shift+C` | `Alt+Shift+C` |
| Uncomment Logs in File | `Alt+Shift+U` | `Alt+Shift+U` |

## Common Issues

**Q: Log not inserting?**
- Make sure you selected a variable or expression first
- Check if your language is supported

**Q: Can't find logs in tree view?**
- Make sure you pressed `Cmd+Shift+K` to refresh
- Check if workspace folder is open

**Q: Wrong language format?**
- VS Code auto-detects language from file extension
- Make sure file is saved with correct extension

## Next Steps

- Read full [README.md](./README.md) for all features
- Check [CHANGELOG.md](./CHANGELOG.md) for updates
- Report issues or suggest features on GitHub

Happy debugging! 🚀
