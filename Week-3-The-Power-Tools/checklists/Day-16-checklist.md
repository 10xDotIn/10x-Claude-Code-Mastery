# Day 16 Checklist: "USB for AI" -- MCP Servers: Connecting Claude to the World
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 15 completed (skills created and working)
- [ ] Node.js 18+ installed

### Daily Tasks
- [ ] **Brave Search MCP installed and working** -- Claude Code returns real web search results when asked to search for something (e.g., "Search the web for best headphones 2026")
- [ ] **Playwright MCP installed and working** -- Claude Code can navigate to a real webpage and describe its contents (e.g., "Go to amazon.com and tell me what's on the homepage")
- [ ] **Web-powered comparison working** -- Successfully ran `/compare` and Claude Code used live web data from MCP instead of just training data

### Verification Steps
1. Check `.claude/settings.json` contains the `mcpServers` section with both `brave-search` and `playwright` configured
2. Ask Claude Code to "Search the web for latest tech news" -- confirm it returns real, current results with URLs
3. Ask Claude Code to "Use the browser to go to example.com and describe the page" -- confirm it navigates and reads the page
4. Run `/compare` on two current products -- confirm the results reference real, current pricing or availability
5. Ask Claude Code to "List all MCP tools you have access to" -- confirm both Brave Search and Playwright tools appear

### Troubleshooting
- If Brave Search fails: verify API key in `.claude/settings.json` matches your Brave Search API dashboard
- If Playwright fails: run `npx playwright install` to install browser binaries
- If neither works after config: restart Claude Code (exit and re-enter)

### Deliverable
Screenshot of a comparison result that uses live web data from MCP servers (showing real, current information rather than generic training data).
