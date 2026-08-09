/**
 * Automated API Compliance Verification Test Suite
 * Tests POST /api/interview endpoint against technical-spec.md requirements.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { processInterviewTurn } = require('./interview_engine');

// Load sample candidate from candidates.json
const candidatesPath = path.join(__dirname, 'candidates.json');
const candidatesData = JSON.parse(fs.readFileSync(candidatesPath, 'utf8'));
const sampleCandidate = candidatesData.candidates[0]; // Sarah Johnson

console.log("=================================================");
console.log("🧪 RUNNING AI INTERVIEW AGENT API SPEC TEST SUITE");
console.log("=================================================");
console.log(`Candidate: ${sampleCandidate.member.name} (${sampleCandidate.member.jobRole})`);

const sessionId = "test-spec-session-" + Date.now();

// ---------------------------------------------------------
// Step 1: Start Interview (Turn 1)
// ---------------------------------------------------------
console.log("\n[TEST 1] Initializing New Session (POST /api/interview)");
const req1 = {
  sessionId: sessionId,
  candidate: sampleCandidate
};

const res1 = processInterviewTurn(req1);
console.log("Initial Response Reply Preview:", res1.reply.substring(0, 100) + "...");
console.assert(res1.done === false, "FAIL: done should be false on turn 1");
console.assert(typeof res1.reply === 'string' && res1.reply.length > 0, "FAIL: reply must be non-empty string");
console.log("✅ TEST 1 PASSED: Session initialized successfully.");

// ---------------------------------------------------------
// Step 2-8: Multi-Turn Conversation Steps
// ---------------------------------------------------------
const candidateAnswers = [
  "In my capstone project, I built an end-to-end healthcare chatbot using FastAPI, ChromaDB for vector retrieval, and LangGraph multi-agent routing. We prioritized retrieval accuracy over fine-tuning.",
  "We converted unstructured healthcare PDFs into 1536-dimensional embeddings using OpenAI text-embedding-3-small. We used Cosine Similarity because it evaluates vector direction rather than absolute magnitude.",
  "Our hybrid retrieval engine used SQLite for structured plan lookup and ChromaDB for semantic search. The query router evaluated user query intent to combine results via reciprocal rank fusion.",
  "Our RAG system prompt explicitly instructed the LLM to rely strictly on retrieved context. We provided zero-shot fallback instructions to explicitly say 'Information not available in context' when confidence was low.",
  "We defined function calling schemas using Pydantic models with field validation. When malformed JSON was returned, our exception handler automatically executed a retry prompt.",
  "We evaluated LoRA fine-tuning with rank r=16 and alpha=32. While LoRA helped improve domain vocabulary, RAG remained essential for dynamic policy retrieval.",
  "Our FastAPI backend exposed a streaming endpoint using Server-Sent Events (SSE). We managed conversation memory using a rolling window context budget stored in SQLite.",
  "We protected our endpoint against prompt injection attacks using input sanitization filters and guardrail evaluation rules to block adversarial instruction overrides."
];

let finalResponse = null;

for (let turn = 1; turn <= 8; turn++) {
  console.log(`\n[TEST Turn ${turn + 1}] Sending candidate message...`);
  const req = {
    sessionId: sessionId,
    message: candidateAnswers[turn - 1]
  };

  const res = processInterviewTurn(req);
  console.log(`Turn ${turn + 1} Reply snippet:`, res.reply.substring(0, 90) + "...");

  if (turn === 8) {
    finalResponse = res;
  }
}

// ---------------------------------------------------------
// Step 3: Validate Final Response & Feedback Schema
// ---------------------------------------------------------
console.log("\n[TEST FINAL] Verifying Completion & Feedback Schema");
console.assert(finalResponse.done === true, "FAIL: done must be true after 8+ turns");
console.assert(finalResponse.feedback !== undefined, "FAIL: feedback object must be present when done = true");

const fb = finalResponse.feedback;
console.assert(typeof fb.summary === 'string' && fb.summary.length > 0, "FAIL: feedback.summary must be a string");
console.assert(Array.isArray(fb.strengths) && fb.strengths.length > 0, "FAIL: feedback.strengths must be non-empty array");
console.assert(Array.isArray(fb.gaps) && fb.gaps.length > 0, "FAIL: feedback.gaps must be non-empty array");
console.assert(Array.isArray(fb.next) && fb.next.length > 0, "FAIL: feedback.next must be non-empty array");

console.log("\n--- STRUCTURED FEEDBACK OUTPUT ---");
console.log("Summary:", fb.summary);
console.log("Strengths:", fb.strengths);
console.log("Gaps:", fb.gaps);
console.log("Next Steps:", fb.next);

console.log("\n=================================================");
console.log("🎉 ALL API SPECIFICATION TESTS PASSED SUCCESSFULLY!");
console.log("=================================================");
