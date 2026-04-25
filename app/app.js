// ===== 10x Claude Code Mastery — Command Center =====
// All course data, progress tracking, and sharing logic

// ===== VIDEO URLS CONFIG =====
// Replace "#" with actual video URLs when ready.
// When a URL is set, the "Watch Video" button will open an embed modal.
const VIDEO_URLS = {
    1: "#", 2: "#", 3: "#", 4: "#", 5: "#", 6: "#", 7: "#",
    8: "#", 9: "#", 10: "#", 11: "#", 12: "#", 13: "#", 14: "#",
    15: "#", 16: "#", 17: "#", 18: "#", 19: "#", 20: "#", 21: "#",
    22: "#", 23: "#", 24: "#", 25: "#", 26: "#", 27: "#", 28: "#"
};

// ===== COURSE DATA =====
const COURSE = {
    weeks: [
        {
            num: 1, theme: "The Foundation", project: "Data Dashboard App",
            days: [
                { day: 1, title: "The New Way to Code", subtitle: "What is Claude Code & Why It Changes Everything", items: [
                    { type: "watch", text: "Understand what Claude Code is and how it differs from traditional coding" },
                    { type: "code", text: "Install Claude Code CLI and run your first command in the terminal" },
                    { type: "build", text: "Initialize the Data Dashboard project and generate the starter scaffold" }
                ]},
                { day: 2, title: "Your Command Center", subtitle: "Terminal, Projects & CLAUDE.md", items: [
                    { type: "watch", text: "Learn how CLAUDE.md and settings.json work and why project context matters" },
                    { type: "code", text: "Create a CLAUDE.md file with project rules, stack, and conventions" },
                    { type: "build", text: "Set up the Data Dashboard folder structure, configure settings.json, and set up the project" }
                ]},
                { day: 3, title: "Context is King", subtitle: "How Claude Code Thinks & How to Guide It", items: [
                    { type: "watch", text: "Understand how Claude Code reads context, handles multi-file editing, and how to guide its thinking" },
                    { type: "code", text: "Practice writing effective prompts with context — specific, scoped, and clear" },
                    { type: "build", text: "Use context-aware prompting and multi-file editing to generate the dashboard's core layout and routing" }
                ]},
                { day: 4, title: "Data Has a Home", subtitle: "Databases Made Simple with Supabase & SQLite", items: [
                    { type: "watch", text: "Learn the basics of databases — when to use Supabase vs SQLite" },
                    { type: "code", text: "Set up a Supabase project and create your first database table" },
                    { type: "build", text: "Connect the Data Dashboard to the database and define the data schema" }
                ]},
                { day: 5, title: "Upload & Transform", subtitle: "Building the CSV Uploader", items: [
                    { type: "watch", text: "Understand file uploads, parsing, and data transformation pipelines" },
                    { type: "code", text: "Build a CSV file uploader that parses and validates incoming data" },
                    { type: "build", text: "Integrate the uploader into the dashboard — upload, parse, store in database" }
                ]},
                { day: 6, title: "Ask Your Data Anything", subtitle: "Adding AI-Powered Queries", items: [
                    { type: "watch", text: "Learn how natural language queries translate to database operations and why input security matters" },
                    { type: "code", text: "Implement an AI query interface that converts plain English to SQL with input sanitization" },
                    { type: "build", text: "Add the query feature to the dashboard with results display, error handling, and API key security" }
                ]},
                { day: 7, title: "Ship It!", subtitle: "Polish, Deploy & Your First Portfolio Piece", items: [
                    { type: "watch", text: "Learn deployment basics, git workflow, and what it means to go live" },
                    { type: "code", text: "Initialize a git repo, commit your code, and configure environment variables for deployment" },
                    { type: "build", text: "Deploy the Data Dashboard to a live URL, run basic tests, and verify everything works" }
                ]}
            ]
        },
        {
            num: 2, theme: "The Intelligence Layer", project: "AI Chatbot",
            days: [
                { day: 8, title: "Beyond Chat", subtitle: "What Are AI Agents & Why They Matter", items: [
                    { type: "watch", text: "Understand what AI agents are, how they differ from chatbots, and how code review works" },
                    { type: "code", text: "Set up the Claude API, make your first programmatic API call, and create a feature branch" },
                    { type: "build", text: "Initialize the AI Chatbot project with the core agent architecture using git branching" }
                ]},
                { day: 9, title: "The Visual Brain", subtitle: "Meet n8n: Visual Workflow Automation", items: [
                    { type: "watch", text: "Learn what n8n is and how visual workflow automation works" },
                    { type: "code", text: "Install n8n and build your first workflow — trigger, process, respond" },
                    { type: "build", text: "Create the chatbot's backend workflow in n8n with Claude API integration" }
                ]},
                { day: 10, title: "Memory & Personality", subtitle: "Building Your Chatbot Agent in n8n", items: [
                    { type: "watch", text: "Understand agent memory (short-term and long-term), personality design, and input validation" },
                    { type: "code", text: "Add conversation memory, a system prompt personality, and input sanitization to the n8n workflow" },
                    { type: "build", text: "Test the chatbot's memory and validate that malicious inputs are handled safely" }
                ]},
                { day: 11, title: "The Face of AI", subtitle: "Creating a Professional Chat UI", items: [
                    { type: "watch", text: "Learn chat UI principles — message bubbles, typing indicators, input handling" },
                    { type: "code", text: "Build a professional chat interface with message history and real-time updates" },
                    { type: "build", text: "Connect the chat UI to the n8n backend and test the full conversation flow" }
                ]},
                { day: 12, title: "Keybindings & Sessions", subtitle: "Mastering Claude Code Efficiency", items: [
                    { type: "watch", text: "Learn keybindings, session management, and deep-dive into settings.json configuration" },
                    { type: "code", text: "Customize keybindings, configure 3 specific settings.json options, and practice session save/resume/branch" },
                    { type: "build", text: "Use efficient session workflows to iterate on the chatbot — demonstrate resuming a saved session" }
                ]},
                { day: 13, title: "Connect Everything", subtitle: "Full Integration & Error Handling", items: [
                    { type: "watch", text: "Understand integration patterns, general error handling patterns, and rate limiting" },
                    { type: "code", text: "Implement error handling with retry logic, loading states, and API rate limit guards" },
                    { type: "build", text: "Stress-test the chatbot — handle edge cases, long messages, and connection drops" }
                ]},
                { day: 14, title: "Your Chatbot, Live", subtitle: "Deploy & Share Your AI Chatbot", items: [
                    { type: "watch", text: "Learn deployment strategies for full-stack apps with external service dependencies" },
                    { type: "code", text: "Configure production environment variables, test edge cases, and verify deployment settings" },
                    { type: "build", text: "Deploy the AI Chatbot to a live URL, test the production loop, and share it for feedback" }
                ]}
            ]
        },
        {
            num: 3, theme: "The Power Tools", project: "Smart Comparison Tool",
            days: [
                { day: 15, title: "Teach Claude New Tricks", subtitle: "Skills & Custom Commands", items: [
                    { type: "watch", text: "Understand skills, custom commands, skill sharing/versioning, and skill composition" },
                    { type: "code", text: "Create your first custom skill, register a slash command, and export it as a shareable package" },
                    { type: "build", text: "Initialize the Comparison Tool project using a custom skill for scaffolding" }
                ]},
                { day: 16, title: "USB for AI", subtitle: "MCP Servers: Connecting Claude to the World", items: [
                    { type: "watch", text: "Learn what MCP servers are and how they connect Claude to external tools" },
                    { type: "code", text: "Set up an MCP server and connect Claude Code to an external data source" },
                    { type: "build", text: "Add MCP-powered data retrieval to the Comparison Tool's backend" }
                ]},
                { day: 17, title: "Data From Everywhere", subtitle: "Web Scraping & APIs", items: [
                    { type: "watch", text: "Understand web scraping ethics, API integration patterns, and quota/rate limit management" },
                    { type: "code", text: "Build a web scraper with rate limiting that extracts structured data from target websites" },
                    { type: "build", text: "Integrate web scraping and API data sources into the Comparison Tool with quota guards" }
                ]},
                { day: 18, title: "The Comparison Engine", subtitle: "Building Smart Analysis", items: [
                    { type: "watch", text: "Learn how to design AI-powered analysis — scoring, weighting, ranking, and image/PDF analysis" },
                    { type: "code", text: "Build the comparison engine that analyzes items across criteria, including image/PDF inputs" },
                    { type: "build", text: "Connect the engine to real data sources and verify the analysis output" }
                ]},
                { day: 19, title: "Hooks: The Secret Weapon", subtitle: "Claude Code Hooks Deep Dive", items: [
                    { type: "watch", text: "Understand Claude Code hooks — automatic behaviors triggered by events" },
                    { type: "code", text: "Create hooks for pre-commit checks, auto-formatting, and a testing hook that runs on save" },
                    { type: "build", text: "Add hooks to the Comparison Tool for automated testing, code quality, and validation" }
                ]},
                { day: 20, title: "The Full Experience", subtitle: "Building the Comparison Tool UI", items: [
                    { type: "watch", text: "Learn UI/UX principles for data-rich applications and the value of frontend logging" },
                    { type: "code", text: "Build the Comparison Tool frontend with interactive tables, filters, and client-side logging" },
                    { type: "build", text: "Connect the UI to the comparison engine and display results with logging for debugging" }
                ]},
                { day: 21, title: "Tools of the Trade", subtitle: "Ship the Comparison Tool + Advanced Skills", items: [
                    { type: "watch", text: "Review advanced skills — combining skills, MCP, hooks, git workflow, and testing strategy" },
                    { type: "code", text: "Polish the Comparison Tool — run tests, commit with clean git history, fix remaining bugs" },
                    { type: "build", text: "Deploy the Smart Comparison Tool to a live URL and add it to your portfolio" }
                ]}
            ]
        },
        {
            num: 4, theme: "The Mastery", project: "Accountability Coach (Capstone)",
            days: [
                { day: 22, title: "Autonomous AI", subtitle: "Claude Cowork & Task Automation", items: [
                    { type: "watch", text: "Understand Claude Cowork — autonomous tasks, delegation, and observability/logging" },
                    { type: "code", text: "Set up Claude Cowork, run your first autonomous task, and add structured logging" },
                    { type: "build", text: "Initialize the Accountability Coach capstone project with Cowork-assisted scaffolding" }
                ]},
                { day: 23, title: "The Agent Architect", subtitle: "Advanced Agent Patterns", items: [
                    { type: "watch", text: "Learn advanced agent patterns — chaining, routing, orchestration, and parallelization" },
                    { type: "code", text: "Implement a parallelized agent chain with error handling that routes between sub-tasks" },
                    { type: "build", text: "Design the Accountability Coach's agent architecture with routing, orchestration, and fallbacks" }
                ]},
                { day: 24, title: "The SDK Unlocked", subtitle: "Claude Code SDK & Subagents", items: [
                    { type: "watch", text: "Understand the Claude Code SDK — programmatic access, subagent lifecycle, and cost awareness" },
                    { type: "code", text: "Build a subagent using the SDK with proper lifecycle management (spawn, monitor, terminate)" },
                    { type: "build", text: "Integrate multiple subagents into the Accountability Coach with token usage tracking" }
                ]},
                { day: 25, title: "Infinite Memory", subtitle: "RAG: Retrieval Augmented Generation", items: [
                    { type: "watch", text: "Learn RAG — vector stores, hybrid search (BM25 + semantic), reranking, and metadata filtering" },
                    { type: "code", text: "Set up a vector store with hybrid search, implement document embedding and retrieval" },
                    { type: "build", text: "Add RAG-powered memory to the Accountability Coach with metadata filtering and reranking" }
                ]},
                { day: 26, title: "Building the Coach", subtitle: "Accountability Coach Core Features", items: [
                    { type: "watch", text: "Understand coaching logic — goals, tracking, structured outputs (JSON mode), and input sanitization" },
                    { type: "code", text: "Build the Coach's core features with structured JSON outputs and input validation" },
                    { type: "build", text: "Wire up all features and test the full coaching flow end to end" }
                ]},
                { day: 27, title: "The Full Stack", subtitle: "Extended Thinking, Prompt Caching & Production Polish", items: [
                    { type: "watch", text: "Learn extended thinking, prompt caching, cost optimization, and token management strategies" },
                    { type: "code", text: "Implement extended thinking, prompt caching, and add token/cost tracking dashboards" },
                    { type: "build", text: "Optimize the Accountability Coach for production — measure and reduce cost per interaction" }
                ]},
                { day: 28, title: "The 10x Developer", subtitle: "Ship, Portfolio & What's Next", items: [
                    { type: "watch", text: "Review your journey, understand the 10x mindset, and preview Computer Use capabilities" },
                    { type: "code", text: "Run comprehensive tests across all features, fix remaining issues, and finalize documentation" },
                    { type: "build", text: "Deploy the Accountability Coach, complete your portfolio, and plan your next project" }
                ]}
            ]
        }
    ]
};

// ===== STORAGE =====
const STORAGE_KEY = "10x_ccm_progress";

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { name: "", checks: {}, startDate: null };
}

function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
    if (state.name) {
        showApp();
    } else {
        showOnboarding();
    }
});

// ===== ONBOARDING =====
function showOnboarding() {
    const modal = document.getElementById("onboarding-modal");
    const input = document.getElementById("user-name-input");
    const btn = document.getElementById("start-btn");
    modal.classList.remove("hidden");
    document.getElementById("app").classList.add("hidden");

    input.addEventListener("input", () => {
        btn.disabled = input.value.trim().length === 0;
    });
    btn.addEventListener("click", () => {
        const name = input.value.trim();
        if (!name) return;
        state.name = name;
        state.startDate = state.startDate || new Date().toISOString().slice(0, 10);
        saveState(state);
        modal.classList.add("hidden");
        showApp();
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !btn.disabled) btn.click();
    });
}

// ===== MAIN APP =====
function showApp() {
    document.getElementById("onboarding-modal").classList.add("hidden");
    const app = document.getElementById("app");
    app.classList.remove("hidden");
    document.getElementById("header-name").textContent = state.name;

    // Edit name
    document.getElementById("edit-name-btn").onclick = () => {
        const newName = prompt("Enter your name:", state.name);
        if (newName && newName.trim()) {
            state.name = newName.trim();
            saveState(state);
            document.getElementById("header-name").textContent = state.name;
        }
    };

    // Week tabs
    document.querySelectorAll(".week-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".week-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderWeek(parseInt(tab.dataset.week));
        });
    });

    renderWeek(1);
    updateOverallProgress();
    setupModals();
}

// ===== RENDER WEEK =====
function renderWeek(weekNum) {
    const week = COURSE.weeks[weekNum - 1];
    const container = document.getElementById("week-content");

    const weekCompleted = getWeekCompleted(weekNum);
    const weekTotal = week.days.length * 3;
    const weekPct = Math.round((weekCompleted / weekTotal) * 100);
    const circumference = 2 * Math.PI * 25;
    const offset = circumference - (weekPct / 100) * circumference;

    const weekColors = { 1: "var(--w1-from)", 2: "var(--w2-from)", 3: "var(--w3-from)", 4: "var(--w4-from)" };

    container.innerHTML = `
        <div class="week-panel">
            <div class="week-header" data-week="${weekNum}">
                <div class="week-header-text">
                    <h2>Week ${weekNum}: ${week.theme}</h2>
                    <p>Project: ${week.project} &mdash; ${weekCompleted}/${weekTotal} items</p>
                </div>
                <div class="week-progress-ring">
                    <svg width="60" height="60">
                        <circle class="ring-bg" cx="30" cy="30" r="25"/>
                        <circle class="ring-fill" cx="30" cy="30" r="25"
                            stroke="${weekColors[weekNum]}"
                            stroke-dasharray="${circumference}"
                            stroke-dashoffset="${offset}"/>
                    </svg>
                    <div class="ring-text">${weekPct}%</div>
                </div>
            </div>
            <div class="day-cards">
                ${week.days.map(day => renderDayCard(day, weekNum)).join("")}
            </div>
        </div>
    `;

    // Attach day card events
    container.querySelectorAll(".day-card-header").forEach(header => {
        header.addEventListener("click", () => {
            header.parentElement.classList.toggle("expanded");
        });
    });

    container.querySelectorAll(".checklist-item").forEach(item => {
        item.addEventListener("click", () => {
            const key = item.dataset.key;
            if (state.checks[key]) {
                delete state.checks[key];
                item.classList.remove("checked");
            } else {
                state.checks[key] = new Date().toISOString();
                item.classList.add("checked");
            }
            saveState(state);
            updateDayStatus(item.closest(".day-card"));
            updateOverallProgress();
            // Re-render week header progress
            const weekCompleted2 = getWeekCompleted(weekNum);
            const weekPct2 = Math.round((weekCompleted2 / weekTotal) * 100);
            const offset2 = circumference - (weekPct2 / 100) * circumference;
            const ringFill = container.querySelector(".ring-fill");
            const ringText = container.querySelector(".ring-text");
            const headerP = container.querySelector(".week-header-text p");
            if (ringFill) ringFill.setAttribute("stroke-dashoffset", offset2);
            if (ringText) ringText.textContent = weekPct2 + "%";
            if (headerP) headerP.textContent = `Project: ${week.project} \u2014 ${weekCompleted2}/${weekTotal} items`;
        });
    });

    // Share buttons
    container.querySelectorAll(".share-day-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openShareModal(parseInt(btn.dataset.day));
        });
    });

    // Video buttons
    container.querySelectorAll(".video-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openVideoModal(parseInt(btn.dataset.day));
        });
    });
}

function renderDayCard(day, weekNum) {
    const dayChecked = day.items.filter((_, i) => state.checks[`d${day.day}_${i}`]).length;
    const isDone = dayChecked === 3;
    const status = isDone ? "done" : dayChecked > 0 ? "in-progress" : "todo";
    const statusText = isDone ? "Complete" : dayChecked > 0 ? `${dayChecked}/3` : "To Do";

    return `
        <div class="day-card ${isDone ? "completed" : ""}" data-day="${day.day}">
            <div class="day-card-header">
                <div class="day-title-area">
                    <div class="day-number" data-week="${weekNum}">${day.day}</div>
                    <div>
                        <div class="day-title">"${day.title}"</div>
                        <div class="day-subtitle">${day.subtitle}</div>
                    </div>
                </div>
                <div class="day-header-right">
                    <span class="day-status ${status}">${statusText}</span>
                    <span class="expand-icon">&#9662;</span>
                </div>
            </div>
            <div class="day-card-body">
                <ul class="checklist">
                    ${day.items.map((item, i) => {
                        const key = `d${day.day}_${i}`;
                        const checked = state.checks[key] ? "checked" : "";
                        return `
                            <li class="checklist-item ${checked}" data-key="${key}">
                                <div class="check-box"></div>
                                <div>
                                    <div class="check-label ${item.type}">${item.type}</div>
                                    <div class="check-text">${item.text}</div>
                                </div>
                            </li>`;
                    }).join("")}
                </ul>
                <div class="day-card-footer">
                    <button class="btn-secondary btn-sm video-btn" data-day="${day.day}">Watch Video</button>
                    <button class="btn-secondary btn-sm share-day-btn" data-day="${day.day}">Share Progress</button>
                </div>
            </div>
        </div>`;
}

function updateDayStatus(card) {
    const dayNum = parseInt(card.dataset.day);
    const items = card.querySelectorAll(".checklist-item");
    let checked = 0;
    items.forEach(i => { if (i.classList.contains("checked")) checked++; });
    const isDone = checked === 3;
    const status = card.querySelector(".day-status");
    card.classList.toggle("completed", isDone);
    status.className = "day-status " + (isDone ? "done" : checked > 0 ? "in-progress" : "todo");
    status.textContent = isDone ? "Complete" : checked > 0 ? `${checked}/3` : "To Do";
}

// ===== PROGRESS =====
function getWeekCompleted(weekNum) {
    const week = COURSE.weeks[weekNum - 1];
    let count = 0;
    week.days.forEach(day => {
        day.items.forEach((_, i) => {
            if (state.checks[`d${day.day}_${i}`]) count++;
        });
    });
    return count;
}

function updateOverallProgress() {
    let total = 0;
    let daysComplete = 0;
    COURSE.weeks.forEach(week => {
        week.days.forEach(day => {
            let dayDone = 0;
            day.items.forEach((_, i) => {
                if (state.checks[`d${day.day}_${i}`]) { total++; dayDone++; }
            });
            if (dayDone === 3) daysComplete++;
        });
    });

    const pct = Math.round((total / 84) * 100);
    document.getElementById("total-completed").textContent = total;
    document.getElementById("total-remaining").textContent = 84 - total;
    document.getElementById("days-done").textContent = daysComplete;
    document.getElementById("overall-bar").style.width = pct + "%";
    document.getElementById("overall-pct").textContent = pct + "%";

    // Streak
    let streak = 0;
    for (let d = 28; d >= 1; d--) {
        const allChecked = [0, 1, 2].every(i => state.checks[`d${d}_${i}`]);
        if (allChecked) streak++;
        else break;
    }
    // Actually calculate streak from the latest completed consecutive days
    streak = 0;
    let foundStart = false;
    for (let d = 1; d <= 28; d++) {
        const allChecked = [0, 1, 2].every(i => state.checks[`d${d}_${i}`]);
        if (allChecked) { streak++; foundStart = true; }
        else if (foundStart) break;
    }
    document.getElementById("streak-count").textContent = streak;

    // Completion
    const banner = document.getElementById("completion-banner");
    if (total === 84) {
        banner.classList.remove("hidden");
    } else {
        banner.classList.add("hidden");
    }

    // Update tab badges
    document.querySelectorAll(".week-tab").forEach(tab => {
        const wn = parseInt(tab.dataset.week);
        const wc = getWeekCompleted(wn);
        const themeSp = tab.querySelector(".tab-theme");
        if (wc === 21) {
            themeSp.textContent = COURSE.weeks[wn - 1].theme + " \u2714";
        } else {
            themeSp.textContent = COURSE.weeks[wn - 1].theme;
        }
    });
}

// ===== MODALS =====
function setupModals() {
    // Close share modal
    document.getElementById("close-share").onclick = () => document.getElementById("share-modal").classList.add("hidden");
    document.getElementById("share-modal").onclick = (e) => { if (e.target.id === "share-modal") e.target.classList.add("hidden"); };

    // Close video modal (pause video on close)
    function closeVideoModal() {
        const area = document.getElementById("video-embed-area");
        const video = area.querySelector("video");
        if (video) video.pause();
        document.getElementById("video-modal").classList.add("hidden");
        // Delay cleanup so animations finish
        setTimeout(() => { area.innerHTML = ""; }, 300);
    }
    document.getElementById("close-video").onclick = closeVideoModal;
    document.getElementById("video-modal").onclick = (e) => {
        if (e.target.id === "video-modal") closeVideoModal();
    };

    // Close certificate modal
    document.getElementById("close-certificate").onclick = () => document.getElementById("certificate-modal").classList.add("hidden");
    document.getElementById("certificate-modal").onclick = (e) => { if (e.target.id === "certificate-modal") e.target.classList.add("hidden"); };

    // Certificate button
    document.getElementById("view-certificate").onclick = openCertificateModal;

    // Download card
    document.getElementById("download-card").onclick = () => downloadElement("share-card-container");
    document.getElementById("download-certificate").onclick = () => downloadElement("certificate-container");

    // LinkedIn share
    document.getElementById("share-linkedin").onclick = () => shareLinkedIn("day");
    document.getElementById("cert-share-linkedin").onclick = () => shareLinkedIn("cert");
}

// ===== SHARE CARD =====
function openShareModal(dayNum) {
    const weekIdx = Math.ceil(dayNum / 7);
    const week = COURSE.weeks[weekIdx - 1];
    const day = week.days.find(d => d.day === dayNum);
    const dayChecked = day.items.filter((_, i) => state.checks[`d${dayNum}_${i}`]).length;
    const overallDone = Object.keys(state.checks).length;
    const overallPct = Math.round((overallDone / 84) * 100);

    const container = document.getElementById("share-card-container");
    container.innerHTML = `
        <div class="share-card" data-week="${weekIdx}">
            <div class="share-card-header">
                <div class="share-card-brand">10x</div>
                <div class="share-card-day">
                    <div class="day-num">${dayNum}</div>
                    <div class="day-label">DAY</div>
                </div>
            </div>
            <h3>"${day.title}"</h3>
            <div class="subtitle">${day.subtitle}</div>
            <div class="share-card-checks">
                ${day.items.map((item, i) => {
                    const done = !!state.checks[`d${dayNum}_${i}`];
                    return `<div class="share-check">
                        <div class="share-check-icon ${done ? "done" : "pending"}">${done ? "\u2713" : ""}</div>
                        <span>${item.type.toUpperCase()}: ${item.text.length > 60 ? item.text.slice(0, 57) + "..." : item.text}</span>
                    </div>`;
                }).join("")}
            </div>
            <div class="share-card-footer">
                <div class="share-card-user">${state.name}</div>
                <div class="share-card-progress">
                    <div class="pct">${overallPct}%</div>
                    <div class="label">OVERALL</div>
                </div>
            </div>
            <div class="share-card-url">10x Claude Code Mastery by 10x.in</div>
        </div>`;

    document.getElementById("share-modal").classList.remove("hidden");
}

// ===== VIDEO MODAL =====
function openVideoModal(dayNum) {
    const url = VIDEO_URLS[dayNum];
    const area = document.getElementById("video-embed-area");
    const weekIdx = Math.ceil(dayNum / 7);
    const week = COURSE.weeks[weekIdx - 1];
    const day = week.days.find(d => d.day === dayNum);

    // Video header with day info
    const videoHeader = `
        <div class="video-header">
            <div class="video-day-badge" data-week="${weekIdx}">Day ${dayNum}</div>
            <div class="video-title-area">
                <div class="video-day-title">"${day.title}"</div>
                <div class="video-day-subtitle">${day.subtitle}</div>
            </div>
        </div>`;

    if (url && url !== "#") {
        // Detect URL type and render appropriate player
        if (url.includes("youtube.com") || url.includes("youtu.be")) {
            const id = url.includes("youtu.be") ? url.split("/").pop().split("?")[0] : new URL(url).searchParams.get("v");
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowfullscreen></iframe>
                </div>`;
        } else if (url.includes("vimeo.com")) {
            const id = url.split("/").pop().split("?")[0];
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://player.vimeo.com/video/${id}?badge=0&autopause=0&player_id=0&app_id=58479&byline=0&title=0&portrait=0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                        allowfullscreen></iframe>
                </div>`;
        } else if (url.includes("wistia")) {
            const match = url.match(/medias\/([a-zA-Z0-9]+)/);
            const wistiaId = match ? match[1] : url.split("/").pop();
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://fast.wistia.net/embed/iframe/${wistiaId}?seo=true&videoFoam=false"
                        allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>`;
        } else if (url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)) {
            // Direct video file — use custom HTML5 player with full controls
            area.innerHTML = videoHeader + buildCustomPlayer(url, dayNum);
        } else {
            // Generic iframe fallback
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="${url}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowfullscreen></iframe>
                </div>`;
        }
    } else {
        // Coming soon state
        area.innerHTML = videoHeader + `
            <div class="video-coming-soon">
                <div class="coming-soon-icon">&#9654;</div>
                <p class="coming-soon-text">Video Coming Soon</p>
                <p class="coming-soon-sub">This lesson's video is being prepared.<br>Check back soon or contact your instructor.</p>
            </div>`;
    }

    document.getElementById("video-modal").classList.remove("hidden");

    // If custom player was created, initialize it
    const videoEl = area.querySelector("video");
    if (videoEl) initCustomPlayer(videoEl, dayNum);
}

// ===== CUSTOM HTML5 VIDEO PLAYER (Vimeo-style) =====
function buildCustomPlayer(url, dayNum) {
    return `
        <div class="vp-container" id="vp-${dayNum}">
            <video class="vp-video" preload="metadata" playsinline>
                <source src="${url}">
                Your browser does not support video playback.
            </video>

            <!-- Click-to-play overlay -->
            <div class="vp-play-overlay">
                <div class="vp-play-big">&#9654;</div>
            </div>

            <!-- Controls bar -->
            <div class="vp-controls">
                <button class="vp-btn vp-play-btn" title="Play/Pause">
                    <span class="vp-icon-play">&#9654;</span>
                    <span class="vp-icon-pause hidden">&#10074;&#10074;</span>
                </button>

                <!-- Progress bar -->
                <div class="vp-progress-wrap">
                    <div class="vp-progress-bar">
                        <div class="vp-progress-buffered"></div>
                        <div class="vp-progress-played"></div>
                        <div class="vp-progress-thumb"></div>
                    </div>
                    <div class="vp-progress-tooltip">0:00</div>
                </div>

                <!-- Time -->
                <div class="vp-time">
                    <span class="vp-current">0:00</span>
                    <span class="vp-separator">/</span>
                    <span class="vp-duration">0:00</span>
                </div>

                <!-- Volume -->
                <div class="vp-volume-wrap">
                    <button class="vp-btn vp-mute-btn" title="Mute/Unmute">
                        <span class="vp-icon-vol">&#128266;</span>
                        <span class="vp-icon-muted hidden">&#128264;</span>
                    </button>
                    <div class="vp-volume-slider-wrap">
                        <input type="range" class="vp-volume-slider" min="0" max="1" step="0.05" value="1">
                    </div>
                </div>

                <!-- Speed -->
                <div class="vp-speed-wrap">
                    <button class="vp-btn vp-speed-btn" title="Playback speed">1x</button>
                    <div class="vp-speed-menu hidden">
                        <button data-speed="0.5">0.5x</button>
                        <button data-speed="0.75">0.75x</button>
                        <button data-speed="1" class="active">1x</button>
                        <button data-speed="1.25">1.25x</button>
                        <button data-speed="1.5">1.5x</button>
                        <button data-speed="2">2x</button>
                    </div>
                </div>

                <!-- PiP -->
                <button class="vp-btn vp-pip-btn" title="Picture-in-Picture">
                    <span>&#128247;</span>
                </button>

                <!-- Fullscreen -->
                <button class="vp-btn vp-fs-btn" title="Fullscreen">
                    <span class="vp-icon-fs">&#x26F6;</span>
                    <span class="vp-icon-fs-exit hidden">&#x2716;</span>
                </button>
            </div>
        </div>`;
}

function initCustomPlayer(video, dayNum) {
    const container = document.getElementById(`vp-${dayNum}`);
    if (!container) return;

    const playOverlay = container.querySelector(".vp-play-overlay");
    const playBtn = container.querySelector(".vp-play-btn");
    const iconPlay = container.querySelector(".vp-icon-play");
    const iconPause = container.querySelector(".vp-icon-pause");
    const progressWrap = container.querySelector(".vp-progress-wrap");
    const progressPlayed = container.querySelector(".vp-progress-played");
    const progressBuffered = container.querySelector(".vp-progress-buffered");
    const progressThumb = container.querySelector(".vp-progress-thumb");
    const progressTooltip = container.querySelector(".vp-progress-tooltip");
    const currentTime = container.querySelector(".vp-current");
    const durationEl = container.querySelector(".vp-duration");
    const muteBtn = container.querySelector(".vp-mute-btn");
    const volIcon = container.querySelector(".vp-icon-vol");
    const mutedIcon = container.querySelector(".vp-icon-muted");
    const volumeSlider = container.querySelector(".vp-volume-slider");
    const speedBtn = container.querySelector(".vp-speed-btn");
    const speedMenu = container.querySelector(".vp-speed-menu");
    const pipBtn = container.querySelector(".vp-pip-btn");
    const fsBtn = container.querySelector(".vp-fs-btn");
    const iconFs = container.querySelector(".vp-icon-fs");
    const iconFsExit = container.querySelector(".vp-icon-fs-exit");
    const controls = container.querySelector(".vp-controls");

    let hideControlsTimer;

    function formatTime(s) {
        if (isNaN(s)) return "0:00";
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return m + ":" + (sec < 10 ? "0" : "") + sec;
    }

    function togglePlay() {
        if (video.paused) { video.play(); } else { video.pause(); }
    }

    function updatePlayState() {
        const playing = !video.paused;
        iconPlay.classList.toggle("hidden", playing);
        iconPause.classList.toggle("hidden", !playing);
        playOverlay.classList.toggle("hidden", playing);
        if (playing) startHideControls();
    }

    function updateProgress() {
        if (!video.duration) return;
        const pct = (video.currentTime / video.duration) * 100;
        progressPlayed.style.width = pct + "%";
        progressThumb.style.left = pct + "%";
        currentTime.textContent = formatTime(video.currentTime);
    }

    function updateBuffer() {
        if (video.buffered.length > 0 && video.duration) {
            const buffPct = (video.buffered.end(video.buffered.length - 1) / video.duration) * 100;
            progressBuffered.style.width = buffPct + "%";
        }
    }

    function seek(e) {
        const rect = progressWrap.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        video.currentTime = pct * video.duration;
    }

    function showTooltip(e) {
        const rect = progressWrap.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const time = pct * (video.duration || 0);
        progressTooltip.textContent = formatTime(time);
        progressTooltip.style.left = (pct * 100) + "%";
        progressTooltip.classList.add("visible");
    }

    function startHideControls() {
        clearTimeout(hideControlsTimer);
        controls.classList.add("visible");
        hideControlsTimer = setTimeout(() => {
            if (!video.paused) controls.classList.remove("visible");
        }, 3000);
    }

    // Play/Pause
    playOverlay.addEventListener("click", togglePlay);
    playBtn.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    video.addEventListener("play", updatePlayState);
    video.addEventListener("pause", updatePlayState);
    video.addEventListener("ended", () => {
        updatePlayState();
        controls.classList.add("visible");
    });

    // Progress
    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("progress", updateBuffer);
    video.addEventListener("loadedmetadata", () => {
        durationEl.textContent = formatTime(video.duration);
    });

    // Seek
    let isSeeking = false;
    progressWrap.addEventListener("mousedown", (e) => { isSeeking = true; seek(e); });
    document.addEventListener("mousemove", (e) => {
        if (isSeeking) seek(e);
        if (e.target.closest(".vp-progress-wrap")) showTooltip(e);
    });
    document.addEventListener("mouseup", () => { isSeeking = false; });
    progressWrap.addEventListener("mouseleave", () => {
        progressTooltip.classList.remove("visible");
    });
    progressWrap.addEventListener("mousemove", showTooltip);

    // Volume
    muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        volIcon.classList.toggle("hidden", video.muted);
        mutedIcon.classList.toggle("hidden", !video.muted);
        volumeSlider.value = video.muted ? 0 : video.volume;
    });
    volumeSlider.addEventListener("input", () => {
        video.volume = parseFloat(volumeSlider.value);
        video.muted = video.volume === 0;
        volIcon.classList.toggle("hidden", video.muted);
        mutedIcon.classList.toggle("hidden", !video.muted);
    });

    // Speed
    speedBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        speedMenu.classList.toggle("hidden");
    });
    speedMenu.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const speed = parseFloat(btn.dataset.speed);
            video.playbackRate = speed;
            speedBtn.textContent = speed + "x";
            speedMenu.querySelectorAll("button").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            speedMenu.classList.add("hidden");
        });
    });

    // PiP
    pipBtn.addEventListener("click", async () => {
        try {
            if (document.pictureInPictureElement) {
                await document.exitPictureInPicture();
            } else if (video.requestPictureInPicture) {
                await video.requestPictureInPicture();
            }
        } catch (err) {}
    });
    if (!document.pictureInPictureEnabled) pipBtn.style.display = "none";

    // Fullscreen
    fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            container.requestFullscreen().catch(() => {});
        }
    });
    document.addEventListener("fullscreenchange", () => {
        const isFs = !!document.fullscreenElement;
        iconFs.classList.toggle("hidden", isFs);
        iconFsExit.classList.toggle("hidden", !isFs);
    });

    // Show/hide controls on hover
    container.addEventListener("mousemove", startHideControls);
    container.addEventListener("mouseleave", () => {
        if (!video.paused) {
            clearTimeout(hideControlsTimer);
            hideControlsTimer = setTimeout(() => controls.classList.remove("visible"), 1000);
        }
    });

    // Keyboard shortcuts
    container.setAttribute("tabindex", "0");
    container.addEventListener("keydown", (e) => {
        switch (e.key) {
            case " ": case "k": e.preventDefault(); togglePlay(); break;
            case "ArrowRight": video.currentTime = Math.min(video.duration, video.currentTime + 10); break;
            case "ArrowLeft": video.currentTime = Math.max(0, video.currentTime - 10); break;
            case "ArrowUp": e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); volumeSlider.value = video.volume; break;
            case "ArrowDown": e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); volumeSlider.value = video.volume; break;
            case "f": fsBtn.click(); break;
            case "m": muteBtn.click(); break;
        }
    });

    // Initial state
    controls.classList.add("visible");
}

// ===== CERTIFICATE =====
function openCertificateModal() {
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const container = document.getElementById("certificate-container");
    container.innerHTML = `
        <div class="certificate-card">
            <div class="cert-inner">
                <div class="cert-badge">&#127942;</div>
                <div class="cert-title">Certificate of Completion</div>
                <div class="cert-course">10x Claude Code Mastery</div>
                <p style="color:var(--text-dim);font-size:0.9rem;">This certifies that</p>
                <div class="cert-name">${state.name}</div>
                <p style="color:var(--text-dim);font-size:0.85rem;">has successfully completed all 84 tasks across 28 days<br>and built 4 production-ready AI projects:</p>
                <div class="cert-projects">
                    <div class="cert-project"><span>&#10003;</span> Data Dashboard App</div>
                    <div class="cert-project"><span>&#10003;</span> AI Chatbot</div>
                    <div class="cert-project"><span>&#10003;</span> Smart Comparison Tool</div>
                    <div class="cert-project"><span>&#10003;</span> Accountability Coach</div>
                </div>
                <div class="cert-date">${today}</div>
                <div class="cert-brand">Awarded by <strong>10x.in</strong></div>
            </div>
        </div>`;

    document.getElementById("certificate-modal").classList.remove("hidden");
}

// ===== DOWNLOAD AS PNG =====
function downloadElement(containerId) {
    const el = document.getElementById(containerId).firstElementChild;
    if (!el) return;

    if (typeof html2canvas !== "undefined") {
        html2canvas(el, { backgroundColor: null, scale: 2, useCORS: true }).then(canvas => {
            const link = document.createElement("a");
            link.download = `10x-claude-code-mastery-${containerId.includes("cert") ? "certificate" : "progress"}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    } else {
        alert("PNG export requires internet connection (html2canvas CDN). Please connect to the internet and refresh, or take a manual screenshot.");
    }
}

// ===== LINKEDIN SHARE =====
function shareLinkedIn(type) {
    const overallDone = Object.keys(state.checks).length;
    const pct = Math.round((overallDone / 84) * 100);
    let text;
    if (type === "cert") {
        text = `I just completed the 10x Claude Code Mastery course by @10x.in!\n\n84 tasks. 28 days. 4 AI projects shipped.\n\nFrom zero to building data dashboards, AI chatbots, smart comparison tools, and a full accountability coach — all powered by Claude Code.\n\n#ClaudeCode #AI #10xDeveloper #VibeCoding`;
    } else {
        text = `Making progress on 10x Claude Code Mastery by @10x.in!\n\n${pct}% complete (${overallDone}/84 tasks done)\n\nBuilding real AI apps with Claude Code every day.\n\n#ClaudeCode #AI #10xDeveloper #BuildInPublic`;
    }
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=https://10x.in&text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "width=600,height=500");
}
