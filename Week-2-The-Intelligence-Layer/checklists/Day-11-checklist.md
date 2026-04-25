# Day 11 Checklist: "The Face of AI" -- Creating a Professional Chat UI
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **Chat UI built with message bubbles and dark theme**
  - index.html file created by Claude Code in the project folder
  - Dark charcoal background (#1a1a2e or similar)
  - User messages appear as bubbles on the right (blue/colored)
  - AI messages appear as bubbles on the left (gray/dark)
  - Header bar shows chatbot name with online status indicator
  - Input area fixed at bottom with text field and send button
  - Clean, modern appearance when opened in browser

- [ ] **Typing indicator shows while waiting for response**
  - Three animated dots appear on the left side after sending a message
  - Dots bounce or pulse in sequence (not static)
  - Typing indicator disappears when the AI response arrives
  - Typing indicator disappears on error (never gets stuck)

- [ ] **Messages successfully flow: UI -> n8n -> Claude -> UI**
  - WEBHOOK_URL variable updated to your actual n8n production webhook URL
  - CORS configured on n8n (Access-Control-Allow-Origin header set)
  - Sent at least 3 messages through the UI and received AI responses
  - Messages display correctly as styled bubbles with timestamps
  - Auto-scroll works when new messages appear

### Verification
Open index.html in your browser and have a 3-message conversation:
1. Send "Hello!" -- receive a greeting from the AI
2. Send "Explain what an API is in simple terms" -- receive an explanation
3. Send "Thanks!" -- receive a friendly response
All messages should appear as styled bubbles with the typing indicator showing between send and receive.
