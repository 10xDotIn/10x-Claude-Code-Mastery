# Day 18 Checklist: "The Comparison Engine" -- Building Smart Analysis
## Week 3: The Power Tools | 10x Claude Code Mastery by 10x.in

### Pre-Requisites
- [ ] Day 17 completed (data collection working from API and scraping)
- [ ] Anthropic API key available (from console.anthropic.com)

### Daily Tasks
- [ ] **Comparison engine accepts search queries** -- Running `comparison_engine.py` with a query like "iPhone 16 vs Galaxy S25" triggers automatic data collection and analysis without manual steps
- [ ] **Data collected and sent to Claude for analysis** -- The engine calls the Anthropic API with a structured system prompt and product data, and receives a scored analysis response
- [ ] **Ranked results with scores and recommendation returned** -- The output includes per-criterion scores (1-10), weighted totals, pros/cons for each item, a confidence percentage, and a final recommendation sentence
- [ ] **Image analysis verified** -- Gave Claude Code a product screenshot and it extracted structured data (product name, price, and at least 2 specifications) from the image

### Verification Steps
1. Check `.env` contains `ANTHROPIC_API_KEY=your_key_here` (real key)
2. Run `comparison_engine.py "iPhone 16 vs Galaxy S25"` -- confirm it completes without errors
3. Verify the output contains a comparison table with numerical scores for multiple criteria
4. Verify the output includes a weighted total for each product
5. Verify the output includes a recommendation with a specific confidence percentage (e.g., "72% confident")
6. Run the same comparison with different weight priorities -- confirm the recommendation can change based on weights
7. Run a comparison for obscure products -- confirm the confidence score drops when data is sparse
8. Save a screenshot of any product page as `product_screenshot.png`, then ask Claude Code to analyze it -- confirm it returns structured product data from the image

### Troubleshooting
- If API call fails with auth error: verify ANTHROPIC_API_KEY in `.env`
- If API returns generic/vague analysis: check that the system prompt is specific about scoring and criteria
- If data collection step is empty: verify SerpAPI key and Brave Search MCP are working (Days 16-17)

### Deliverable
Screenshot of a complete comparison result showing: per-criterion scores, weighted totals, pros/cons, confidence percentage, and final recommendation.
