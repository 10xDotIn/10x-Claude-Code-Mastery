# Day 8 Checklist: "Beyond Chat" -- What Are AI Agents & Why They Matter
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **Can explain chatbot vs agent in own words**
  - A chatbot answers single questions with no memory or tools
  - An agent thinks, plans, uses tools (files, APIs, terminal), remembers context, and self-corrects
  - The agent loop: Task -> Think -> Plan -> Execute -> Check -> Repeat

- [ ] **Traced Claude Code's agent loop on a real task**
  - Gave Claude Code a multi-step task (e.g., build a time-display webpage)
  - Observed it planning before acting
  - Watched it create files (tool use)
  - Saw it reference earlier decisions (memory)
  - Noticed it checking or correcting its work (self-correction)

- [ ] **Used Git as a development tool**
  - Initialized a Git repo with `git init`
  - Created a feature branch with `git checkout -b day-08-agent-loop`
  - Made at least 2 commits with clear messages using `git commit -m "..."`
  - Merged the branch back to main with `git checkout main` and `git merge day-08-agent-loop`
  - Can view commit history with `git log --oneline`

- [ ] **Asked Claude Code to review code and applied improvements**
  - Typed a review prompt like: "Review this code for potential issues and suggest improvements"
  - Claude Code identified at least 1 issue or improvement
  - Applied at least 1 suggested improvement
  - Committed the improvement with a descriptive message

- [ ] **Documented 5+ agent steps in a multi-step task**
  - Created agent-loop-notes.md
  - Gave Claude Code a 5+ step task (e.g., contact form with validation, localStorage, dark theme)
  - Annotated at least 5 distinct moments where Claude Code acted as an agent
  - Each annotation identifies the agent behavior: planning, tool use, memory, checking, or self-correction

### Verification
To confirm completion, you should have:
- A working webpage built by Claude Code (time display or contact form)
- A Git repository with at least 2 commits on a feature branch, merged to main
- Code reviewed by Claude Code with at least 1 improvement applied
- A completed `agent-loop-notes.md` file with 5+ annotated agent behaviors
- The ability to explain the agent loop to someone who has never heard of it

### Troubleshooting
- **`git commit` fails with "Author identity unknown"** -- Run: `git config user.email "you@example.com"` and `git config user.name "Your Name"`
- **`git merge` says "Already up to date"** -- Make sure you committed on the feature branch before switching to main
- **Claude Code review says "code looks good"** -- Try a more specific prompt: "Review for security issues, edge cases, and accessibility problems"
