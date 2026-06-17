# AI-Based Collections Strategy Optimizer

An intelligent collections management system that segments delinquent borrowers and recommends personalized, empathetic outreach strategies using AI-powered communication generation.

## 🎯 Overview

This system helps collections teams improve recovery rates by:
- **Smart Segmentation**: Automatically categorizes borrowers based on payment behavior, response patterns, and hardship indicators
- **Next-Best-Action Recommendations**: Suggests optimal contact channels, timing, and priority levels
- **AI-Generated Messages**: Creates FDCPA-compliant, empathetic communications tailored to each borrower's situation
- **Transparent Explainability**: Every decision is backed by clear, factual reasoning

## 🏗️ Architecture

```
collections-optimizer/
├── backend/                    # Node.js + Express API
│   ├── server.js              # Express server entry point
│   ├── routes/                # API endpoints
│   │   ├── recommend.js       # Strategy recommendations
│   │   ├── explain.js         # Segmentation explanations
│   │   └── generate-message.js # AI message generation
│   └── services/              # Business logic
│       ├── borrowers.js       # Mock borrower data (25 synthetic records)
│       ├── segmentation.js    # Rule-based segmentation engine
│       ├── strategy-engine.js # Next-best-action logic
│       ├── llm-client.js      # LLM API wrapper
│       └── prompts.js         # Prompt templates
│
└── frontend/                   # React + Vite SPA
    ├── src/
    │   ├── App.jsx            # Main application component
    │   ├── components/
    │   │   ├── BorrowerTable.jsx  # Borrower list with live segmentation
    │   │   └── BorrowerModal.jsx  # Borrower details modal
    │   └── services/
    │       └── api.js         # Axios API client
    └── tailwind.config.js     # Tailwind CSS configuration
```

**Tech Stack:**
- **Frontend**: React 19 + Vite 5 + Tailwind CSS
- **Backend**: Node.js + Express.js
- **LLM**: Provided API wrapper (`https://llm-wrapper-741152993481.asia-south1.run.app`)
- **Data**: In-memory synthetic borrower records (no database)

## 📊 Segmentation Categories

### 1. **Willing but Delayed** (Green)
- Good payment history with temporary difficulty
- **Action**: Gentle SMS reminder or payment plan offer
- **Recovery Probability**: High (70-85%)

### 2. **Habitual Late Payer** (Yellow)
- Pattern of frequent lateness with broken promises
- **Action**: Agent call with firm but fair tone
- **Recovery Probability**: Medium (60-70%)

### 3. **Hardship Case** (Blue)
- Documented financial difficulties (job loss, medical emergency, etc.)
- **Action**: Connect to hardship assistance program
- **Recovery Probability**: Medium (55-65%)

### 4. **Unresponsive** (Orange)
- Multiple failed contact attempts (< 20% response rate)
- **Action**: Urgent agent call or escalated email
- **Recovery Probability**: Low (35-50%)

### 5. **High-Risk Escalation** (Red)
- Severe delinquency (120+ days) or legal notices sent
- **Action**: Manual review for legal action or settlement
- **Recovery Probability**: Very Low (5-25%)

## 🧠 How Segmentation Works

**Rule-Based Logic** (not ML):
1. **Legal Notice Check**: If legal notices sent → High-Risk Escalation
2. **Hardship Indicators**: If documented hardship → Hardship Case
3. **Response Analysis**: If <20% response rate + 60+ DPD → Unresponsive
4. **Payment Pattern**: If frequently-late + 3+ broken promises → Habitual Late Payer
5. **Default**: Otherwise → Willing but Delayed

**Factors Considered:**
- Days past due (DPD)
- Payment history (on-time, occasional-late, frequently-late, never-paid)
- Response history (last 5 contacts)
- Broken repayment promises
- Hardship indicators (job loss, medical, divorce, natural disaster)
- Escalation count
- Legal notices sent

## 🎯 Next-Best-Action Engine

For each borrower segment, the system recommends:
- **Action Type**: SMS/Email/Call/Payment Plan/Hardship Support/Manual Review
- **Channel**: Preferred communication method based on response history
- **Timing**: Best time of day (morning/afternoon/evening)
- **Priority**: Low/Medium/High/Urgent
- **Reasoning**: Explanation of why this action was chosen
- **Estimated Cost**: Rough cost estimate per contact

## 🤖 AI Message Generation

**LLM Integration**:
- Uses provided LLM wrapper API
- Generates empathetic, FDCPA-compliant messages
- Channel-appropriate formatting (SMS <160 chars, email with subject, call scripts)

**Safety Guardrails**:
- ✅ Respectful, non-threatening tone
- ✅ No aggressive or harassing language
- ✅ Clear next steps for borrower
- ✅ Empathetic to financial difficulties
- ✅ Compliant with Fair Debt Collection Practices Act (FDCPA)

**Prompt Engineering**:
- Segment-specific guidance (e.g., extra empathy for Hardship Cases)
- Channel-specific formatting rules
- Context about borrower situation without revealing sensitive data

## 📖 Explainability

Every segmentation decision includes 3-6 clear reasons:
- Days past due with severity context
- Response rate percentage and pattern
- Payment behavior history
- Broken promise count
- Hardship indicators
- Escalation history

**Example**:
> "Account is 78 days past due (significant delinquency)"
> "Did not respond to any of the last 5 contact attempts"
> "Borrower frequently late on payments"
> "3 broken repayment promises - concerning pattern"

## 🚀 Running Locally

### Prerequisites
- Node.js 20.13+ (or 22.12+)
- npm 10+

### Setup & Start

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### Quick Test

1. Open browser to `http://localhost:5173`
2. See table of 25 borrowers with live segmentation
3. Click any borrower to view:
   - Segmentation reasoning
   - Recommended action details
   - AI-generated message

## 🔐 Security & Privacy

**Implemented (Mocked for MVP)**:
- CORS enabled for local development
- Request logging
- Error handling with safe error messages

**Production Requirements**:
- JWT-based authentication
- Row-level security (borrowers filtered by assigned agent)
- Audit logging of all recommendations and generated messages
- PII encryption at rest and in transit
- HTTPS-only communication
- Rate limiting on LLM endpoints
- Input validation and sanitization

## 📝 Assumptions & Limitations

**Synthetic Data**:
- 25 hand-crafted borrower records covering all 5 segments
- No real borrower PII
- Response histories are realistic but fabricated

**No Real Integrations**:
- No actual SMS/email sending (messages are generated but not sent)
- No telephony integration (call scripts generated only)
- No payment processing
- No actual database (in-memory storage, resets on server restart)

**Simplified Compliance**:
- FDCPA guidelines acknowledged in prompts
- Not legally reviewed or certified
- Production would need legal/compliance team review

**MVP Scope**:
- No user authentication
- No multi-tenant support
- No audit trail persistence
- No A/B testing framework
- No recovery tracking over time

## 🧪 Demo Script (For Interview)

**1. Dashboard Overview (1 min)**
- Show table with 25 borrowers, all auto-segmented
- Point out color-coded badges

**2. Willing but Delayed (2 mins)**
- Click borrower "Sarah Johnson" (B001)
- Show SMS reminder recommendation
- Generate message → observe gentle, supportive tone
- Explain segmentation → good payment history, early delinquency

**3. Hardship Case (2 mins)**
- Click borrower "Maria Garcia" (B011)
- Show hardship support recommendation
- Generated message mentions assistance program
- Explain → documented job loss + responsive behavior

**4. High-Risk Escalation (2 mins)**
- Click borrower "Richard Wright" (B021)
- Show manual review recommendation
- Message has formal tone with settlement offer mention
- Explain → 145 days past due + 1 legal notice sent

**5. Explainability & Safety (2 mins)**
- Emphasize: All decisions are rule-based and explainable
- LLM only generates communication, not strategy
- No "AI black box" for financial decisions
- Prompt engineering ensures compliance

## 🛠️ API Endpoints

**Base URL**: `http://localhost:5000/api`

### `GET /recommend/all`
Returns all borrowers with segmentation.

**Response:**
```json
{
  "borrowers": [...],
  "total": 25,
  "timestamp": "2026-06-17T..."
}
```

### `POST /recommend`
Get recommendation for specific borrower.

**Request:**
```json
{
  "borrowerId": "B001"
}
```

**Response:**
```json
{
  "borrower": {...},
  "segment": "Willing but Delayed",
  "action": {
    "action": "SMS Reminder",
    "channel": "sms",
    "timing": "morning",
    "priority": "low",
    "reasoning": "...",
    "estimatedCost": "$0.02 (SMS)"
  },
  "recoveryProbability": 75
}
```

### `POST /explain`
Get segmentation explanation.

**Request:**
```json
{
  "borrowerId": "B001"
}
```

**Response:**
```json
{
  "segment": "Willing but Delayed",
  "reasons": [
    "Account is 15 days past due (early delinquency)",
    "Good response rate: responded to 3 of last 3 contacts (100%)",
    "Borrower historically pays on time"
  ],
  "borrower": {...}
}
```

### `POST /generate-message`
Generate AI-powered message.

**Request:**
```json
{
  "borrowerId": "B001"
}
```

**Response:**
```json
{
  "message": "Hi Sarah, we noticed your $450 payment is 15 days overdue. We understand things happen! You can pay online at [link] or call us to discuss options. We're here to help.",
  "action": {...},
  "segment": "Willing but Delayed"
}
```

## 📦 Data Schema

**Borrower Object:**
```javascript
{
  id: string,                        // Unique identifier (e.g., "B001")
  name: string,                      // Borrower name
  daysPastDue: number,               // 1-180+ days
  overdueAmount: number,             // Dollar amount overdue
  originalLoanAmount: number,        // Original loan principal
  priorPaymentBehavior: enum,        // "on-time" | "occasional-late" | "frequently-late" | "never-paid"
  responseHistory: Array<{
    date: string,                    // ISO date string
    channel: "sms" | "email" | "call",
    responded: boolean
  }>,
  repaymentPromises: number,         // Count of broken promises
  preferredChannel: "sms" | "email" | "call",
  hardshipIndicators: string[],      // e.g., ["job-loss", "medical-emergency"]
  lastContactDate: string | null,    // ISO date string or null
  escalationCount: number,           // Times escalated to management
  legalNoticesSent: number          // Count of legal notices
}
```

## 🚧 Future Enhancements

**Priority 1 - ML/Analytics**:
- [ ] ML-based recovery probability model (replace heuristic)
- [ ] Historical recovery rate tracking per segment
- [ ] A/B testing framework for message effectiveness
- [ ] Sentiment analysis of borrower responses

**Priority 2 - Operations**:
- [ ] Agent workload dashboard
- [ ] Real-time notification system
- [ ] Automated follow-up scheduling
- [ ] Multi-channel campaign orchestration

**Priority 3 - Integration**:
- [ ] Twilio SMS integration
- [ ] SendGrid email integration
- [ ] VoIP telephony integration
- [ ] Payment gateway webhooks
- [ ] CRM sync (Salesforce, HubSpot)

**Priority 4 - Compliance**:
- [ ] Persistent audit log (all actions + timestamps)
- [ ] Compliance rule engine (state-specific regulations)
- [ ] Opt-out/DNC list management
- [ ] Legal review workflow

## 🧑‍💻 Development

**Backend:**
```bash
cd backend
npm run dev    # Uses nodemon for auto-reload
```

**Frontend:**
```bash
cd frontend
npm run dev    # Vite HMR enabled
```

**Linting:**
```bash
cd frontend
npm run lint
```

## 📄 License

This is an interview assignment project. Not licensed for production use.

## 🙏 Acknowledgments

- Built for fintech lending interview assessment (June 17, 2026)
- LLM API provided by interview team
- Inspired by real-world collections optimization needs

---

**Assessment Token**: `lw_dROFyXFUyIZ4FXMIqxUs3RFcOPOyUoS8hnZWzqXtHlI`

**Developer**: Interview Candidate  
**Date**: June 17, 2026  
**Time to Build**: ~90 minutes (backend + frontend + documentation)
