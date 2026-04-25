# Day 6 Checklist: "Ask Your Data Anything"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Day 5 completed (CSV upload and data display working)
- An Anthropic API key (get one from console.anthropic.com)

---

### Daily Checklist

- [ ] **Claude API key configured securely**
  - Created an account at console.anthropic.com (or already had one)
  - Generated an API key in the API Keys section
  - API key stored in a `.env` file in the project root (NOT in the code itself)
  - `.env` file is listed in `.gitignore` (will not be committed to GitHub)
  - Verified: no API key appears anywhere in your Python or JavaScript code (search for "sk-ant" -- should find nothing)
  - The `anthropic` and `python-dotenv` packages are installed in your virtual environment
  - Understand the 4 security rules: no hardcoded keys, use .env, .gitignore .env, validate user input

- [ ] **Query interface connected to Claude API**
  - The AI Query section on the dashboard is functional
  - Typing a question and pressing Enter (or clicking Send) triggers an API call
  - A loading indicator appears while waiting for the response
  - Claude's response appears in the response area below the input
  - Suggested questions appear after data is loaded (clickable)
  - Error messages display properly if the API call fails

- [ ] **Successfully asked 3 questions and got AI-powered answers**
  - Question 1: A numerical/aggregate question (e.g., "What is the total revenue?")
    - Got an accurate answer with specific numbers
  - Question 2: A comparative question (e.g., "Which customer spent the most?")
    - Got a ranked/compared answer
  - Question 3: An analytical question (e.g., "What trends do you see in the data?")
    - Got a thoughtful analysis, not just raw numbers
  - All 3 answers were accurate based on the actual data in the table

---

### Verification Steps

1. Check `.env` file exists: `ls -la` in project root should show `.env` (it might be hidden)
2. Check `.gitignore` includes `.env`: open `.gitignore` and verify the entry
3. Search your code for hardcoded keys: ask Claude Code "Search all files for any hardcoded API keys or the string sk-ant"
4. Open dashboard, upload data, type "What is the total of all values?" in the query box -- should get an accurate number
5. Try typing a very long query (500+ characters) or special characters -- app should handle it gracefully
6. Check the browser console (F12) -- no red error messages during the query

### Troubleshooting

| Issue | Solution |
|-------|----------|
| "API key not found" error | Check that `.env` has `ANTHROPIC_API_KEY=sk-ant-api-...` (no quotes around the value). Restart Flask after adding the key |
| "Authentication error" from API | Your API key may be invalid or expired. Generate a new one at console.anthropic.com |
| Response is very slow (>30 seconds) | This is normal for the first call. Subsequent calls should be faster. Check your internet connection |
| "Insufficient credits" error | Add billing/credits at console.anthropic.com. Even $5 is enough for the entire course |
| AI gives wrong answers | Check the system prompt -- make sure it includes the actual data. Ask Claude Code "Show me the system prompt being sent to the API" |
| Query works in curl but not in browser | Check browser console for CORS errors. Ask Claude Code to add CORS headers |
| API key visible in code | Move it to `.env` immediately. Search all files for "sk-ant" and remove any hardcoded keys |
| No input validation on queries | Ask Claude Code "Add input validation to the query endpoint -- limit length to 500 chars, strip HTML tags, reject empty queries" |
