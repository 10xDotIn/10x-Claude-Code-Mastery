# Day 21 Checklist: "Tools of the Trade" -- Ship the Comparison Tool + Advanced Skills
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 20 completed (full UI working locally)
- [ ] Git installed on your machine
- [ ] Account on a deployment platform (Vercel, Railway, Render, or Fly.io)

### Daily Tasks
- [ ] **/deep-compare advanced skill created and working** -- File exists at `.claude/commands/deep-compare.md` with the 4-phase workflow (Discovery, Deep Research, Analysis, Output). Running `/deep-compare` triggers web search, page browsing, Claude analysis, and formatted results in one command.
- [ ] **Export and share features connected** -- The web UI has a "Download PDF" button that generates and downloads a professional comparison PDF, and a "Share" button that generates a unique URL and copies it to clipboard
- [ ] **Tests passing** -- `pytest test_app.py` runs successfully and all endpoint tests pass (homepage loads, compare returns data, export works, share returns URL)
- [ ] **Proper Git workflow completed** -- Repo initialized with `.gitignore` (excluding `.env`), all code committed, pushed to GitHub. Verify with `git log` and `git status`
- [ ] **Comparison tool deployed to live URL** -- The tool is accessible at a public URL (e.g., https://smart-compare-xxxx.vercel.app) and returns real comparison results when a search is performed

### Verification Steps
1. Check `.claude/commands/deep-compare.md` exists with all 4 phases documented
2. Run `/deep-compare MacBook Air vs Surface Laptop --priority value` -- confirm it searches the web, browses product pages, and returns a comprehensive analysis with sources listed
3. Run a comparison in the web UI, then click "Download PDF" -- confirm a PDF file downloads with the comparison results formatted professionally
4. Click "Share" after a comparison -- confirm a URL is generated and a "Link copied!" notification appears
5. Open the shared URL in an incognito/private browser window -- confirm the comparison results display correctly
6. Run `pytest test_app.py -v` -- confirm all tests pass (at least 4 test functions: homepage, compare, export, share)
7. Run `git status` -- confirm no untracked important files and `.env` is NOT being tracked
8. Run `git log --oneline` -- confirm at least one commit with a meaningful message
9. Check `.gitignore` includes `.env`, `__pycache__/`, `shared/`, and `node_modules/`
10. Verify no API keys are committed to the git repo (`git log -p | grep -i "api_key"` should return nothing or only references to environment variable names)
11. Open the deployed live URL in a browser -- confirm the search bar loads and a comparison query returns results

### Troubleshooting
- If deployment fails: check requirements.txt includes all dependencies, check environment variables are set on the platform
- If PDF export fails: ensure the PDF library (weasyprint/pdfkit/reportlab) is installed
- If share link 404s: check the `/shared/` folder has write permissions and the Flask route is configured
- If live URL times out: API calls to SerpAPI/Claude may be slow -- check platform timeout settings

### Deliverable
Screenshot of the deployed comparison tool at its live URL showing a real comparison result. Share the URL as portfolio project #3.

### Week 3 Summary
You have now built and deployed three portfolio projects:
1. **Week 1:** Data Dashboard App
2. **Week 2:** AI Chatbot
3. **Week 3:** Smart Comparison Tool

Skills learned this week: Custom skills, MCP servers, APIs, web scraping, Claude API analysis, hooks, frontend development, PDF export, deployment.
