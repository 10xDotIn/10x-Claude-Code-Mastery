# Day 1 Checklist: "The New Way to Code"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- A computer (Mac, Windows, or Linux)
- An internet connection
- 15 minutes of focused time

---

### Daily Checklist

- [ ] **Claude Code installed & authenticated**
  - Node.js installed (verify with `node --version` -- should show v18+)
  - Claude Code installed (ran `npm install -g @anthropic-ai/claude-code`)
  - Authentication complete (ran `claude` and connected Anthropic account or Claude Max subscription)
  - Can see the Claude Code prompt and type messages

- [ ] **First Claude Code session completed**
  - Started a Claude Code session by typing `claude`
  - Asked at least one question (e.g., "What can you do?")
  - Received a response from Claude Code
  - Exited the session with `/exit` or Ctrl+C

- [ ] **Hello World webpage running in browser**
  - Used Claude Code to create an index.html file
  - Page displays "Hello World" with dark background and gradient
  - Applied at least one refinement (improved styling, added animation, or added interactivity)
  - Page is viewable in your web browser

---

### Verification Steps

1. Open terminal and run: `claude --version` -- you should see a version number
2. Open the Hello World webpage in your browser -- it should display your styled page
3. Check that you can start and stop Claude Code without errors

### Troubleshooting

| Issue | Solution |
|-------|----------|
| `npm: command not found` | Node.js not installed. Download from nodejs.org |
| Permission error during install | Mac/Linux: use `sudo npm install -g @anthropic-ai/claude-code`. Windows: run terminal as Administrator |
| Authentication fails | Check your API key at console.anthropic.com or verify your Claude subscription is active |
| `claude: command not found` after install | Close and reopen your terminal, or run `npx @anthropic-ai/claude-code` instead |
