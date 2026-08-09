# 🤖 AI Technical Interview Agent

> **31-Day Enterprise AI Engineering Cohort Evaluator**

An intelligent, multi-turn AI Technical Interview Agent that conducts realistic technical interviews based on a candidate's learning journey throughout the 31-day AI Cohort curriculum.

---

## 🌟 Key Capabilities & Requirements Compliance

- **HTTP API Contract**: Exposes `POST /api/interview` matching the exact schema in `technical-spec.md`.
- **Multi-Turn Adaptive Agent**: Maintains session state via `sessionId` across the entire interview.
- **Curriculum Matrix Coverage**: Asks a minimum of **8 questions** covering at least **4 distinct curriculum days** (RAG, Vector DBs, Prompt Engineering, Function Calling, Fine-Tuning, Multi-Agent Systems, MCP, Guardrails, Docker/K8s, Monitoring, Capstone).
- **Candidate Profile Adaptation**: Tailors questions based on candidate role, years of experience, mastered days, struggled days (attempts $\ge 3$), and skipped days.
- **Intelligent Probing & Follow-Ups**: Dynamically analyzes candidate answers for technical depth, keywords, and reasoning, asking targeted follow-up probes.
- **Structured Feedback Output**: Upon interview completion (`done: true`), returns a structured evaluation containing `summary`, `strengths`, `gaps`, and `next` array items.
- **Interactive Enterprise Web UI**: Includes a dark-mode web dashboard to interactively test all 20 candidate profiles, inspect raw JSON API payloads live, and view final scorecards.

---

## 📁 Project Architecture

```
c:\Hcktn\
├── server.js               # Node.js API server (Zero-dependency POST /api/interview)
├── interview_engine.js     # Core JavaScript Interview State Engine & Evaluator
├── app.py                  # Python FastAPI API server (POST /api/interview)
├── interview_engine.py     # Core Python Interview State Engine & Evaluator
├── test_api.js             # Automated API compliance test suite (JavaScript)
├── test_api.py             # Automated API compliance test suite (Python)
├── curriculum.json         # 31-day AI Cohort curriculum dataset
├── candidates.json         # 20 Candidate profiles & learning signals
├── technical-spec.md       # API Specification document
├── package.json            # Node.js metadata & scripts
├── requirements.txt        # Python dependencies
└── public/                 # Interactive Web UI Dashboard
    ├── index.html          # Main HTML interface
    ├── style.css           # Glassmorphic dark-mode CSS styling
    └── app.js              # Frontend reactive state & live API inspector
```

---

## 🚀 Quick Start & Execution

### Option A: Run Node.js Backend (Recommended)
Zero external dependencies required! Uses standard Node.js runtime.

```bash
# Start server
node server.js

# Or using npm
npm start
```
- **API Endpoint**: `POST http://localhost:3000/api/interview`
- **Interactive Web UI**: Open `http://localhost:3000/` in your browser.

---

### Option B: Run Python FastAPI Backend
Requires Python 3.8+ with `fastapi` and `uvicorn`.

```bash
# Install dependencies
pip install -r requirements.txt

# Start server
python app.py
```
- **API Endpoint**: `POST http://localhost:8000/api/interview`
- **Interactive Web UI**: Open `http://localhost:8000/` in your browser.

---

## 🧪 Running Automated Compliance Tests

To verify that the implementation satisfies all minimum requirements (8+ questions, 4+ curriculum days, structured feedback format, `sessionId` state persistence):

```bash
# Run Node.js compliance test suite
node test_api.js

# Or run Python compliance test suite
python test_api.py
```

---

## 📡 API Specification (`POST /api/interview`)

### 1. Initializing Interview (Turn 1)
```json
POST /api/interview
Content-Type: application/json

{
  "sessionId": "session-101",
  "candidate": {
    "member": {
      "id": "CAND-001",
      "name": "Sarah Johnson",
      "jobRole": "Senior Data Engineer"
    },
    "missions": [ ... ],
    "signals": { ... }
  }
}
```

#### Response:
```json
{
  "reply": "Welcome to your AI Engineering Cohort Technical Interview, Sarah Johnson! ... Let's begin with your first question: [Day 31: Capstone Project & Final Demo] ...",
  "done": false
}
```

---

### 2. Conversation Turn (Turns 2 - 7)
```json
POST /api/interview
Content-Type: application/json

{
  "sessionId": "session-101",
  "message": "In my capstone project, I built a hybrid RAG pipeline combining SQLite for structured data and ChromaDB for vector search..."
}
```

#### Response:
```json
{
  "reply": "Excellent technical breakdown! ... Now let's move to Question 3: [Day 7: Embeddings Explained] ...",
  "done": false
}
```

---

### 3. Interview Completion & Feedback (Turn 8+)
When 8 or more questions have been asked covering at least 4 curriculum days, the agent returns `done: true` along with the structured `feedback` object:

```json
{
  "reply": "Thank you for taking the time to complete this technical interview...",
  "done": true,
  "feedback": {
    "summary": "Candidate Sarah Johnson (Senior Data Engineer, 9 yrs exp) completed a comprehensive 8-turn interview covering Days 7, 8, 10, 13, 16, 22, 28, 31...",
    "strengths": [
      "Strong mastery of Day 7 (Embeddings Explained): articulate explanation of embedding, vector, cosine.",
      "Solid foundational understanding of RAG pipeline architecture and vector search concepts."
    ],
    "gaps": [
      "Recorded multiple attempts during cohort missions on Days 10, 12, 22, 28. Continued practical exercises are recommended here.",
      "Skipped cohort missions for Days 29. Complete these hands-on labs to round out production engineering skills."
    ],
    "next": [
      "Build a dedicated benchmark test suite to continuously measure RAG retrieval recall and grounding precision.",
      "Implement production telemetry using Prometheus and Grafana for monitoring token usage and tool call latencies.",
      "Explore advanced Model Context Protocol (MCP) server implementations with custom transport layers."
    ]
  }
}
```

---

## 🎨 Interactive Web UI Features

1. **Candidate Profile Selector**: Switch between all 20 candidates (`CAND-001` through `CAND-020`) to test custom adaptation.
2. **Cohort Signal Gauges**: Displays commit days, completed missions, first-try pass rate, and mastered/struggled/skipped day badges.
3. **Requirement Tracker**: Live meters tracking Min 8 Questions (`X / 8`) and Min 4 Curriculum Days (`X / 4`).
4. **Auto-Run Full Interview**: One-click automated simulation that executes a full 8-turn technical candidate interview live on screen!
5. **Live JSON Payload Inspector**: Inspect raw HTTP request and response payloads side-by-side in real time.
6. **Post-Interview Scorecard**: Renders visual score summary, strengths, growth areas, and recommended next steps.
