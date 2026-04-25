# Day 27 Checklist: "The Full Stack" -- Extended Thinking, Prompt Caching & Production Polish

## Week 4: The Mastery | 10x Claude Code Mastery by 10x.in

---

### Pre-Requisites
- [ ] Day 26 completed (core Accountability Coach running)
- [ ] Flask app working at localhost:5000
- [ ] Claude Code session ready

---

### Daily Checklist

- [ ] **Extended Thinking produces deeper coaching analysis**
  - deep_analysis.py generates a weekly review using budget_tokens parameter (real API) or multi-step local fallback
  - Weekly review is noticeably more insightful than regular 3-5 sentence check-in responses
  - Analysis includes: progress trend direction, mood pattern identification, risk assessment, and specific next-week strategy
  - Test data (user with fading Monday enthusiasm) produces pattern-aware recommendations
  - Can explain budget_tokens trade-offs: 5000 for medium analysis, 10000 for deep, and the cost multiplier (3-4x)

- [ ] **Prompt Caching implemented with real API pattern**
  - cached_coach.py uses cache_control: {"type": "ephemeral"} on system prompt blocks
  - First call logs "Cache WRITE" (populating cache), calls 2-5 log "Cache READ" (reusing cache)
  - Token usage tracked: cache_creation_input_tokens vs cache_read_input_tokens
  - Cost report shows total tokens saved and savings percentage
  - Understands cache invalidation: any text change invalidates the cache

- [ ] **Coaching routing and intelligence added**
  - coach_ai.py routes to different tones based on mood + progress combinations
  - Trend detection compares current check-in to previous one (improving, stagnant, declining)
  - Milestone celebrations triggered at 25%, 50%, 75%, 100%
  - Streak tracking included in structured responses
  - test_coach_ai.py still passes with all new routing scenarios

- [ ] **Progress visualizations rendering correctly**
  - Dashboard shows colored progress bars (red/orange/yellow/green based on %)
  - Check-in streak calendar displays with green (check-in) and gray (missed) squares
  - At least one milestone marker visible (25%, 50%, 75%, or 100%)
  - Mood timeline shows mood changes over time with visual indicators
  - All visualizations use pure CSS/HTML (no external charting libraries required)

- [ ] **Cost optimization understood**
  - Can calculate Extended Thinking cost: budget_tokens x price vs regular call
  - Can calculate Prompt Caching savings: cache write = 1.25x, cache read = 0.1x
  - Knows when Extended Thinking is worth the cost (weekly reviews: yes, daily check-ins: no)
  - Knows caching pays for itself after just 2 requests

---

### Files Created Today
- [ ] `deep_analysis.py` -- Extended Thinking weekly review with real API call pattern (budget_tokens) and local fallback
- [ ] `cached_coach.py` -- Prompt Caching with cache_control API pattern and cost reporting
- [ ] Updated `coach_ai.py` -- Intelligent routing with trend detection, streak awareness, milestone celebrations
- [ ] Updated `templates/dashboard.html` -- Full visualizations (progress bars, streak calendar, mood timeline, milestones)
- [ ] `seed_test_data.py` -- Test data population script

---

### Concepts Verified
- [ ] Can explain Extended Thinking: budget_tokens parameter, when to use, cost multiplier, thinking block vs text block in response
- [ ] Can explain Prompt Caching: cache_control on system blocks, cache write cost (1.25x), cache read cost (0.1x), ~5 min expiry
- [ ] Understands what gets cached (system prompts, RAG context) vs what does not (user data, conversation history)
- [ ] Can explain cache invalidation (any text change in cached block = new cache)
- [ ] Knows the cost optimization decision tree for production AI apps
- [ ] Understands why progress visualization matters for user motivation and retention
