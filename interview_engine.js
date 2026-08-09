/**
 * AI Interview Agent Engine
 * Enterprise AI Engineering Cohort (31-Day Curriculum)
 */

const fs = require('fs');
const path = require('path');

// Load curriculum and candidates data
const curriculumPath = path.join(__dirname, 'curriculum.json');
const candidatesPath = path.join(__dirname, 'candidates.json');

let curriculumData = null;
let candidatesData = null;

try {
  if (fs.existsSync(curriculumPath)) {
    curriculumData = JSON.parse(fs.readFileSync(curriculumPath, 'utf8'));
  }
  if (fs.existsSync(candidatesPath)) {
    candidatesData = JSON.parse(fs.readFileSync(candidatesPath, 'utf8'));
  }
} catch (e) {
  console.error("Error loading JSON data:", e);
}

/**
 * Question Bank mapped across the 31-day curriculum
 */
const QUESTION_BANK = {
  // Day 7: Embeddings Explained
  7: {
    day: 7,
    module: "Embeddings & Vector Search",
    title: "Embeddings Explained",
    primaryQuestion: "In Day 7, you explored text embeddings and vector spaces. Can you explain how you converted your unstructured healthcare knowledge base into vector embeddings, and how cosine similarity differs from Euclidean distance when measuring document relevance?",
    followUps: [
      "How did you choose between Sentence Transformers and OpenAI Embeddings for vector dimensions and performance?",
      "When visualizing embedding clusters with PCA or t-SNE, what patterns indicated that healthcare concepts were clustering properly?"
    ],
    keywords: ["embedding", "vector", "cosine", "distance", "dimension", "similarity", "sentence transformer", "openai", "pca", "t-sne"],
    idealConcepts: "Understands vector representations, metric choices (cosine vs L2 distance), and dimensionality reduction."
  },

  // Day 8: Vector Databases Overview
  8: {
    day: 8,
    module: "Embeddings & Vector Search",
    title: "Vector Databases Overview",
    primaryQuestion: "Day 8 focused on Vector Databases. What key trade-offs did you evaluate when comparing local ChromaDB against a managed cloud provider like Pinecone for indexing healthcare knowledge chunks?",
    followUps: [
      "How did metadata indexing impact query performance when filtering documents by plan type or source?",
      "What indexing algorithms (like HNSW or IVF) were used behind the scenes to optimize search latency?"
    ],
    keywords: ["chroma", "chromadb", "pinecone", "metadata", "hnsw", "index", "latency", "vector database", "filter"],
    idealConcepts: "Understands vector database storage engines, metadata filtering, indexing strategies, and local vs cloud trade-offs."
  },

  // Day 10: Retrieval & Matching Engine
  10: {
    day: 10,
    module: "Embeddings & Vector Search",
    title: "Retrieval & Matching Engine",
    primaryQuestion: "In Day 10, you built a hybrid Retrieval Engine. How did your query router determine whether to execute a structured SQL query against SQLite versus semantic search in ChromaDB?",
    followUps: [
      "How did you merge, normalize, and deduplicate search results returned from both SQL and vector search sources?",
      "What strategies did you implement to prevent false positives when retrieval confidence scores were low?"
    ],
    keywords: ["query router", "hybrid", "sql", "sqlite", "deduplicate", "merge", "semantic", "ranking", "confidence"],
    idealConcepts: "Understands query routing architecture, hybrid retrieval merging, score normalization, and deduplication."
  },

  // Day 12: Prompt Engineering Fundamentals
  12: {
    day: 12,
    module: "LLM Core, Prompting & Fine-Tuning",
    title: "Prompt Engineering Fundamentals",
    primaryQuestion: "During Day 12, you designed production system prompts. How did you structure your RAG system prompt to strictly ground LLM answers within retrieved context and prevent hallucinations?",
    followUps: [
      "Can you give an example of how few-shot prompting improved tone consistency or output compliance in your prompt tests?",
      "How did you handle user queries where the retrieved context did not contain sufficient information to answer?"
    ],
    keywords: ["grounding", "system prompt", "hallucination", "few-shot", "zero-shot", "chain of thought", "context", "instruction"],
    idealConcepts: "Understands prompt formatting, grounding constraints, few-shot examples, and fail-safe fallback prompts."
  },

  // Day 13: Function Calling & Structured Outputs
  13: {
    day: 13,
    module: "LLM Core, Prompting & Fine-Tuning",
    title: "Advanced Prompting: Function Calling & Structured Outputs",
    primaryQuestion: "Day 13 covered Function Calling and Structured Outputs. How did you define tool schemas with Pydantic, and how did your backend parse and validate structured LLM tool arguments?",
    followUps: [
      "What safety measures did you put in place to handle invalid or malformed arguments returned by the LLM during function calling?",
      "How did you log tool execution steps for auditing and debugging?"
    ],
    keywords: ["function calling", "pydantic", "schema", "tool", "validation", "json", "arguments", "parsing"],
    idealConcepts: "Understands OpenAPI tool specifications, Pydantic schema validation, and error recovery in tool calling."
  },

  // Day 14/15: Fine-Tuning: Concepts & LoRA/QLoRA
  15: {
    day: 15,
    module: "LLM Core, Prompting & Fine-Tuning",
    title: "Fine-Tuning: Hands-On with LoRA & QLoRA",
    primaryQuestion: "In Days 14 & 15, you explored model fine-tuning with LoRA and QLoRA. What criteria helped you decide whether a problem required PEFT fine-tuning vs retrieval-augmented generation (RAG)?",
    followUps: [
      "How did target rank (r) and alpha parameter choices in LoRA affect training memory requirements and model performance?",
      "How did you prepare and validate your training dataset to avoid catastrophic forgetting?"
    ],
    keywords: ["lora", "qlora", "peft", "fine-tuning", "rank", "alpha", "dataset", "catastrophic forgetting", "rag vs fine-tuning"],
    idealConcepts: "Understands parameter-efficient fine-tuning (PEFT), quantization, hyperparameter selection, and dataset curation."
  },

  // Day 16: Chatbot Backend & API Integration
  16: {
    day: 16,
    module: "Chatbot Application Build",
    title: "Chatbot Backend & API Integration",
    primaryQuestion: "Day 16 involved building the core FastAPI backend. How did you architect the `/chat` endpoint to orchestrate retrieval, LLM generation, and conversation state concurrently?",
    followUps: [
      "How did you implement error handling when external LLM APIs experienced rate limits or timeouts?",
      "How was session identification managed across multiple asynchronous HTTP requests?"
    ],
    keywords: ["fastapi", "endpoint", "chat", "async", "session", "orchestration", "error handling", "rate limit"],
    idealConcepts: "Understands async API design, session state tracking, error handling, and modular service architecture."
  },

  // Day 18: Full-Stack Integration & Streaming Responses
  18: {
    day: 18,
    module: "Chatbot Application Build",
    title: "Full-Stack Integration & Streaming Responses",
    primaryQuestion: "Day 18 focused on Streaming Responses. How did you implement Server-Sent Events (SSE) or FastAPI StreamingResponse to stream tokens to the frontend in real time?",
    followUps: [
      "How did you handle client disconnects during active token streaming?",
      "What UI state management strategy kept the interface fluid while processing incremental tokens?"
    ],
    keywords: ["streaming", "sse", "server-sent events", "streamingresponse", "tokens", "chunks", "async generator", "real-time"],
    idealConcepts: "Understands token streaming, SSE protocol, async generators, and frontend reactive state handling."
  },

  // Day 20: Conversation Memory & Context Management
  20: {
    day: 20,
    module: "Chatbot Application Build",
    title: "Conversation Memory & Context Management",
    primaryQuestion: "In Day 20, you implemented Conversation Memory. How did you manage context window token limits as conversations grew longer without losing essential history?",
    followUps: [
      "Did you implement rolling-window truncation or dynamic conversation summarization? What were the trade-offs?",
      "How did you persist session state across server restarts?"
    ],
    keywords: ["memory", "context window", "tokens", "truncation", "summarization", "sliding window", "persisting", "sqlite"],
    idealConcepts: "Understands context window limits, token budget optimization, conversation summarization, and state persistence."
  },

  // Day 22: Multi-Agent Orchestration
  22: {
    day: 22,
    module: "Agentic AI & MCP",
    title: "Multi-Agent Orchestration",
    primaryQuestion: "Day 22 introduced Multi-Agent Orchestration using tools like LangGraph or CrewAI. How did you design your routing agent to delegate tasks across specialized sub-agents?",
    followUps: [
      "How did sub-agents communicate state back to the orchestrator to prevent infinite reasoning loops?",
      "When evaluating single-agent ReAct vs multi-agent frameworks, where did multi-agent systems demonstrate clear advantages?"
    ],
    keywords: ["multi-agent", "orchestration", "crewai", "langgraph", "router", "sub-agent", "delegation", "state graph", "react"],
    idealConcepts: "Understands agent routing, state graph transitions, task delegation, and multi-agent coordination."
  },

  // Day 23: Model Context Protocol (MCP)
  23: {
    day: 23,
    module: "Agentic AI & MCP",
    title: "Model Context Protocol (MCP)",
    primaryQuestion: "In Day 23, you built an MCP server. What is the fundamental architecture of the Model Context Protocol, and how did exposing your tools over MCP simplify client integration?",
    followUps: [
      "How did your MCP server format tool parameters and return structured JSON-RPC responses?",
      "What security checks were necessary when granting MCP clients access to internal system resources?"
    ],
    keywords: ["mcp", "model context protocol", "mcp server", "json-rpc", "tool", "standardized", "client", "context"],
    idealConcepts: "Understands MCP protocol specs, JSON-RPC communication, standardized tool exposure, and client-server boundaries."
  },

  // Day 27: Security, Privacy & Guardrails
  27: {
    day: 27,
    module: "Evaluation, Security & Deployment",
    title: "Security, Privacy & Guardrails",
    primaryQuestion: "Day 27 covered Security & Guardrails. How did you protect your enterprise AI application against prompt injection attacks, jailbreaks, and sensitive PII data leaks?",
    followUps: [
      "Did you use input sanitization rules, guardrail models (like Llama Guard), or regex validators?",
      "How did you handle adversarial prompts designed to override system instructions?"
    ],
    keywords: ["security", "guardrails", "prompt injection", "jailbreak", "pii", "sanitization", "input validation", "llama guard"],
    idealConcepts: "Understands prompt injection vectors, input/output guardrails, privacy protection, and sanitization pipelines."
  },

  // Day 28: Docker & Kubernetes Deployment
  28: {
    day: 28,
    module: "Evaluation, Security & Deployment",
    title: "Docker & Kubernetes Deployment",
    primaryQuestion: "Day 28 focused on Containerization & Kubernetes. How did you containerize your FastAPI backend and configure Kubernetes deployment manifests, health probes, and ingress rules?",
    followUps: [
      "How did you manage environment variables and secrets (like API keys) in your Kubernetes cluster?",
      "What liveness and readiness probe endpoints were exposed to guarantee zero-downtime rolling updates?"
    ],
    keywords: ["docker", "kubernetes", "k8s", "container", "manifest", "probe", "ingress", "secrets", "environment variables"],
    idealConcepts: "Understands Docker containerization, K8s deployments, secret management, and liveness/readiness health probes."
  },

  // Day 29: Monitoring, Logging & Observability
  29: {
    day: 29,
    module: "Production & Capstone",
    title: "Monitoring, Logging & Observability",
    primaryQuestion: "In Day 29, you set up Observability with Prometheus & Grafana. What key metrics did you track to monitor LLM latency, token cost, and tool call error rates in production?",
    followUps: [
      "How did structured logging help trace a user request through retrieval, agent tool execution, and LLM output?",
      "What threshold alerts did you configure to detect abnormal latency or failure spikes?"
    ],
    keywords: ["monitoring", "prometheus", "grafana", "observability", "metrics", "latency", "logging", "tracing", "alerts"],
    idealConcepts: "Understands production observability, structured logging, latency tracking, and metric dashboards."
  },

  // Day 31: Capstone Project & Final Demo
  31: {
    day: 31,
    module: "Production & Capstone",
    title: "Capstone Project & Final Demo",
    primaryQuestion: "Day 31 was your Capstone Project. Looking back at your full architectural pipeline—from ingestion and vector retrieval to MCP agents and deployment—what was your biggest engineering decision and why?",
    followUps: [
      "If you had to refactor one component for 10x user scale, which component would you redesign first?",
      "How did your end-to-end evaluation metrics demonstrate that your chatbot was production-ready?"
    ],
    keywords: ["capstone", "architecture", "trade-offs", "decision", "scalability", "production", "evaluation", "end-to-end"],
    idealConcepts: "Demonstrates high-level system architecture vision, trade-off analysis, and production engineering maturity."
  }
};

/**
 * Session storage in memory
 */
const sessions = new Map();

/**
 * Helper to analyze candidate profile data
 */
function analyzeCandidate(candidateObj) {
  if (!candidateObj) {
    return {
      name: "Candidate",
      role: "AI Developer",
      yearsExp: 2,
      struggleDays: [12, 22],
      passedDays: [7, 8, 10, 16, 23, 31],
      skippedDays: [28],
      signalSummary: "Moderate experience with good completion."
    };
  }

  const member = candidateObj.member || {};
  const missions = candidateObj.missions || [];
  const signals = candidateObj.signals || {};

  const struggleDays = [];
  const passedDays = [];
  const skippedDays = [];

  missions.forEach(m => {
    if (m.skipped) {
      skippedDays.push(m.day);
    } else if (m.passed) {
      passedDays.push(m.day);
      if (m.attempts && m.attempts >= 3) {
        struggleDays.push(m.day);
      }
    } else if (m.passed === false) {
      struggleDays.push(m.day);
    }
  });

  return {
    id: member.id || "CAND-UNK",
    name: member.name || "Candidate",
    role: member.jobRole || "Software Engineer",
    yearsExp: member.yearsExperience || 0,
    education: member.education || "Technical Degree",
    struggleDays,
    passedDays,
    skippedDays,
    signals
  };
}

/**
 * Generate Adaptive Question Flow
 */
function selectNextQuestion(session) {
  const { profile, coveredDays, turns } = session;
  const turnCount = turns.length + 1; // 1-indexed

  // Ensure minimum 4 different days across 8 questions
  // Candidate's curriculum days available:
  const candidatePassed = profile.passedDays || [];
  const candidateStruggles = profile.struggleDays || [];
  const candidateSkipped = profile.skippedDays || [];

  // Priorities for day selection:
  // 1. Capstone/Overview for Turn 1 (Day 31 or Day 3)
  // 2. High-value core technical days: 7, 8, 10, 12, 13, 15, 16, 18, 20, 22, 23, 27, 28, 29, 31

  const availableDays = Object.keys(QUESTION_BANK).map(Number);
  const unaskedDays = availableDays.filter(d => !coveredDays.has(d));

  let selectedDay = null;

  if (turnCount === 1) {
    // Welcome question: start with Capstone (Day 31) or Day 10/16
    selectedDay = unaskedDays.includes(31) ? 31 : (unaskedDays.includes(10) ? 10 : unaskedDays[0]);
  } else if (turnCount === 2) {
    // Foundations (Day 7 or Day 8)
    selectedDay = unaskedDays.find(d => [7, 8].includes(d)) || unaskedDays[0];
  } else if (turnCount === 3) {
    // Retrieval / Matching Engine (Day 10) or Prompting (Day 12)
    selectedDay = unaskedDays.find(d => [10, 12].includes(d)) || unaskedDays[0];
  } else if (turnCount === 4) {
    // Function Calling (Day 13) or Fine-Tuning (Day 15)
    selectedDay = unaskedDays.find(d => [13, 15].includes(d)) || unaskedDays[0];
  } else if (turnCount === 5) {
    // Chatbot Backend / Streaming (Day 16 or 18 or 20)
    selectedDay = unaskedDays.find(d => [16, 18, 20].includes(d)) || unaskedDays[0];
  } else if (turnCount === 6) {
    // Agentic Systems (Day 22) or MCP (Day 23)
    selectedDay = unaskedDays.find(d => [22, 23].includes(d)) || unaskedDays[0];
  } else if (turnCount === 7) {
    // Security / Guardrails (Day 27) or Docker/K8s (Day 28)
    // Prefer candidate struggle or skipped day if available to test growth!
    const struggleUnasked = candidateStruggles.find(d => unaskedDays.includes(d));
    const skippedUnasked = candidateSkipped.find(d => unaskedDays.includes(d));

    selectedDay = struggleUnasked || skippedUnasked || unaskedDays.find(d => [27, 28, 29].includes(d)) || unaskedDays[0];
  } else {
    // Turn 8+: Production / Monitoring (Day 29) or remaining unasked
    selectedDay = unaskedDays[0] || 31;
  }

  // Fallback if null
  if (!selectedDay || !QUESTION_BANK[selectedDay]) {
    selectedDay = availableDays[(turnCount - 1) % availableDays.length];
  }

  coveredDays.add(selectedDay);
  return QUESTION_BANK[selectedDay];
}

/**
 * Evaluate Candidate Response Quality & Extract Feedback Signals
 */
function evaluateResponse(candidateMsg, questionObj) {
  if (!candidateMsg || candidateMsg.trim().length < 10) {
    return {
      quality: "BRIEF",
      score: 4,
      feedbackNote: "Response was brief or generic.",
      matchedKeywords: []
    };
  }

  const text = candidateMsg.toLowerCase();
  const matched = (questionObj.keywords || []).filter(kw => text.includes(kw.toLowerCase()));
  const matchRatio = matched.length / Math.max((questionObj.keywords || []).length, 1);

  let quality = "SATISFACTORY";
  let score = 7;

  if (matched.length >= 3 || candidateMsg.length > 200) {
    quality = "EXCELLENT";
    score = 9;
  } else if (matched.length === 0 && candidateMsg.length < 50) {
    quality = "NEEDS_DEPTH";
    score = 5;
  }

  return {
    quality,
    score,
    feedbackNote: `Covered ${matched.length} key technical terms for Day ${questionObj.day}.`,
    matchedKeywords: matched
  };
}

/**
 * Main Controller Function: Process Session Turn
 */
function processInterviewTurn(payload) {
  const { sessionId, candidate, message } = payload;

  if (!sessionId) {
    throw new Error("Missing sessionId parameter.");
  }

  let session = sessions.get(sessionId);

  // -------------------------------------------------------------
  // Case 1: Start New Interview Session
  // -------------------------------------------------------------
  if (!session) {
    if (!candidate) {
      // Create default session if candidate missing
      session = {
        sessionId,
        profile: analyzeCandidate(null),
        turns: [],
        coveredDays: new Set(),
        scores: [],
        startedAt: new Date().toISOString()
      };
    } else {
      session = {
        sessionId,
        profile: analyzeCandidate(candidate),
        turns: [],
        coveredDays: new Set(),
        scores: [],
        startedAt: new Date().toISOString()
      };
    }

    sessions.set(sessionId, session);

    // Pick first question
    const q1 = selectNextQuestion(session);

    const welcomeMessage = `Welcome to your AI Engineering Cohort Technical Interview, ${session.profile.name}! I'm your AI Technical Evaluator.

We'll be discussing your key engineering decisions across the 31-day curriculum, covering Retrieval-Augmented Generation, Vector DBs, Prompt Engineering, Agentic AI, MCP, and Deployment.

Let's begin with your first question:

**[Day ${q1.day}: ${q1.title}]**
${q1.primaryQuestion}`;

    session.turns.push({
      turnId: 1,
      question: q1,
      candidateMessage: null,
      analysis: null
    });

    return {
      reply: welcomeMessage,
      done: false
    };
  }

  // -------------------------------------------------------------
  // Case 2: Process Continuation Turn
  // -------------------------------------------------------------
  const currentTurnIndex = session.turns.length - 1;
  const lastTurn = session.turns[currentTurnIndex];

  if (lastTurn && !lastTurn.candidateMessage) {
    lastTurn.candidateMessage = message;
    const evalResult = evaluateResponse(message, lastTurn.question);
    lastTurn.analysis = evalResult;
    session.scores.push(evalResult.score);
  }

  const turnCount = session.turns.length;

  // Check if minimum questions (8) and day coverage (>=4) reached
  const distinctDaysCount = session.coveredDays.size;

  // If candidate completed 8 or more turns and covered at least 4 distinct days:
  if (turnCount >= 8 && distinctDaysCount >= 4) {
    // Generate structured final feedback
    const feedback = generateFinalFeedback(session);

    const finalReply = `Thank you for taking the time to complete this technical interview, ${session.profile.name}! You've demonstrated great engagement across our 31-day AI Cohort curriculum.

Here is your detailed performance review and engineering breakdown:

**Overall Assessment**: ${feedback.summary}

**Key Strengths**:
${feedback.strengths.map(s => `• ${s}`).join('\n')}

**Identified Growth Areas**:
${feedback.gaps.map(g => `• ${g}`).join('\n')}

**Recommended Next Steps**:
${feedback.next.map(n => `• ${n}`).join('\n')}`;

    return {
      reply: finalReply,
      done: true,
      feedback: feedback
    };
  }

  // Pick Next Question
  const nextQ = selectNextQuestion(session);

  // Formulate dynamic transition or follow-up response
  let transitionPhrase = "Thank you for sharing that detailed explanation.";
  if (lastTurn && lastTurn.analysis) {
    if (lastTurn.analysis.quality === "EXCELLENT") {
      transitionPhrase = "Excellent technical breakdown! You clearly have a strong grasp of that architecture.";
    } else if (lastTurn.analysis.quality === "NEEDS_DEPTH") {
      transitionPhrase = "Thanks for your input. Let's explore another core topic from your learning journey.";
    }
  }

  const nextQuestionText = `${transitionPhrase}

Now let's move to **Question ${turnCount + 1}**:

**[Day ${nextQ.day}: ${nextQ.title}]**
${nextQ.primaryQuestion}`;

  session.turns.push({
    turnId: turnCount + 1,
    question: nextQ,
    candidateMessage: null,
    analysis: null
  });

  return {
    reply: nextQuestionText,
    done: false
  };
}

/**
 * Structured Feedback Generator
 */
function generateFinalFeedback(session) {
  const profile = session.profile;
  const scores = session.scores || [];
  const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : 7.5;
  const daysCoveredArray = Array.from(session.coveredDays).sort((a, b) => a - b);

  let summary = `Candidate ${profile.name} (${profile.role}, ${profile.yearsExp} yrs exp) completed a comprehensive ${session.turns.length}-turn interview covering Days ${daysCoveredArray.join(', ')} of the AI Cohort. Demonstrated an overall technical proficiency score of ${avgScore}/10 with strong conceptual awareness across key AI engineering modules.`;

  const strengths = [];
  const gaps = [];
  const next = [];

  // Analyze turns for strengths & gaps
  session.turns.forEach(t => {
    if (t.question && t.analysis) {
      if (t.analysis.score >= 8) {
        strengths.push(`Strong mastery of Day ${t.question.day} (${t.question.title}): articulate explanation of ${t.question.keywords.slice(0, 3).join(', ')}.`);
      } else if (t.analysis.score <= 6) {
        gaps.push(`Further depth recommended for Day ${t.question.day} (${t.question.title}), specifically on trade-offs and error recovery.`);
      }
    }
  });

  // Default strengths if empty
  if (strengths.length === 0) {
    strengths.push(`Solid foundational understanding of RAG pipeline architecture and vector search concepts.`);
    strengths.push(`Good familiarity with Python FastAPI service endpoints and LLM integration.`);
    strengths.push(`Active participation in multi-turn technical discussion across ${daysCoveredArray.length} curriculum days.`);
  }

  // Profile-specific signals
  if (profile.struggleDays && profile.struggleDays.length > 0) {
    gaps.push(`Recorded multiple attempts during cohort missions on Days ${profile.struggleDays.join(', ')}. Continued practical exercises are recommended here.`);
  }

  if (profile.skippedDays && profile.skippedDays.length > 0) {
    gaps.push(`Skipped cohort missions for Days ${profile.skippedDays.join(', ')}. Complete these hands-on labs to round out production engineering skills.`);
  }

  if (gaps.length === 0) {
    gaps.push(`Could further refine low-level GPU memory optimization strategies when deploying large open-source LLMs.`);
  }

  // Actionable next steps
  next.push(`Build a dedicated benchmark test suite to continuously measure RAG retrieval recall and grounding precision.`);
  next.push(`Implement production telemetry using Prometheus and Grafana for monitoring token usage and tool call latencies.`);
  next.push(`Explore advanced Model Context Protocol (MCP) server implementations with custom transport layers.`);

  return {
    summary: summary,
    strengths: strengths.slice(0, 4),
    gaps: gaps.slice(0, 3),
    next: next.slice(0, 3)
  };
}

module.exports = {
  processInterviewTurn,
  analyzeCandidate,
  sessions,
  QUESTION_BANK
};
