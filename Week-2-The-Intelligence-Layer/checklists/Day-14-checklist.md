# Day 14 Checklist: "Your Chatbot, Live" -- Deploy & Share Your AI Chatbot
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **Edge cases tested before deployment**
  - Sent an empty message (just spaces) -- blocked or handled gracefully
  - Sent a very long message (1000+ characters) -- displays correctly, Claude responds
  - Sent special characters: `<script>alert('xss')</script>` -- does not execute, treated as plain text
  - Sent rapid repeated messages (clicked Send 5 times quickly) -- no crashes, duplicates, or frozen UI
  - Sent an emoji-only message -- displays correctly
  - Refreshed page mid-conversation -- messages restored from localStorage

- [ ] **Chatbot deployed to live URL**
  - Frontend (index.html) deployed to one of: GitHub Pages, Netlify, or Vercel
  - URL is publicly accessible (anyone with the link can open it, not just you)
  - Page loads correctly with dark theme, header, and welcome message
  - No console errors on page load
  - WEBHOOK_URL points to the production n8n webhook (not test URL)

- [ ] **Full loop works: live UI -> n8n -> Claude -> response**
  - Sent at least 3 messages on the deployed URL (not localhost)
  - Received AI responses for each message
  - Conversation memory works (tested name recall across messages)
  - Routing works (tested joke or other trigger)
  - Error handling works on the deployed version
  - Tested on both desktop and mobile (or mobile emulator via browser dev tools)

- [ ] **Shared with at least 1 person and got feedback**
  - Sent the live URL to at least 1 person (friend, colleague, family member)
  - They were able to open the link and have a conversation
  - Received at least 1 piece of feedback (what worked, what was confusing, suggestions)
  - Documented the feedback in feedback-notes.md or personal notes

### Verification
1. Run through all edge case tests listed above -- all should pass
2. Open your deployed URL on a device you have not tested on before (different browser, phone, etc.)
3. Have a 5-message conversation testing personality, memory, and routing
4. Confirm the URL works when sent to someone else (ask them to try it)

### Troubleshooting
- **Edge case tests reveal bugs** -- Use Claude Code to fix them: describe the scenario and expected behavior, let Claude Code update the code
- **GitHub Pages shows old version after push** -- Wait 1-5 minutes, then hard refresh (Ctrl+Shift+R). Check the Actions tab on GitHub.
- **Works locally but not when deployed** -- Most likely a CORS issue. Verify n8n CORS headers are set from Day 13.
- **Friend cannot access the URL** -- Check the URL is the full GitHub Pages / Netlify / Vercel URL, not `localhost`. Make sure the repo is public (for GitHub Pages).

### Week 2 Completion
If all three items are checked, you have completed Week 2. You built and shipped:
- An n8n workflow backend with Claude API integration
- Conversation memory and intent routing
- A professional dark-themed chat UI
- Error handling and message persistence
- A deployed, publicly accessible AI chatbot

Congratulations -- you shipped your second product in two weeks.
