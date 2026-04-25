# Day 26 Checklist: "Building the Coach" -- Accountability Coach Core Features

## Week 4: The Mastery | 10x Claude Code Mastery by 10x.in

---

### Pre-Requisites
- [ ] Days 22-25 completed (Cowork, patterns, SDK, RAG all understood)
- [ ] Python with Flask available (pip install flask)
- [ ] Claude Code session ready

---

### Daily Checklist

- [ ] **Goal-setting form saves goals to database**
  - Created a goal through the web form at /goals/new
  - Goal appears in the dashboard at /dashboard with correct title and target date
  - Progress bar shows 0% for a new goal with no check-ins
  - SQLite database file (coach.db) exists with goals table populated

- [ ] **Input validation rejects bad data**
  - Empty goal title shows a validation error on the form
  - Past target date shows a validation error
  - Negative target value or progress value is rejected
  - HTML tags in text fields are sanitized (not executed)
  - Mood dropdown only accepts allowed values
  - All database queries use parameterized queries (no string concatenation)

- [ ] **AI coach returns structured outputs**
  - generate_response returns a dictionary with: message, tone, action_item, progress_assessment, follow_up_days
  - All 4 routing scenarios (empathy, motivational, celebration, reengagement) return valid structured output
  - test_coach_ai.py passes all assertions on structured output shape
  - Dashboard displays tone as a colored badge and action item in a highlighted box

- [ ] **Check-in system records progress and shows coaching response**
  - Submitted a check-in via /checkin/<goal_id>
  - Check-in appears in dashboard with: timestamp, progress value, mood, message, and structured coaching response
  - Different mood/progress combinations produce visibly different coaching tones

---

### Files Created Today
- [ ] `app.py` -- Flask backend with routes (/, /goals/new, /goals, /checkin, /dashboard) and input validation
- [ ] `database.py` -- SQLite setup with parameterized queries
- [ ] `coach_ai.py` -- Coaching AI returning structured dictionaries
- [ ] `validate.py` -- Input sanitization and validation functions
- [ ] `test_coach_ai.py` -- Test suite verifying structured outputs for all scenarios
- [ ] `templates/base.html` -- Base template with dark theme
- [ ] `templates/home.html` -- Landing page
- [ ] `templates/goal_form.html` -- Goal creation form with validation error display
- [ ] `templates/checkin_form.html` -- Check-in form with mood selector
- [ ] `templates/dashboard.html` -- Dashboard with progress bars, tone badges, and action items
- [ ] `requirements.txt` -- Flask and dependencies

---

### Concepts Verified
- [ ] Understands the 5-layer architecture (Frontend, Backend, Database, AI Layer, Automation)
- [ ] Can explain the database schema (users, goals, checkins tables and their relationships)
- [ ] Understands structured outputs (AI returns dict with guaranteed fields, not free-form text)
- [ ] Understands input validation and sanitization (prevent SQL injection, XSS, prompt injection)
- [ ] Understands system prompt engineering for coaching persona
- [ ] Knows why storing coaching history alongside check-ins matters (context over time)
