# Day 20 Checklist: "The Full Experience" -- Building the Comparison Tool UI
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 19 completed (hooks working)
- [ ] Flask installed (`pip install flask`)

### Daily Tasks
- [ ] **Search bar with category tabs working** -- The web UI has a prominent search bar where you can type a comparison query, and clicking a category tab (Products, Services, Flights, Software) changes the selected category
- [ ] **Side-by-side comparison table displaying results** -- After searching, a table appears showing items in columns with criteria in rows, and each score cell has color coding (green for 8-10, yellow for 5-7, red for 1-4)
- [ ] **AI recommendation card showing with confidence score** -- Above the comparison table, a prominent card displays the recommended item, a confidence percentage badge, explanation text, and a "consider the other if..." caveat
- [ ] **Flask `/api/compare` endpoint connected** -- The search triggers a real API call to the Flask backend, not just mock data
- [ ] **Logging is working** -- Terminal shows `[REQUEST]`, `[DATA]`, `[ANALYSIS]`, `[RESPONSE]` log messages when a comparison runs

### Verification Steps
1. Open `http://localhost:5000` in browser -- confirm the search bar, title "Smart Compare", and category tabs are visible
2. Type a comparison query and press Enter -- confirm a loading animation appears
3. After loading completes, confirm the AI recommendation card appears at the top with a confidence percentage
4. Confirm the comparison table shows side-by-side with color-coded score badges
5. Click on a pros/cons section -- confirm it expands to show detailed pros and cons
6. Click a different category tab -- confirm it visually changes the selected tab
7. Run a real comparison (not mock data) -- confirm the Flask API endpoint connects to the comparison engine and returns real data
8. Check the terminal where Flask is running -- confirm you see log messages for each step of the comparison flow

### Troubleshooting
- If page is blank: check Flask server is running (`python server.py`)
- If search returns nothing: check browser console for JavaScript errors (F12 > Console)
- If API returns errors: check the `/api/compare` endpoint in server.py is correctly calling comparison_engine
- If styling is broken: verify styles.css is being served by Flask (check Network tab in dev tools)
- If "404 Not Found" on `/api/compare`: check the route decorator matches exactly (`@app.route('/api/compare', methods=['POST'])`)
- If "405 Method Not Allowed": your frontend is using GET but endpoint expects POST (or vice versa)
- If Flask crashes on search: check the terminal for the Python traceback -- the error message tells you which line failed

### Deliverable
Screenshot of the full comparison result in the browser showing: the recommendation card with confidence score, the color-coded comparison table with progress bars, and at least one expanded pros/cons section.
