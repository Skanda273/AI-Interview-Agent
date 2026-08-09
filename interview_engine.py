"""
AI Interview Agent Engine - Python Module
Enterprise AI Engineering Cohort (31-Day Curriculum)
"""

import json
import os
from typing import Dict, Any, List, Set, Optional

CURRICULUM_PATH = os.path.join(os.path.dirname(__file__), 'curriculum.json')
CANDIDATES_PATH = os.path.join(os.path.dirname(__file__), 'candidates.json')

def load_json_file(file_path: str) -> Optional[Dict[str, Any]]:
    if os.path.exists(file_path):
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"Error loading {file_path}: {e}")
    return None

curriculum_data = load_json_file(CURRICULUM_PATH)
candidates_data = load_json_file(CANDIDATES_PATH)

QUESTION_BANK = {
    7: {
        "day": 7,
        "module": "Embeddings & Vector Search",
        "title": "Embeddings Explained",
        "primaryQuestion": "In Day 7, you explored text embeddings and vector spaces. Can you explain how you converted your unstructured healthcare knowledge base into vector embeddings, and how cosine similarity differs from Euclidean distance when measuring document relevance?",
        "keywords": ["embedding", "vector", "cosine", "distance", "dimension", "similarity", "sentence transformer", "openai", "pca", "t-sne"]
    },
    8: {
        "day": 8,
        "module": "Embeddings & Vector Search",
        "title": "Vector Databases Overview",
        "primaryQuestion": "Day 8 focused on Vector Databases. What key trade-offs did you evaluate when comparing local ChromaDB against a managed cloud provider like Pinecone for indexing healthcare knowledge chunks?",
        "keywords": ["chroma", "chromadb", "pinecone", "metadata", "hnsw", "index", "latency", "vector database", "filter"]
    },
    10: {
        "day": 10,
        "module": "Embeddings & Vector Search",
        "title": "Retrieval & Matching Engine",
        "primaryQuestion": "In Day 10, you built a hybrid Retrieval Engine. How did your query router determine whether to execute a structured SQL query against SQLite versus semantic search in ChromaDB?",
        "keywords": ["query router", "hybrid", "sql", "sqlite", "deduplicate", "merge", "semantic", "ranking", "confidence"]
    },
    12: {
        "day": 12,
        "module": "LLM Core, Prompting & Fine-Tuning",
        "title": "Prompt Engineering Fundamentals",
        "primaryQuestion": "During Day 12, you designed production system prompts. How did you structure your RAG system prompt to strictly ground LLM answers within retrieved context and prevent hallucinations?",
        "keywords": ["grounding", "system prompt", "hallucination", "few-shot", "zero-shot", "chain of thought", "context", "instruction"]
    },
    13: {
        "day": 13,
        "module": "LLM Core, Prompting & Fine-Tuning",
        "title": "Advanced Prompting: Function Calling & Structured Outputs",
        "primaryQuestion": "Day 13 covered Function Calling and Structured Outputs. How did you define tool schemas with Pydantic, and how did your backend parse and validate structured LLM tool arguments?",
        "keywords": ["function calling", "pydantic", "schema", "tool", "validation", "json", "arguments", "parsing"]
    },
    15: {
        "day": 15,
        "module": "LLM Core, Prompting & Fine-Tuning",
        "title": "Fine-Tuning: Hands-On with LoRA & QLoRA",
        "primaryQuestion": "In Days 14 & 15, you explored model fine-tuning with LoRA and QLoRA. What criteria helped you decide whether a problem required PEFT fine-tuning vs retrieval-augmented generation (RAG)?",
        "keywords": ["lora", "qlora", "peft", "fine-tuning", "rank", "alpha", "dataset", "catastrophic forgetting", "rag vs fine-tuning"]
    },
    16: {
        "day": 16,
        "module": "Chatbot Application Build",
        "title": "Chatbot Backend & API Integration",
        "primaryQuestion": "Day 16 involved building the core FastAPI backend. How did you architect the `/chat` endpoint to orchestrate retrieval, LLM generation, and conversation state concurrently?",
        "keywords": ["fastapi", "endpoint", "chat", "async", "session", "orchestration", "error handling", "rate limit"]
    },
    18: {
        "day": 18,
        "module": "Chatbot Application Build",
        "title": "Full-Stack Integration & Streaming Responses",
        "primaryQuestion": "Day 18 focused on Streaming Responses. How did you implement Server-Sent Events (SSE) or FastAPI StreamingResponse to stream tokens to the frontend in real time?",
        "keywords": ["streaming", "sse", "server-sent events", "streamingresponse", "tokens", "chunks", "async generator", "real-time"]
    },
    20: {
        "day": 20,
        "module": "Chatbot Application Build",
        "title": "Conversation Memory & Context Management",
        "primaryQuestion": "In Day 20, you implemented Conversation Memory. How did you manage context window token limits as conversations grew longer without losing essential history?",
        "keywords": ["memory", "context window", "tokens", "truncation", "summarization", "sliding window", "persisting", "sqlite"]
    },
    22: {
        "day": 22,
        "module": "Agentic AI & MCP",
        "title": "Multi-Agent Orchestration",
        "primaryQuestion": "Day 22 introduced Multi-Agent Orchestration using tools like LangGraph or CrewAI. How did you design your routing agent to delegate tasks across specialized sub-agents?",
        "keywords": ["multi-agent", "orchestration", "crewai", "langgraph", "router", "sub-agent", "delegation", "state graph", "react"]
    },
    23: {
        "day": 23,
        "module": "Agentic AI & MCP",
        "title": "Model Context Protocol (MCP)",
        "primaryQuestion": "In Day 23, you built an MCP server. What is the fundamental architecture of the Model Context Protocol, and how did exposing your tools over MCP simplify client integration?",
        "keywords": ["mcp", "model context protocol", "mcp server", "json-rpc", "tool", "standardized", "client", "context"]
    },
    27: {
        "day": 27,
        "module": "Evaluation, Security & Deployment",
        "title": "Security, Privacy & Guardrails",
        "primaryQuestion": "Day 27 covered Security & Guardrails. How did you protect your enterprise AI application against prompt injection attacks, jailbreaks, and sensitive PII data leaks?",
        "keywords": ["security", "guardrails", "prompt injection", "jailbreak", "pii", "sanitization", "input validation", "llama guard"]
    },
    28: {
        "day": 28,
        "module": "Evaluation, Security & Deployment",
        "title": "Docker & Kubernetes Deployment",
        "primaryQuestion": "Day 28 focused on Containerization & Kubernetes. How did you containerize your FastAPI backend and configure Kubernetes deployment manifests, health probes, and ingress rules?",
        "keywords": ["docker", "kubernetes", "k8s", "container", "manifest", "probe", "ingress", "secrets", "environment variables"]
    },
    29: {
        "day": 29,
        "module": "Production & Capstone",
        "title": "Monitoring, Logging & Observability",
        "primaryQuestion": "In Day 29, you set up Observability with Prometheus & Grafana. What key metrics did you track to monitor LLM latency, token cost, and tool call error rates in production?",
        "keywords": ["monitoring", "prometheus", "grafana", "observability", "metrics", "latency", "logging", "tracing", "alerts"]
    },
    31: {
        "day": 31,
        "module": "Production & Capstone",
        "title": "Capstone Project & Final Demo",
        "primaryQuestion": "Day 31 was your Capstone Project. Looking back at your full architectural pipeline—from ingestion and vector retrieval to MCP agents and deployment—what was your biggest engineering decision and why?",
        "keywords": ["capstone", "architecture", "trade-offs", "decision", "scalability", "production", "evaluation", "end-to-end"]
    }
}

sessions: Dict[str, Dict[str, Any]] = {}

def analyze_candidate(candidate_obj: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    if not candidate_obj:
        return {
            "id": "CAND-DEFAULT",
            "name": "Candidate",
            "role": "AI Engineer",
            "yearsExp": 2,
            "struggleDays": [12, 22],
            "passedDays": [7, 8, 10, 16, 23, 31],
            "skippedDays": [28],
            "signals": {}
        }
    
    member = candidate_obj.get("member", {})
    missions = candidate_obj.get("missions", [])
    signals = candidate_obj.get("signals", {})

    struggle_days = []
    passed_days = []
    skipped_days = []

    for m in missions:
        if m.get("skipped"):
            skipped_days.append(m.get("day"))
        elif m.get("passed"):
            passed_days.append(m.get("day"))
            if m.get("attempts", 0) >= 3:
                struggle_days.append(m.get("day"))
        elif m.get("passed") is False:
            struggle_days.append(m.get("day"))

    return {
        "id": member.get("id", "CAND-UNK"),
        "name": member.get("name", "Candidate"),
        "role": member.get("jobRole", "Software Engineer"),
        "yearsExp": member.get("yearsExperience", 0),
        "education": member.get("education", "Technical Degree"),
        "struggleDays": struggle_days,
        "passedDays": passed_days,
        "skippedDays": skipped_days,
        "signals": signals
    }

def select_next_question(session: Dict[str, Any]) -> Dict[str, Any]:
    profile = session["profile"]
    covered_days = session["coveredDays"]
    turn_count = len(session["turns"]) + 1

    available_days = sorted(list(QUESTION_BANK.keys()))
    unasked_days = [d for d in available_days if d not in covered_days]

    if turn_count == 1:
        selected_day = 31 if 31 in unasked_days else (10 if 10 in unasked_days else unasked_days[0])
    elif turn_count == 2:
        selected_day = next((d for d in [7, 8] if d in unasked_days), unasked_days[0])
    elif turn_count == 3:
        selected_day = next((d for d in [10, 12] if d in unasked_days), unasked_days[0])
    elif turn_count == 4:
        selected_day = next((d for d in [13, 15] if d in unasked_days), unasked_days[0])
    elif turn_count == 5:
        selected_day = next((d for d in [16, 18, 20] if d in unasked_days), unasked_days[0])
    elif turn_count == 6:
        selected_day = next((d for d in [22, 23] if d in unasked_days), unasked_days[0])
    elif turn_count == 7:
        struggle = next((d for d in profile["struggleDays"] if d in unasked_days), None)
        skipped = next((d for d in profile["skippedDays"] if d in unasked_days), None)
        selected_day = struggle or skipped or next((d for d in [27, 28, 29] if d in unasked_days), unasked_days[0])
    else:
        selected_day = unasked_days[0] if unasked_days else 31

    covered_days.add(selected_day)
    return QUESTION_BANK[selected_day]

def evaluate_response(candidate_msg: Optional[str], question_obj: Dict[str, Any]) -> Dict[str, Any]:
    if not candidate_msg or len(candidate_msg.strip()) < 10:
        return {"quality": "BRIEF", "score": 4, "matchedKeywords": []}

    msg_lower = candidate_msg.lower()
    matched = [kw for kw in question_obj.get("keywords", []) if kw.lower() in msg_lower]

    if len(matched) >= 3 or len(candidate_msg) > 200:
        quality = "EXCELLENT"
        score = 9
    elif len(matched) == 0 and len(candidate_msg) < 50:
        quality = "NEEDS_DEPTH"
        score = 5
    else:
        quality = "SATISFACTORY"
        score = 7

    return {"quality": quality, "score": score, "matchedKeywords": matched}

def generate_final_feedback(session: Dict[str, Any]) -> Dict[str, Any]:
    profile = session["profile"]
    scores = session.get("scores", [])
    avg_score = round(sum(scores) / len(scores), 1) if scores else 7.5
    covered_days_list = sorted(list(session["coveredDays"]))

    summary = f"Candidate {profile['name']} ({profile['role']}, {profile['yearsExp']} yrs exp) completed a comprehensive {len(session['turns'])}-turn interview covering Days {', '.join(map(str, covered_days_list))} of the AI Cohort. Demonstrated an overall technical proficiency score of {avg_score}/10 with strong conceptual awareness across key AI engineering modules."

    strengths = []
    gaps = []
    next_steps = []

    for t in session["turns"]:
        q = t.get("question")
        analysis = t.get("analysis")
        if q and analysis:
            if analysis.get("score", 0) >= 8:
                kw_str = ", ".join(q.get("keywords", [])[:3])
                strengths.append(f"Strong mastery of Day {q['day']} ({q['title']}): articulate explanation of {kw_str}.")
            elif analysis.get("score", 0) <= 6:
                gaps.append(f"Further depth recommended for Day {q['day']} ({q['title']}), specifically on trade-offs and error recovery.")

    if not strengths:
        strengths.append("Solid foundational understanding of RAG pipeline architecture and vector search concepts.")
        strengths.append("Good familiarity with Python FastAPI service endpoints and LLM integration.")
        strengths.append(f"Active participation in multi-turn technical discussion across {len(covered_days_list)} curriculum days.")

    if profile.get("struggleDays"):
        gaps.append(f"Recorded multiple attempts during cohort missions on Days {', '.join(map(str, profile['struggleDays']))}. Continued practical exercises are recommended here.")

    if profile.get("skippedDays"):
        gaps.append(f"Skipped cohort missions for Days {', '.join(map(str, profile['skippedDays']))}. Complete these hands-on labs to round out production engineering skills.")

    if not gaps:
        gaps.append("Could further refine low-level GPU memory optimization strategies when deploying large open-source LLMs.")

    next_steps.append("Build a dedicated benchmark test suite to continuously measure RAG retrieval recall and grounding precision.")
    next_steps.append("Implement production telemetry using Prometheus and Grafana for monitoring token usage and tool call latencies.")
    next_steps.append("Explore advanced Model Context Protocol (MCP) server implementations with custom transport layers.")

    return {
        "summary": summary,
        "strengths": strengths[:4],
        "gaps": gaps[:3],
        "next": next_steps[:3]
    }

def process_interview_turn(payload: Dict[str, Any]) -> Dict[str, Any]:
    session_id = payload.get("sessionId")
    if not session_id:
        raise ValueError("Missing sessionId parameter.")

    session = sessions.get(session_id)

    if not session:
        candidate_data = payload.get("candidate")
        session = {
            "sessionId": session_id,
            "profile": analyze_candidate(candidate_data),
            "turns": [],
            "coveredDays": set(),
            "scores": []
        }
        sessions[session_id] = session

        q1 = select_next_question(session)
        welcome_message = f"Welcome to your AI Engineering Cohort Technical Interview, {session['profile']['name']}! I'm your AI Technical Evaluator.\n\nWe'll be discussing your key engineering decisions across the 31-day curriculum, covering Retrieval-Augmented Generation, Vector DBs, Prompt Engineering, Agentic AI, MCP, and Deployment.\n\nLet's begin with your first question:\n\n**[Day {q1['day']}: {q1['title']}]**\n{q1['primaryQuestion']}"

        session["turns"].append({
            "turnId": 1,
            "question": q1,
            "candidateMessage": None,
            "analysis": None
        })

        return {
            "reply": welcome_message,
            "done": False
        }

    # Process answer to previous question
    message = payload.get("message", "")
    current_turn_index = len(session["turns"]) - 1
    last_turn = session["turns"][current_turn_index]

    if last_turn and not last_turn.get("candidateMessage"):
        last_turn["candidateMessage"] = message
        eval_res = evaluate_response(message, last_turn["question"])
        last_turn["analysis"] = eval_res
        session["scores"].append(eval_res["score"])

    turn_count = len(session["turns"])
    distinct_days_count = len(session["coveredDays"])

    if turn_count >= 8 and distinct_days_count >= 4:
        feedback = generate_final_feedback(session)
        strengths_fmt = "\n".join([f"• {s}" for s in feedback["strengths"]])
        gaps_fmt = "\n".join([f"• {g}" for s in feedback["gaps"]])
        next_fmt = "\n".join([f"• {n}" for s in feedback["next"]])

        final_reply = f"Thank you for taking the time to complete this technical interview, {session['profile']['name']}! You've demonstrated great engagement across our 31-day AI Cohort curriculum.\n\nHere is your detailed performance review and engineering breakdown:\n\n**Overall Assessment**: {feedback['summary']}\n\n**Key Strengths**:\n{strengths_fmt}\n\n**Identified Growth Areas**:\n{gaps_fmt}\n\n**Recommended Next Steps**:\n{next_fmt}"

        return {
            "reply": final_reply,
            "done": True,
            "feedback": feedback
        }

    next_q = select_next_question(session)

    transition_phrase = "Thank you for sharing that detailed explanation."
    if last_turn and last_turn.get("analysis"):
        qual = last_turn["analysis"].get("quality")
        if qual == "EXCELLENT":
            transition_phrase = "Excellent technical breakdown! You clearly have a strong grasp of that architecture."
        elif qual == "NEEDS_DEPTH":
            transition_phrase = "Thanks for your input. Let's explore another core topic from your learning journey."

    next_question_text = f"{transition_phrase}\n\nNow let's move to **Question {turn_count + 1}**:\n\n**[Day {next_q['day']}: {next_q['title']}]**\n{next_q['primaryQuestion']}"

    session["turns"].append({
        "turnId": turn_count + 1,
        "question": next_q,
        "candidateMessage": None,
        "analysis": None
    })

    return {
        "reply": next_question_text,
        "done": False
    }
