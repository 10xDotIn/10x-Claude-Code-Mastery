# Day 13 Checklist: "Connect Everything" -- Full Integration & Error Handling
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **Full message loop working without errors**
  - Tested 5+ messages through the complete loop: UI -> n8n -> Claude -> UI
  - No console errors in the browser (checked with F12 developer tools)
  - Typing indicator appears and disappears correctly on every message
  - Timestamps display on each message
  - Auto-scroll works when new messages appear
  - Send button disables during processing and re-enables after response

- [ ] **Error handling shows friendly messages (not crashes)**
  - Tested with network disconnected: friendly error message appears ("Oops! I had trouble connecting...")
  - Tested with invalid webhook URL: error message appears after timeout
  - Empty message send is prevented (send button disabled when input is empty)
  - Typing indicator always clears after error (never stuck spinning)
  - Send button always re-enables after error (never permanently disabled)
  - No raw error objects or stack traces shown to the user

- [ ] **Rate limiting handled with retry logic**
  - 429 "Too Many Requests" responses trigger automatic retry with exponential backoff (1s, 2s, 4s)
  - User sees a friendly "Retrying..." message during backoff
  - Maximum 3 retries before showing a final error message
  - Can explain exponential backoff pattern: `Math.pow(2, retryCount) * 1000`

- [ ] **Can explain 3 general error handling patterns**
  - try/catch: Wrapping risky code so errors are caught instead of crashing the app
  - Graceful degradation: App still works (with reduced functionality) when something fails
  - Retry with exponential backoff: Wait 1s, 2s, 4s before retrying a failed request
  - Understands these patterns apply to ALL applications, not just chatbots

- [ ] **Chat history persists across page refreshes**
  - Had a 3+ message conversation
  - Closed the browser tab completely
  - Reopened the chat UI
  - All previous messages restored with correct styling (user on right, AI on left)
  - Sent a new message and conversation continued with full history
  - "Clear Chat" button works: clears all messages and localStorage
  - After clearing and refreshing, chat starts fresh with welcome message

### Verification
Run through this complete test sequence:
1. Open chat UI, send 3 messages, verify responses
2. Refresh the page -- all messages should be restored
3. Turn off WiFi, send a message -- friendly error should appear
4. Turn WiFi back on, send a message -- should work normally
5. Click "Clear Chat" -- confirm and verify clean slate
6. Refresh -- should see welcome message, no old messages

### Troubleshooting
- **Retry logic not triggering** -- 429 errors are hard to trigger on purpose. You can temporarily modify the code to treat a different status code (like 404) as rate-limited to test the retry logic, then change it back.
- **Exponential backoff waits too long** -- Adjust the base multiplier. `Math.pow(2, retryCount) * 500` gives 0.5s, 1s, 2s instead.
- **Error messages disappear too quickly** -- Make sure error messages are persistent in the chat (not toast notifications that auto-dismiss).
