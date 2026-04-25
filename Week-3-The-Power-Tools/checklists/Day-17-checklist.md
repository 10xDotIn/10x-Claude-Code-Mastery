# Day 17 Checklist: "Data From Everywhere" -- Web Scraping & APIs
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 16 completed (MCP servers installed and working)
- [ ] Python available in the project (virtual environment recommended)

### Daily Tasks
- [ ] **API key configured and API call returning data** -- SerpAPI (or similar service) is set up with a valid API key in `.env`, and calling the `data_collector.py` script returns structured product data (name, price, rating, source)
- [ ] **Web scraping extracting structured data** -- Playwright MCP successfully navigates to a product page and extracts specific fields: price, product name, rating, and at least one other detail (features, availability, etc.)
- [ ] **Data from 2+ sources collected with quality** -- A `comparison_data.json` file exists containing combined data from both the API and web scraping for at least 2 products, each with at least 5 data fields populated (price, rating, and at least 3 feature/spec fields)
- [ ] **API quota awareness** -- You know how to check your remaining SerpAPI and Brave Search quota, and understand what happens when you hit the limit (429 errors)

### Verification Steps
1. Check `.env` file contains `SERPAPI_KEY=your_key_here` (with a real key, not placeholder)
2. Run `data_collector.py` for a specific product -- confirm it returns structured JSON with price, rating, and source fields
3. Ask Claude Code to browse a product page and extract data -- confirm it returns specific, current information
4. Open `comparison_data.json` -- confirm it contains data for at least 2 products with fields from both API and scraped sources, with at least 5 data fields per product
5. Ask Claude Code to check `robots.txt` for a website -- confirm it returns the scraping rules
6. Check your SerpAPI dashboard to verify you can see your remaining quota
7. Intentionally test error handling -- try an API call with a bad key or empty query and confirm it handles gracefully (no crash)

### Troubleshooting
- If SerpAPI returns errors: check API key, check free tier quota (100/month), try a different search term
- If scraping returns empty data: the page may use heavy JavaScript -- try a different retailer
- If `.env` isn't being read: ensure `python-dotenv` is installed and the script loads it

### Deliverable
Screenshot of `comparison_data.json` showing real product data collected from multiple sources (API results and scraped data combined).
