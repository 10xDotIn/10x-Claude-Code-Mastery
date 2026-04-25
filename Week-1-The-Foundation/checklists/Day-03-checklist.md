# Day 3 Checklist: "Context is King"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Day 2 completed (project folder and CLAUDE.md set up)
- Claude Code running in the data-dashboard project

---

### Daily Checklist

- [ ] **Completed 3 iteration cycles on one feature**
  - Gave Claude Code an initial build prompt for the landing page
  - Reviewed the first result and identified specific improvements
  - Provided a second prompt with visual refinements (spacing, colors, layout)
  - Provided a third prompt with polish details (shadows, animations, hover effects)
  - Can see a clear improvement from iteration 1 to iteration 3

- [ ] **Successfully edited 3+ files in a single Claude Code session**
  - Gave Claude Code a multi-file prompt (e.g., the status bar exercise)
  - Claude Code modified HTML, CSS, and JS files in one go
  - All three files reference each other correctly (CSS classes match HTML, JS targets right IDs)
  - The result works in the browser without manual fixes

- [ ] **Dashboard frontend skeleton running in browser**
  - `frontend/index.html` opens in the browser and displays the full dashboard layout
  - Three sections visible: Upload zone, Data table placeholder, AI query section
  - Navigation bar with "Data Dashboard" title and dark/light mode toggle
  - Dark theme applied with blue accent color (#3B82F6)
  - Files organized: HTML in frontend/, CSS in frontend/, JS in frontend/

---

### Verification Steps

1. Open `http://localhost:5000` or the `frontend/index.html` file -- you should see the complete dashboard skeleton
2. Check that the dark/light mode toggle works and preference persists on page refresh
3. Resize the browser to mobile width -- the layout should adapt without breaking
4. Look at your terminal history -- you should see at least 3 rounds of refining the same feature
5. Verify that the status bar (or your multi-file exercise) shows changes across HTML, CSS, and JS files

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Page looks broken or unstyled | Check that styles.css is properly linked in index.html. Ask Claude Code "Check if my CSS file is linked correctly" |
| Dark/light toggle doesn't work | Ask Claude Code "Debug the dark/light mode toggle -- it's not switching" |
| Layout doesn't respond to screen size | Ask Claude Code "Make the dashboard fully responsive for mobile screens" |
| Claude Code ignores CLAUDE.md rules | Restart Claude Code from the project root folder. Verify CLAUDE.md exists with `ls` |
| Multi-file edit has inconsistencies | Be more explicit about file relationships: "In app.js, target the element with ID 'status-bar' that I defined in index.html" |
| CSS styles not applying | Check that the CSS file is linked in index.html. Ask Claude Code "Verify all CSS and JS files are properly linked in index.html" |
