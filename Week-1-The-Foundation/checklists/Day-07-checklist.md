# Day 7 Checklist: "Ship It!"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Days 1-6 completed (full Data Dashboard working locally)
- A GitHub account (free at github.com)
- A Render account (free at render.com) or alternative deployment platform

---

### Daily Checklist

- [ ] **Dashboard polished with professional UI**
  - Navigation bar has gradient, app name, and dataset indicator
  - Upload zone collapses after file upload (shows filename and row count)
  - Data table has sticky headers, hover highlighting, alternating row colors, and pagination
  - AI query section looks like a chat interface (question on right, answer on left)
  - Loading states present everywhere (upload spinner, AI typing indicator)
  - Error messages are user-friendly (not raw error codes)
  - Responsive: looks good on both desktop and mobile widths
  - Smooth transitions on all interactive elements

- [ ] **Git version control set up and code pushed**
  - Ran `git init` to initialize the repository
  - Created `.gitignore` that excludes `.env`, `__pycache__/`, `venv/`, `*.db`
  - Made at least one commit with a clear message (e.g., "Initial commit: Data Dashboard")
  - Can run `git log` and see your commit history
  - Understand the workflow: `git add` (stage) -> `git commit` (save) -> `git push` (share)
  - Code pushed to a GitHub repository
  - `.env` file is NOT in the repository (verified with `git status`)

- [ ] **App deployed to live URL**
  - App deployed to Render (or Vercel/Railway/alternative)
  - Environment variable `ANTHROPIC_API_KEY` set on the hosting platform
  - Live URL is accessible from any browser (test on your phone)
  - App loads without errors at the live URL

- [ ] **Edge cases tested**
  - Tested with an empty CSV file (headers only)
  - Tested with special characters in the AI query box
  - Tested asking a question when no data is uploaded
  - All edge cases handled gracefully (no crashes, helpful error messages)

- [ ] **Tested with real CSV data and working end-to-end**
  - Uploaded your own real CSV data (not just the sample files)
  - Data displays correctly in the table
  - Asked at least 2 AI-powered questions about the real data
  - Got accurate, useful answers
  - Took a screenshot of the working dashboard for your portfolio
  - Shared the live URL with at least one person (optional but encouraged)

---

### Verification Steps

1. Run `git log` -- you should see at least one commit with a clear message
2. Run `git status` -- `.env` should NOT appear (it's in `.gitignore`)
3. Visit your live URL (e.g., `your-app.onrender.com`) from a different device or phone
4. Upload a CSV file on the live version -- it should work the same as locally
5. Ask the AI a question about the uploaded data -- should get an intelligent response
6. Check GitHub repo -- should have all code but NO `.env` file visible
7. Test an edge case on the live version (e.g., upload a non-CSV file) -- should show a helpful error

### Week 1 Completion Summary

| Day | What You Built | Status |
|-----|---------------|--------|
| Day 1 | Hello World webpage with Claude Code | [ ] Done |
| Day 2 | Project structure + CLAUDE.md | [ ] Done |
| Day 3 | Dashboard frontend skeleton | [ ] Done |
| Day 4 | Database + Flask backend | [ ] Done |
| Day 5 | CSV upload + data display | [ ] Done |
| Day 6 | AI-powered data queries | [ ] Done |
| Day 7 | Polish + deploy to live URL | [ ] Done |

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Render build fails | Check the build logs on Render dashboard. Common issue: missing dependency in requirements.txt. Ask Claude Code "Check my requirements.txt has all dependencies" |
| App works locally but not on Render | Check that PORT environment variable is used: `port = int(os.environ.get("PORT", 5000))`. Check that gunicorn is in requirements.txt |
| API key not working on Render | Verify the ANTHROPIC_API_KEY environment variable is set in Render's dashboard (Settings > Environment) |
| Static files not loading on Render | Ask Claude Code "My static files (CSS, JS) don't load on Render but work locally -- fix the Flask static file serving for production" |
| Database resets on Render | Free tier Render has ephemeral storage. For persistent data, switch to a cloud database (Supabase) or accept that data resets on redeploy |
| Live URL shows error page | Check Render logs for the specific error. Most common: missing import, wrong start command, or missing environment variable |
| `git init` not recognized | Install Git: on Mac use `brew install git`, on Windows download from git-scm.com, on Linux use `sudo apt install git` |
| `git push` rejected | Make sure you've set the remote with `git remote add origin <your-repo-url>` and try `git push -u origin main` |
| Edge case crashes the app | Ask Claude Code "The app crashes when I [describe edge case]. Add error handling so it shows a user-friendly message instead" |
