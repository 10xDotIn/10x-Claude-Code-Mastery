# Day 19 Checklist: "Hooks: The Secret Weapon" -- Claude Code Hooks Deep Dive
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 18 completed (comparison engine working)
- [ ] Python `black` formatter installed (`pip install black`)
- [ ] Python `pytest` installed (`pip install pytest`)

### Daily Tasks
- [ ] **PreToolUse safety hook blocks dangerous operations** -- Asking Claude Code to run `rm`, `del`, `--force`, or similar destructive commands triggers a warning and the action is blocked (exit code 2)
- [ ] **PostToolUse quality hook automatically runs linter after every file write** -- Verify by writing a `.py` file and checking that Black formatted it (auto-format output appears in terminal)
- [ ] **PostToolUse auto-test hook runs tests when matching test file exists** -- Verify by modifying a file that has a `test_` counterpart and checking that pytest output appears
- [ ] **Notification hook fires on task completion** -- When Claude Code finishes a task, a "DONE!" message appears or a terminal bell sounds

### Verification Steps
1. Check `.claude/settings.json` contains a `hooks` section with `PreToolUse`, `PostToolUse`, and `Notification` entries
2. Check `.claude/hooks/` folder contains four scripts: `safety-guard.sh`, `auto-format.sh`, `auto-test.sh`, `notify-complete.sh`
3. **Safety hook test:** Ask Claude Code to `rm -rf node_modules` -- confirm it shows a warning and does NOT delete anything
4. **Safety hook negative test:** Ask Claude Code to `ls -la` -- confirm it runs normally without any warning
5. **Quality hook test:** Ask Claude Code to create a messy Python file -- confirm the file is auto-formatted after creation (check with `cat` or `Show me the file`)
6. **Auto-test hook test:** Create a file with a matching `test_` file, then modify the original -- confirm pytest runs automatically and shows results
7. **Notification hook test:** Ask Claude Code to perform a task -- confirm "DONE!" message or bell sounds on completion
8. Verify safe commands still work normally and aren't blocked by the safety hook

### Troubleshooting
- If hooks don't fire: restart Claude Code after editing settings.json -- hooks are loaded at startup
- If safety hook blocks everything: check the script only matches destructive keywords, not all commands
- If auto-format fails: ensure `black` is installed and available in PATH
- If auto-test hook doesn't run: ensure `pytest` is installed, and check the hook script correctly detects matching test files
- If notification doesn't sound: terminal bell may be muted in your terminal settings -- check for the text message instead
- If hooks cause errors: test scripts manually with `bash .claude/hooks/safety-guard.sh` to see error output
- On Windows, check hook scripts use LF line endings (not CRLF) -- some editors add Windows line endings that break bash

### Deliverable
Screenshot of `.claude/settings.json` showing all three hooks configured alongside MCP servers.
