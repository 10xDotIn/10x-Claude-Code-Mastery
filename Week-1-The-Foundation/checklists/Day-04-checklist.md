# Day 4 Checklist: "Data Has a Home"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Day 3 completed (frontend skeleton built)
- Python installed on your machine (verify with `python --version` or `python3 --version`)

---

### Daily Checklist

- [ ] **Database set up (Supabase or SQLite)**
  - SQLite: `data/dashboard.db` file exists in your project
  - OR Supabase: Account created and connected
  - Database helper functions created in `backend/database.py`
  - Functions include: create table, insert data, read data, get column names
  - Each function has clear comments explaining what it does

- [ ] **Table schema created matching CSV structure**
  - Created `data/sample_sales.csv` with 10 rows of realistic sales data
  - Ran a test script that creates a table from the CSV headers
  - Inserted all 10 rows into the database table
  - Read the data back and verified all rows are present
  - Column names match the CSV headers exactly

- [ ] **Backend connects to database successfully**
  - Flask server running on `http://localhost:5000`
  - `/health` endpoint returns `{"status": "ok"}`
  - `/api/data` or `/api/tables` endpoint returns data from the database
  - Frontend is served by Flask (visiting localhost:5000 shows your dashboard)
  - Server doesn't crash when queried

---

### Verification Steps

1. Check `data/dashboard.db` exists: `ls data/` should show the database file
2. Start Flask server and visit `http://localhost:5000/health` -- should show `{"status": "ok"}`
3. Visit `http://localhost:5000/api/tables` -- should list your test table
4. Visit `http://localhost:5000` -- should show your dashboard frontend

### Troubleshooting

| Issue | Solution |
|-------|----------|
| `python: command not found` | Install Python from python.org. On Mac, try `python3` instead. On Windows, check "Add Python to PATH" during install |
| Flask not installed | Activate virtual environment first: `source venv/bin/activate` (Mac/Linux) or `venv\Scripts\activate` (Windows), then `pip install flask` |
| Database file not created | Check that `backend/database.py` has the correct path. Ask Claude Code "Why isn't the database file being created?" |
| Server crashes on startup | Read the error message carefully. Usually a missing import or wrong file path. Ask Claude Code to debug it |
| `/api/data` returns empty | Make sure you ran the test script to insert sample data first |
