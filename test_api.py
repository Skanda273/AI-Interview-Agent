"""
Automated API Compliance Verification Test Suite (Python)
"""

import json
import os
from interview_engine import process_interview_turn, candidates_data

def run_tests():
    print("=================================================")
    print("🧪 RUNNING PYTHON AI INTERVIEW AGENT TEST SUITE")
    print("=================================================")

    candidate = candidates_data["candidates"][0]
    print(f"Candidate: {candidate['member']['name']} ({candidate['member']['jobRole']})")

    session_id = "py-test-session-101"

    # Test 1: Init session
    print("\n[TEST 1] Initializing New Session...")
    req1 = {"sessionId": session_id, "candidate": candidate}
    res1 = process_interview_turn(req1)

    assert res1["done"] is False, "done should be False on turn 1"
    assert len(res1["reply"]) > 0, "reply must not be empty"
    print("✅ TEST 1 PASSED: Session initialized.")

    # Turns 2-8
    answers = [
        "In my capstone project, I built an end-to-end healthcare chatbot using FastAPI, ChromaDB for vector retrieval, and LangGraph multi-agent routing.",
        "We converted unstructured healthcare PDFs into 1536-dimensional embeddings using OpenAI embeddings and evaluated cosine similarity.",
        "Our hybrid retrieval engine used SQLite for structured plan lookup and ChromaDB for semantic search with reciprocal rank fusion.",
        "Our RAG system prompt explicitly instructed the LLM to rely strictly on retrieved context to prevent hallucinations.",
        "We defined function calling schemas using Pydantic models with strict field validation.",
        "We evaluated LoRA fine-tuning with rank r=16 and alpha=32 for domain terminology.",
        "Our FastAPI backend exposed a streaming endpoint using Server-Sent Events (SSE) and context memory persistence.",
        "We protected our endpoint against prompt injection attacks using input sanitization filters and guardrail rules."
    ]

    final_res = None
    for turn_idx, ans in enumerate(answers):
        print(f"\n[TEST Turn {turn_idx + 2}] Sending candidate response...")
        req = {"sessionId": session_id, "message": ans}
        res = process_interview_turn(req)
        if turn_idx == len(answers) - 1:
            final_res = res

    print("\n[TEST FINAL] Verifying Completion & Feedback Schema...")
    assert final_res["done"] is True, "done must be True"
    assert "feedback" in final_res, "feedback must be present"

    fb = final_res["feedback"]
    assert isinstance(fb["summary"], str) and len(fb["summary"]) > 0
    assert isinstance(fb["strengths"], list) and len(fb["strengths"]) > 0
    assert isinstance(fb["gaps"], list) and len(fb["gaps"]) > 0
    assert isinstance(fb["next"], list) and len(fb["next"]) > 0

    print("\n--- STRUCTURED FEEDBACK OUTPUT ---")
    print("Summary:", fb["summary"])
    print("Strengths:", fb["strengths"])
    print("Gaps:", fb["gaps"])
    print("Next Steps:", fb["next"])

    print("\n=================================================")
    print("🎉 ALL PYTHON API SPECIFICATION TESTS PASSED!")
    print("=================================================")

if __name__ == "__main__":
    run_tests()
