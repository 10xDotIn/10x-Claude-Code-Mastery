# Day 12 Checklist: "Keybindings & Sessions" -- Mastering Claude Code Efficiency
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **At least 2 custom keybindings set in ~/.claude/keybindings.json and tested**
  - Created the file at `~/.claude/keybindings.json`
  - Added at least 2 custom keybindings (e.g., Ctrl+Shift+N for new conversation, Ctrl+Shift+S for save context)
  - Restarted Claude Code and verified the custom keybindings work
  - Also know these 5 default shortcuts by heart:
    - Enter: submit prompt
    - Shift+Enter: new line without sending
    - Escape: interrupt Claude Code mid-response
    - Tab or y: accept a proposed file change
    - Ctrl+C (twice): exit Claude Code
  - Practiced the interrupt workflow: send prompt -> Escape mid-response -> redirect

- [ ] **Created and managed multiple Claude Code sessions**
  - Started a fresh session with `claude` in a project directory
  - Gave it project context (described the project, asked about files)
  - Exited with Ctrl+C twice
  - Resumed the same session with `claude --resume`
  - Verified context was preserved (Claude remembered the project)
  - Started Claude Code in a different directory and confirmed separate context

- [ ] **Claude Code settings.json reviewed with at least 2 settings changed from defaults**
  - Opened `~/.claude/settings.json` and reviewed all available options
  - Changed at least 2 settings from their defaults (e.g., auto-approval for read operations, model selection, permission configurations, or MCP server configs)
  - Verified the changes took effect by restarting Claude Code
  - Can explain what each changed setting does and why you chose that value

- [ ] **Global and project CLAUDE.md files created**
  - Created global `~/.claude/CLAUDE.md` with personal preferences (communication style, coding preferences, project management rules)
  - Created or updated project `CLAUDE.md` in the chatbot project folder with project-specific context (architecture, webhook URL, design guidelines)
  - Tested that Claude Code reads the CLAUDE.md by starting a new session and asking "What do you know about this project?"

### Verification
1. Verify `~/.claude/keybindings.json` exists with at least 2 custom bindings: `cat ~/.claude/keybindings.json`
2. Verify settings.json has been modified: `cat ~/.claude/settings.json` and confirm at least 2 non-default values
3. Start Claude Code in your chatbot project folder
4. Ask: "What is this project about?" -- it should reference your project CLAUDE.md
5. Give it a task, then hit Escape to interrupt -- verify you can redirect
6. Exit and resume with `claude --resume` -- verify it remembers context

### Troubleshooting
- **Keybindings not taking effect** -- Restart Claude Code completely (exit and re-launch). Check the JSON syntax is valid.
- **settings.json changes not working** -- Verify the JSON is valid (no trailing commas, proper quotes). Restart Claude Code after changes.
- **CLAUDE.md not being read** -- Make sure the file is in the exact right location: `~/.claude/CLAUDE.md` for global, or `.claude/CLAUDE.md` (or root `CLAUDE.md`) in the project directory.
