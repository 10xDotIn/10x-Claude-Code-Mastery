# 10x Claude Code Mastery — 28-Day Master Checklist

## How to Use

Check off each item as you complete it. Each day has exactly 3 items.
All 84 items checked = Claude Code Mastery achieved!

**Format:** Every day follows Watch / Code / Build.
- **Watch** = absorb the concept
- **Code** = follow along and write it yourself
- **Build** = apply it to the weekly project

---

## Week 1: The Foundation — Data Dashboard App

### Day 1: "The New Way to Code"
- [ ] Watch: Understand what Claude Code is and how it differs from traditional coding
- [ ] Code: Install Claude Code CLI and run your first command in the terminal
- [ ] Build: Initialize the Data Dashboard project and generate the starter scaffold

### Day 2: "Your Command Center"
- [ ] Watch: Learn how CLAUDE.md and settings.json work and why project context matters
- [ ] Code: Create a CLAUDE.md file with project rules, stack, and conventions
- [ ] Build: Set up the Data Dashboard folder structure, configure settings.json, and set up the project

### Day 3: "Context is King"
- [ ] Watch: Understand how Claude Code reads context, handles multi-file editing, and how to guide its thinking
- [ ] Code: Practice writing effective prompts with context — specific, scoped, and clear
- [ ] Build: Use context-aware prompting and multi-file editing to generate the dashboard's core layout and routing

### Day 4: "Data Has a Home"
- [ ] Watch: Learn the basics of databases — when to use Supabase vs SQLite
- [ ] Code: Set up a Supabase project and create your first database table
- [ ] Build: Connect the Data Dashboard to the database and define the data schema

### Day 5: "Upload & Transform"
- [ ] Watch: Understand file uploads, parsing, and data transformation pipelines
- [ ] Code: Build a CSV file uploader that parses and validates incoming data
- [ ] Build: Integrate the uploader into the dashboard — upload, parse, store in database

### Day 6: "Ask Your Data Anything"
- [ ] Watch: Learn how natural language queries translate to database operations and why input security matters
- [ ] Code: Implement an AI query interface that converts plain English to SQL with input sanitization
- [ ] Build: Add the query feature to the dashboard with results display, error handling, and API key security

### Day 7: "Ship It!"
- [ ] Watch: Learn deployment basics, git workflow, and what it means to go live
- [ ] Code: Initialize a git repo, commit your code, and configure environment variables for deployment
- [ ] Build: Deploy the Data Dashboard to a live URL, run basic tests, and verify everything works

---

## Week 2: The Intelligence Layer — AI Chatbot

### Day 8: "Beyond Chat"
- [ ] Watch: Understand what AI agents are, how they differ from chatbots, and how code review works
- [ ] Code: Set up the Claude API, make your first programmatic API call, and create a feature branch
- [ ] Build: Initialize the AI Chatbot project with the core agent architecture using git branching

### Day 9: "The Visual Brain"
- [ ] Watch: Learn what n8n is and how visual workflow automation works
- [ ] Code: Install n8n and build your first workflow — trigger, process, respond
- [ ] Build: Create the chatbot's backend workflow in n8n with Claude API integration

### Day 10: "Memory & Personality"
- [ ] Watch: Understand agent memory (short-term and long-term), personality design, and input validation
- [ ] Code: Add conversation memory, a system prompt personality, and input sanitization to the n8n workflow
- [ ] Build: Test the chatbot's memory and validate that malicious inputs are handled safely

### Day 11: "The Face of AI"
- [ ] Watch: Learn chat UI principles — message bubbles, typing indicators, input handling
- [ ] Code: Build a professional chat interface with message history and real-time updates
- [ ] Build: Connect the chat UI to the n8n backend and test the full conversation flow

### Day 12: "Keybindings & Sessions"
- [ ] Watch: Learn keybindings, session management, and deep-dive into settings.json configuration
- [ ] Code: Customize keybindings, configure 3 specific settings.json options, and practice session save/resume/branch
- [ ] Build: Use efficient session workflows to iterate on the chatbot -- demonstrate resuming a saved session

### Day 13: "Connect Everything"
- [ ] Watch: Understand integration patterns, general error handling patterns, and rate limiting
- [ ] Code: Implement error handling with retry logic, loading states, and API rate limit guards
- [ ] Build: Stress-test the chatbot -- handle edge cases, long messages, and connection drops

### Day 14: "Your Chatbot, Live"
- [ ] Watch: Learn deployment strategies for full-stack apps with external service dependencies
- [ ] Code: Configure production environment variables, test edge cases, and verify deployment settings
- [ ] Build: Deploy the AI Chatbot to a live URL, test the production loop, and share it for feedback

---

## Week 3: The Power Tools — Smart Comparison Tool

### Day 15: "Teach Claude New Tricks"
- [ ] Watch: Understand skills, custom commands, skill sharing/versioning, and skill composition
- [ ] Code: Create your first custom skill, register a slash command, and export it as a shareable package
- [ ] Build: Initialize the Comparison Tool project using a custom skill for scaffolding

### Day 16: "USB for AI"
- [ ] Watch: Learn what MCP servers are and how they connect Claude to external tools
- [ ] Code: Set up an MCP server and connect Claude Code to an external data source
- [ ] Build: Add MCP-powered data retrieval to the Comparison Tool's backend

### Day 17: "Data From Everywhere"
- [ ] Watch: Understand web scraping ethics, API integration patterns, and quota/rate limit management
- [ ] Code: Build a web scraper with rate limiting that extracts structured data from target websites
- [ ] Build: Integrate web scraping and API data sources into the Comparison Tool with quota guards

### Day 18: "The Comparison Engine"
- [ ] Watch: Learn how to design AI-powered analysis -- scoring, weighting, ranking, and image/PDF analysis
- [ ] Code: Build the comparison engine that analyzes items across criteria, including image/PDF inputs
- [ ] Build: Connect the engine to real data sources and verify the analysis output

### Day 19: "Hooks: The Secret Weapon"
- [ ] Watch: Understand Claude Code hooks -- automatic behaviors triggered by events
- [ ] Code: Create hooks for pre-commit checks, auto-formatting, and a testing hook that runs on save
- [ ] Build: Add hooks to the Comparison Tool for automated testing, code quality, and validation

### Day 20: "The Full Experience"
- [ ] Watch: Learn UI/UX principles for data-rich applications and the value of frontend logging
- [ ] Code: Build the Comparison Tool frontend with interactive tables, filters, and client-side logging
- [ ] Build: Connect the UI to the comparison engine and display results with logging for debugging

### Day 21: "Tools of the Trade"
- [ ] Watch: Review advanced skills -- combining skills, MCP, hooks, git workflow, and testing strategy
- [ ] Code: Polish the Comparison Tool -- run tests, commit with clean git history, fix remaining bugs
- [ ] Build: Deploy the Smart Comparison Tool to a live URL and add it to your portfolio

---

## Week 4: The Mastery — Accountability Coach (Capstone)

### Day 22: "Autonomous AI"
- [ ] Watch: Understand Claude Cowork -- autonomous tasks, delegation, and observability/logging
- [ ] Code: Set up Claude Cowork, run your first autonomous task, and add structured logging
- [ ] Build: Initialize the Accountability Coach capstone project with Cowork-assisted scaffolding

### Day 23: "The Agent Architect"
- [ ] Watch: Learn advanced agent patterns -- chaining, routing, orchestration, and parallelization
- [ ] Code: Implement a parallelized agent chain with error handling that routes between sub-tasks
- [ ] Build: Design the Accountability Coach's agent architecture with routing, orchestration, and fallbacks

### Day 24: "The SDK Unlocked"
- [ ] Watch: Understand the Claude Code SDK -- programmatic access, subagent lifecycle, and cost awareness
- [ ] Code: Build a subagent using the SDK with proper lifecycle management (spawn, monitor, terminate)
- [ ] Build: Integrate multiple subagents into the Accountability Coach with token usage tracking

### Day 25: "Infinite Memory"
- [ ] Watch: Learn RAG -- vector stores, hybrid search (BM25 + semantic), reranking, and metadata filtering
- [ ] Code: Set up a vector store with hybrid search, implement document embedding and retrieval
- [ ] Build: Add RAG-powered memory to the Accountability Coach with metadata filtering and reranking

### Day 26: "Building the Coach"
- [ ] Watch: Understand coaching logic -- goals, tracking, structured outputs (JSON mode), and input sanitization
- [ ] Code: Build the Coach's core features with structured JSON outputs and input validation
- [ ] Build: Wire up all features and test the full coaching flow end to end

### Day 27: "The Full Stack"
- [ ] Watch: Learn extended thinking, prompt caching, cost optimization, and token management strategies
- [ ] Code: Implement extended thinking, prompt caching, and add token/cost tracking dashboards
- [ ] Build: Optimize the Accountability Coach for production -- measure and reduce cost per interaction

### Day 28: "The 10x Developer"
- [ ] Watch: Review your journey, understand the 10x mindset, and preview Computer Use capabilities
- [ ] Code: Run comprehensive tests across all features, fix remaining issues, and finalize documentation
- [ ] Build: Deploy the Accountability Coach, complete your portfolio, and plan your next project

---

## Progress Tracker

| Week | Theme | Project | Progress |
|------|-------|---------|----------|
| Week 1 | The Foundation | Data Dashboard App | ___/21 items |
| Week 2 | The Intelligence Layer | AI Chatbot | ___/21 items |
| Week 3 | The Power Tools | Smart Comparison Tool | ___/21 items |
| Week 4 | The Mastery | Accountability Coach | ___/21 items |

**TOTAL: ___/84 items**

---

## Milestones

- [ ] **Day 7:** First project deployed (Data Dashboard)
- [ ] **Day 14:** Second project deployed (AI Chatbot)
- [ ] **Day 21:** Third project deployed (Smart Comparison Tool)
- [ ] **Day 28:** Capstone deployed (Accountability Coach) — COURSE COMPLETE

---

*10x Claude Code Mastery by 10x.in — 84 items. 28 days. 4 shipped projects. You've got this.*
