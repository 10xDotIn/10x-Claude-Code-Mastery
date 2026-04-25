# Day 9 Checklist: "The Visual Brain" -- Meet n8n: Visual Workflow Automation
## Week 2: The Intelligence Layer | 10x Claude Code Mastery by 10x.in

### Daily Checklist

- [ ] **n8n running (cloud or local)**
  - Option A: n8n Cloud account created, dashboard accessible at app.n8n.cloud
  - Option B: Local n8n running via `npx n8n`, accessible at localhost:5678
  - Can create and save workflows

- [ ] **3-node webhook -> Claude -> respond workflow active**
  - Webhook node configured with POST method and path "chat"
  - HTTP Request node configured with Claude API URL, API key in header auth, correct JSON body
  - Respond to Webhook node extracting Claude's response text
  - All three nodes connected: Webhook -> HTTP Request -> Respond to Webhook
  - Workflow saved as "AI Chatbot - Day 9"

- [ ] **Successfully sent message and received AI response**
  - Used curl, Postman, or browser to send a POST request to the webhook URL
  - Sent JSON body: `{"message": "your question here"}`
  - Received a JSON response containing Claude's answer
  - Tested with at least 1 message (ideally 3 different messages)
  - Checked n8n Executions log to verify data flow through each node

### Verification
To confirm completion, run this curl command (replace URL with your webhook URL):
```bash
curl -X POST YOUR_WEBHOOK_URL \
  -H "Content-Type: application/json" \
  -d '{"message": "Say hello in one sentence"}'
```
You should receive a JSON response with Claude's greeting.
