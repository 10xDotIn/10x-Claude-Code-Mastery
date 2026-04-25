# Day 2 Checklist: "Your Command Center"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Day 1 completed (Claude Code installed and working)
- Terminal/Command Prompt accessible

---

### Daily Checklist

- [ ] **Project folder created with proper structure**
  - Created `data-dashboard` folder on your computer
  - Inside it, created 4 subfolders: `frontend/`, `backend/`, `data/`, `static/`
  - Can navigate to the project folder using `cd` in the terminal
  - Running `ls` (or `dir` on Windows) inside the project shows all 4 folders

- [ ] **CLAUDE.md written with 3 project instructions**
  - CLAUDE.md file exists in the root of the `data-dashboard` folder
  - Contains a clear project description (what the Data Dashboard is)
  - Contains the tech stack (HTML/CSS/JS, Python/Flask, SQLite, Claude API)
  - Contains at least 3 specific rules for Claude Code to follow
  - Rules are actionable and specific (not vague like "write good code")

- [ ] **Claude Code reads and follows CLAUDE.md instructions**
  - Exited Claude Code and restarted it in the project folder
  - Asked Claude Code "What project am I working on?" -- it correctly described the dashboard project
  - Gave Claude Code a task and verified it followed the rules in CLAUDE.md (e.g., explaining what it's doing before writing code)

- [ ] **Settings.json reviewed and at least one setting customized**
  - Explored global settings at `~/.claude/settings.json`
  - Explored project settings at `.claude/settings.json`
  - Understand the difference: global = personal defaults, project = project-specific overrides
  - Created or modified at least one setting (e.g., tool permissions)
  - Can explain: CLAUDE.md = project knowledge, settings.json = tool behavior

---

### Verification Steps

1. In your terminal, navigate to the project folder and run `ls` -- you should see: `backend/ data/ frontend/ static/ CLAUDE.md`
2. Open CLAUDE.md and verify it has project description + tech stack + 3 rules
3. Start a new Claude Code session and ask about the project -- it should know your context without you explaining
4. Check that `.claude/settings.json` exists in your project (or that you reviewed the global settings)

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Claude Code doesn't read CLAUDE.md | Make sure you're starting Claude Code from inside the project folder (use `cd data-dashboard` first) |
| `cd` not working as expected | Use `pwd` to check your current location. On Windows, use backslashes in paths or forward slashes |
| Can't find the project folder | Use `pwd` to see where you are, then navigate with `cd Desktop/data-dashboard` or wherever you created it |
| CLAUDE.md not being recognized | Make sure the filename is exactly `CLAUDE.md` (capital letters matter on Mac/Linux) |
| Can't find settings.json | Global settings are at `~/.claude/settings.json`. Project settings go in `.claude/settings.json` inside your project folder. The `.claude` folder may need to be created |
| Settings not taking effect | Restart Claude Code after changing settings.json. Make sure the JSON is valid (no trailing commas) |
