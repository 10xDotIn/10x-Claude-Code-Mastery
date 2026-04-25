# Day 15 Checklist: "Teach Claude New Tricks" -- Skills & Custom Commands
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Claude Code installed and authenticated
- [ ] New project folder created for the comparison tool

### Daily Tasks
- [ ] **Created formatting skill** -- File exists at `.claude/commands/format.md` with instructions for reformatting content into clean, professional layouts
- [ ] **Created /compare skill** -- File exists at `.claude/commands/compare.md` with the full 6-step workflow: understand items, research, build table, detailed analysis, recommendation with confidence score, quick verdict
- [ ] **Both skills trigger correctly** -- Typing `/format` followed by messy content produces a clean formatted output, and typing `/compare` followed by two items produces a scored comparison with recommendation
- [ ] **Skill sharing verified** -- Copied one skill file to a different project folder and confirmed it works there (proves portability)

### Verification Steps
1. Run `/format` with a paragraph of unformatted text -- confirm it outputs clean headers, bullets, and a Key Takeaway section
2. Run `/format` with comparison content -- confirm it produces a markdown table
3. Run `/compare ChatGPT vs Claude` -- confirm the output includes: comparison table with emoji indicators, pros/cons for each item, recommendation with confidence percentage, and a quick verdict line
4. Check `.claude/commands/` folder contains both `format.md` and `compare.md`
5. Copy `format.md` to a different project's `.claude/commands/` folder -- open Claude Code in that project and confirm `/format` works there too

### Deliverable
Screenshot of a `/compare` output showing the full comparison table, recommendation, and confidence score.
