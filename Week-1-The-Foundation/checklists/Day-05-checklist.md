# Day 5 Checklist: "Upload & Transform"
## Week 1: The Foundation | 10x Claude Code Mastery by 10x.in

### Prerequisites
- Day 4 completed (database and Flask backend working)
- Flask server running on localhost:5000

---

### Daily Checklist

- [ ] **CSV upload endpoint working**
  - Drag-and-drop zone on the frontend is functional
  - Dropping a CSV file triggers an upload to the backend
  - The "Browse files" button also works (opens file picker)
  - Upload zone shows visual feedback: highlight on drag-over, progress during upload
  - Success toast/notification appears after upload completes
  - Tested with `sample_sales.csv` -- received "Successfully imported X rows" message

- [ ] **Data parsed and stored in database**
  - CSV is parsed correctly (column headers detected, rows extracted)
  - A new table is created in the database named after the file
  - All rows are stored in the database
  - Data persists: refreshing the page still shows the data (loaded from database)
  - Tested with a second CSV file (`sample_students.csv`) to verify flexibility

- [ ] **Uploaded data displays in browser table**
  - Data appears in the Data Table section as a formatted HTML table
  - Column headers are displayed in the table header
  - All rows are displayed in the table body
  - Table is readable with clear row separation
  - Tested with a second CSV file (different columns) -- table updates correctly

---

### Verification Steps

1. Open dashboard in browser, drag `sample_sales.csv` onto upload zone -- data should appear in table
2. Refresh the page -- data should still be there (loaded from database)
3. Upload `sample_students.csv` -- table should update with new columns and data
4. Try uploading a non-CSV file -- should show an error message, not crash
5. Try the "Browse files" button -- should work the same as drag-and-drop

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Drag and drop doesn't work | Check browser console (F12 > Console) for JavaScript errors. Ask Claude Code "Debug the drag-and-drop upload -- nothing happens when I drop a file" |
| Upload succeeds but table is empty | Check `/api/data` endpoint directly in browser. The issue might be in the frontend rendering, not the backend |
| "CORS error" in browser console | Ask Claude Code "Add CORS support to the Flask app" -- this is a common issue with API calls |
| Table shows wrong data format | Ask Claude Code "The data table isn't formatting numbers correctly -- fix the rendering" |
| Second CSV doesn't work | Ask Claude Code "Uploading a different CSV with different columns breaks the table -- fix it to handle any CSV" |
| File encoding errors (garbled text) | Ask Claude Code "Handle CSV files with different encodings (utf-8, latin-1, cp1252)" |
| Upload times out for large files | Start with small CSVs (<1MB). For larger files, ask Claude Code to add a file size check and limit |
