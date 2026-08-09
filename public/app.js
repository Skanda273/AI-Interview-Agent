/**
 * AI Technical Interview Agent - Frontend Application Logic
 */

let candidatesList = [];
let currentCandidate = null;
let currentSessionId = 'sess-' + Math.random().toString(36).substr(2, 7);
let interviewTurnCount = 0;
let coveredDaysSet = new Set();

let lastApiRequest = null;
let lastApiResponse = null;

// DOM Elements
const currentSessionIdEl = document.getElementById('currentSessionId');
const btnNewSession = document.getElementById('btnNewSession');
const candidateSelect = document.getElementById('candidateSelect');

const candAvatar = document.getElementById('candAvatar');
const candName = document.getElementById('candName');
const candRole = document.getElementById('candRole');
const candExp = document.getElementById('candExp');
const candEdu = document.getElementById('candEdu');
const candStatus = document.getElementById('candStatus');

const sigCommits = document.getElementById('sigCommits');
const sigMissions = document.getElementById('sigMissions');
const sigFirstTry = document.getElementById('sigFirstTry');

const masteredTags = document.getElementById('masteredTags');
const struggleTags = document.getElementById('struggleTags');
const skippedTags = document.getElementById('skippedTags');

const valTurns = document.getElementById('valTurns');
const valDays = document.getElementById('valDays');
const coveredDaysBadges = document.getElementById('coveredDaysBadges');
const phaseIndicator = document.getElementById('phaseIndicator');

const messagesContainer = document.getElementById('messagesContainer');
const btnStartInterview = document.getElementById('btnStartInterview');
const chatForm = document.getElementById('chatForm');
const candidateInput = document.getElementById('candidateInput');
const btnSubmitMsg = document.getElementById('btnSubmitMsg');
const btnSimulateResponse = document.getElementById('btnSimulateResponse');
const btnRunFullTest = document.getElementById('btnRunFullTest');

const jsonCode = document.getElementById('jsonCode');
const tabBtns = document.querySelectorAll('.tab-btn');

const scorecardBox = document.getElementById('scorecardBox');
const scoreSummary = document.getElementById('scoreSummary');
const scoreStrengths = document.getElementById('scoreStrengths');
const scoreGaps = document.getElementById('scoreGaps');
const scoreNext = document.getElementById('scoreNext');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  currentSessionIdEl.textContent = currentSessionId;
  fetchCandidates();

  btnNewSession.addEventListener('click', generateNewSession);
  candidateSelect.addEventListener('change', onCandidateSelect);
  btnStartInterview.addEventListener('click', startInterview);
  chatForm.addEventListener('submit', onSubmitAnswer);
  btnSimulateResponse.addEventListener('click', simulateCandidateResponse);
  btnRunFullTest.addEventListener('click', runFullAutomatedInterview);

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.getAttribute('data-tab');
      if (tab === 'req') {
        jsonCode.textContent = lastApiRequest ? JSON.stringify(lastApiRequest, null, 2) : '// No request sent yet';
      } else {
        jsonCode.textContent = lastApiResponse ? JSON.stringify(lastApiResponse, null, 2) : '// No response received yet';
      }
    });
  });
});

function generateNewSession() {
  currentSessionId = 'sess-' + Math.random().toString(36).substr(2, 7);
  currentSessionIdEl.textContent = currentSessionId;
  resetInterviewUI();
}

function resetInterviewUI() {
  interviewTurnCount = 0;
  coveredDaysSet.clear();
  messagesContainer.innerHTML = `
    <div class="system-notice">
      <i class="fa-solid fa-circle-info"></i>
      Session reset. Click <strong>"Start Interview"</strong> below to launch.
    </div>
  `;
  valTurns.textContent = '0 / 8';
  valDays.textContent = '0 / 4';
  coveredDaysBadges.innerHTML = '';
  phaseIndicator.textContent = 'Phase: WELCOME';
  scorecardBox.classList.add('hidden');
  btnStartInterview.classList.remove('hidden');
  chatForm.classList.add('hidden');
}

// Fetch candidate profiles
async function fetchCandidates() {
  try {
    const res = await fetch('/api/candidates');
    const data = await res.json();
    candidatesList = data.candidates || [];

    candidateSelect.innerHTML = '';
    candidatesList.forEach((cand, idx) => {
      const opt = document.createElement('option');
      opt.value = cand.member.id;
      opt.textContent = `${cand.member.name} (${cand.member.jobRole})`;
      candidateSelect.appendChild(opt);
    });

    if (candidatesList.length > 0) {
      renderCandidateCard(candidatesList[0]);
    }
  } catch (e) {
    console.error("Failed to load candidates:", e);
  }
}

function onCandidateSelect() {
  const selectedId = candidateSelect.value;
  const cand = candidatesList.find(c => c.member.id === selectedId);
  if (cand) {
    renderCandidateCard(cand);
    generateNewSession();
  }
}

function renderCandidateCard(cand) {
  currentCandidate = cand;
  const m = cand.member;
  const initials = m.name.split(' ').map(n => n[0]).join('');

  candAvatar.textContent = initials;
  candName.textContent = m.name;
  candRole.textContent = m.jobRole;
  candExp.textContent = `${m.yearsExperience} Years`;
  candEdu.textContent = m.education;
  candStatus.textContent = m.status;

  const sigs = cand.signals || {};
  sigCommits.textContent = sigs.commitDays || 0;
  sigMissions.textContent = sigs.missionsCompleted || 0;
  sigFirstTry.textContent = sigs.missionsFirstTry || 0;

  // Classify missions
  const mastered = [];
  const struggled = [];
  const skipped = [];

  (cand.missions || []).forEach(mission => {
    if (mission.skipped) {
      skipped.push(mission.day);
    } else if (mission.passed) {
      if (mission.attempts && mission.attempts >= 3) {
        struggled.push(mission.day);
      } else {
        mastered.push(mission.day);
      }
    } else {
      struggled.push(mission.day);
    }
  });

  masteredTags.innerHTML = mastered.slice(0, 6).map(d => `<span class="tag-badge success">Day ${d}</span>`).join('');
  struggleTags.innerHTML = struggled.length ? struggled.map(d => `<span class="tag-badge warning">Day ${d}</span>`).join('') : '<span class="text-muted" style="font-size:10px">None</span>';
  skippedTags.innerHTML = skipped.length ? skipped.map(d => `<span class="tag-badge muted">Day ${d}</span>`).join('') : '<span class="text-muted" style="font-size:10px">None</span>';
}

// Start Interview
async function startInterview() {
  if (!currentCandidate) return;

  const payload = {
    sessionId: currentSessionId,
    candidate: currentCandidate
  };

  lastApiRequest = payload;
  updateInspector();

  btnStartInterview.classList.add('hidden');
  messagesContainer.innerHTML = '';
  appendMessage('AI Interviewer', 'Connecting and initializing interview session...', 'ai');

  try {
    const res = await fetch('/api/interview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    lastApiResponse = data;
    updateInspector();

    // Clear initial connecting bubble
    messagesContainer.innerHTML = '';

    if (data.reply) {
      appendMessage('AI Technical Evaluator', data.reply, 'ai');
      interviewTurnCount = 1;
      updateRequirementsUI(31); // Day 31 initial question
      chatForm.classList.remove('hidden');
    }
  } catch (e) {
    appendMessage('System Error', 'Failed to reach API server endpoint.', 'ai');
  }
}

// Submit Candidate Answer
async function onSubmitAnswer(e) {
  if (e) e.preventDefault();
  const text = candidateInput.value.trim();
  if (!text) return;

  appendMessage(currentCandidate ? currentCandidate.member.name : 'Candidate', text, 'candidate');
  candidateInput.value = '';

  const payload = {
    sessionId: currentSessionId,
    message: text
  };

  lastApiRequest = payload;
  updateInspector();

  try {
    const res = await fetch('/api/interview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    lastApiResponse = data;
    updateInspector();

    if (data.reply) {
      appendMessage('AI Technical Evaluator', data.reply, 'ai');
      interviewTurnCount++;

      // Detect Day from reply text
      const dayMatch = data.reply.match(/Day (\d+):/);
      if (dayMatch && dayMatch[1]) {
        updateRequirementsUI(parseInt(dayMatch[1]));
      } else {
        updateRequirementsUI();
      }

      if (data.done) {
        chatForm.classList.add('hidden');
        if (data.feedback) {
          renderScorecard(data.feedback);
        }
      }
    }
  } catch (err) {
    appendMessage('System Error', 'Error sending candidate message.', 'ai');
  }
}

function updateRequirementsUI(day) {
  if (day) {
    coveredDaysSet.add(day);
  }

  valTurns.textContent = `${interviewTurnCount} / 8`;
  valDays.textContent = `${coveredDaysSet.size} / 4`;

  // Render Day chips
  coveredDaysBadges.innerHTML = Array.from(coveredDaysSet)
    .sort((a, b) => a - b)
    .map(d => `<span class="day-chip">Day ${d}</span>`)
    .join('');

  // Phase
  if (interviewTurnCount <= 2) {
    phaseIndicator.textContent = 'Phase 1: Welcome & Architecture';
  } else if (interviewTurnCount <= 4) {
    phaseIndicator.textContent = 'Phase 2: RAG & Vector Deep-Dive';
  } else if (interviewTurnCount <= 6) {
    phaseIndicator.textContent = 'Phase 3: Agentic AI & MCP Protocols';
  } else if (interviewTurnCount <= 7) {
    phaseIndicator.textContent = 'Phase 4: Targeted Weak-Area Probing';
  } else {
    phaseIndicator.textContent = 'Phase 5: Final Evaluation & Synthesis';
  }
}

function appendMessage(sender, text, type) {
  const div = document.createElement('div');
  div.className = `msg-bubble ${type}`;
  div.innerHTML = `<strong>${sender}</strong>\n\n${formatMarkdown(text)}`;
  messagesContainer.appendChild(div);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function formatMarkdown(str) {
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function updateInspector() {
  const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
  if (activeTab === 'req') {
    jsonCode.textContent = lastApiRequest ? JSON.stringify(lastApiRequest, null, 2) : '// No request';
  } else {
    jsonCode.textContent = lastApiResponse ? JSON.stringify(lastApiResponse, null, 2) : '// No response';
  }
}

function renderScorecard(feedback) {
  scorecardBox.classList.remove('hidden');
  scoreSummary.textContent = feedback.summary || 'Completed technical interview.';

  scoreStrengths.innerHTML = (feedback.strengths || []).map(s => `<li>${s}</li>`).join('');
  scoreGaps.innerHTML = (feedback.gaps || []).map(g => `<li>${g}</li>`).join('');
  scoreNext.innerHTML = (feedback.next || []).map(n => `<li>${n}</li>`).join('');

  scorecardBox.scrollIntoView({ behavior: 'smooth' });
}

// Simulation helpers for testing ease
function simulateCandidateResponse() {
  const responses = [
    "In our architecture, we converted chunks into 1536-dimensional embeddings. Cosine similarity proved far superior to Euclidean distance because it measures directional alignment rather than magnitude, which handles varying sentence lengths cleanly without length-bias distortion.",
    "We chose local ChromaDB for development because of its low latency and zero-cloud dependency, but evaluated Pinecone for production due to its managed HNSW vector indexing and fast metadata filtering on healthcare plan tags.",
    "Our hybrid query router used standard regex and keyword heuristics to route structured claims queries to SQLite, while forwarding open-ended medical policy questions to ChromaDB semantic vector search. Results were deduplicated using reciprocal rank fusion.",
    "To eliminate hallucinations, our RAG system prompt strictly instructed the LLM: 'Answer the user query ONLY using the provided retrieved context snippets below. If the answer is not present, respond with: Information not available.' We verified this using few-shot prompt examples.",
    "We defined tool schemas with Pydantic BaseModel to enforce strict type checking on parameters like claim_id (UUID) and patient_dob (YYYY-MM-DD). If an LLM generated malformed arguments, Pydantic raised validation errors which triggered automatic retry prompts.",
    "We evaluated QLoRA fine-tuning with rank r=16 and alpha=32 on 4-bit quantized base models. While fine-tuning improved domain vocabulary and tone consistency, RAG remained essential for up-to-date policy lookup.",
    "Our FastAPI backend exposed a /chat endpoint running an async event loop. We implemented sliding-window memory persistence in SQLite to keep token usage within the LLM context window limits.",
    "For multi-agent workflows, we built a LangGraph router agent that delegated user queries to specialized Sub-Agents (Claims Specialist vs Coverage Specialist). State was maintained in a global graph state object."
  ];

  const randomAns = responses[interviewTurnCount % responses.length];
  candidateInput.value = randomAns;
}

async function runFullAutomatedInterview() {
  generateNewSession();
  await startInterview();

  for (let i = 1; i <= 8; i++) {
    await new Promise(resolve => setTimeout(resolve, 600));
    simulateCandidateResponse();
    await onSubmitAnswer();
  }
}
