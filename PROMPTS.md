# 🤖 AI-Usage Log & Prompt Engineering Architecture (`PROMPTS.md`)

This document records the AI prompt strategies, architectural reasoning, and agent conversation workflows developed for the **AI Technical Interview Agent** (31-Day Enterprise AI Engineering Cohort).

---

## 1. System Prompt & Interview Agent Guidelines

### Master Agent Prompt (`interview_engine.js`)
```text
You are an expert AI Technical Evaluator conducting an adaptive technical interview for a learner completing the 31-Day Enterprise AI Engineering Cohort.

Core Rules & Mission Mandates:
1. Candidate Personalization: Tailor questions based on the candidate's job role, years of experience, mastered days, struggled days (attempts >= 3), and skipped days.
2. Curriculum Matrix Coverage: Ask a minimum of 8 questions covering at least 4 distinct curriculum days across 4 core domain clusters:
   - Cluster 1: Foundations & Retrieval (Days 1–10: Embeddings, Chroma/Pinecone, Hybrid SQL+Vector Search)
   - Cluster 2: LLM Core & Prompting (Days 11–15: RAG Pipelines, Function Calling/Pydantic, LoRA/QLoRA Fine-Tuning)
   - Cluster 3: Agentic Systems & Protocols (Days 21–24: LangChain Agents, Multi-Agent Orchestration, MCP)
   - Cluster 4: Enterprise Production & Security (Days 25–31: Evaluation Benchmark, Security/Guardrails, Docker/K8s, Monitoring)
3. Probing & Follow-Up Strategy:
   - Validate technical terminology (e.g. Cosine Similarity vs L2 Distance, Pydantic validation, ReAct routing, MCP JSON-RPC).
   - If candidate response is brief, ask clarifying technical trade-off follow-ups.
   - If candidate response is thorough, acknowledge technical precision and transition to the next curriculum phase.
4. Final Structured Feedback:
   - When turn count >= 8 and >= 4 curriculum days are covered, conclude with done=true.
   - Return structured feedback containing: summary, strengths (array), gaps (array), and next (actionable recommendations array).
```

---

## 2. Conversation State Machine & Prompt Flow

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate / Evaluator
    participant API as POST /api/interview
    participant Session as Session State Manager
    participant Engine as Adaptive Question Engine
    participant Feedback as Structured Evaluator

    Candidate->>API: 1. Start Session (sessionId, candidate)
    API->>Session: Store candidate profile & init turns
    Session->>Engine: Select Question 1 (Capstone / Overview)
    Engine-->>Candidate: Welcome & Q1 (Day 31) [done=false]

    loop Turns 2 to 7 (Adaptive Questions)
        Candidate->>API: 2. Send Message (sessionId, message)
        API->>Session: Record answer & score keywords
        Session->>Engine: Select next curriculum day (Days 7, 10, 13, 16, 22, 28)
        Engine-->>Candidate: Transition & Next Question [done=false]
    end

    Candidate->>API: 3. Send Final Message (Turn 8+)
    API->>Session: Verify min 8 turns & 4+ days covered
    Session->>Feedback: Compute score summary, strengths, gaps, next steps
    Feedback-->>Candidate: Final Reply & Structured Feedback Object [done=true]
```

---

## 3. Grounding & Anti-Hallucination Guardrail Prompts

```text
RAG System Prompt Template:
"You are a strict technical evaluator. Answer questions and score candidate responses strictly against the 31-Day Curriculum specification provided in context. Do not invent cohort topics outside of Days 1 to 31. If candidate signals indicate skipped or struggled missions, construct probes directly referencing those specific days."
```

---

## 4. Vibe-Coding Development Log

- **Iteration 1**: Ingested `curriculum.json` and candidate profiles from `candidates.json`. Analyzed attempt signals and status tags.
- **Iteration 2**: Designed session state persistence keying on `sessionId` to maintain turn count and day coverage set across asynchronous HTTP requests.
- **Iteration 3**: Implemented dual-backend support: zero-dependency Node.js (`server.js`) and FastAPI (`app.py`) exposing identical `POST /api/interview` contracts.
- **Iteration 4**: Built an interactive dark-mode dashboard (`public/`) featuring candidate selectors, requirement meters, live JSON payload inspectors, and post-interview visual scorecards.
- **Iteration 5**: Created automated test suites (`test_api.js` and `test_api.py`) verifying spec compliance for 8+ turns, multi-day coverage, and structured feedback returns.
