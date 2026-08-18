const learners = [
  { id: 'an', name: 'An', signal: 'No login for 8 days', detail: 'One missed deadline; quiz score declining', severity: 'High', score: 88 },
  { id: 'binh', name: 'Binh', signal: 'Messages regularly', detail: 'Quiz score low; asks for help directly', severity: 'Medium', score: 68 },
  { id: 'chi', name: 'Chi', signal: 'Watching less content', detail: 'No missed deadline; quiz score stable', severity: 'Low', score: 32 },
  { id: 'duy', name: 'Duy', signal: 'No group interaction for 14 days', detail: 'No quiz attempt; activity declining', severity: 'High', score: 82 },
  { id: 'ha', name: 'Ha', signal: 'Two missed deadlines', detail: 'Activity dropped sharply; no self-report', severity: 'High', score: 91 }
];

const selfReports = [
  { learner: 'Binh', title: 'I cannot keep up with the current lesson', source: 'Learner self-report', signal: 'Quiz score low; two unanswered questions', confidence: 'High' },
  { learner: 'An', title: 'I am unsure which assignment to start', source: 'Learner self-report', signal: 'No login for 8 days; one missed deadline', confidence: 'Medium' },
  { learner: 'Chi', title: 'I may need a little more time this week', source: 'Learner self-report', signal: 'Stable quiz score; no missed deadline', confidence: 'Low' }
];

let mode = 'a';
let selectedLearner = 'an';
let selectedReport = 0;
let accepted = new Set();
let dismissed = new Set();
let queue = ['ha', 'an', 'duy', 'binh', 'chi'];

const prototypeRoot = document.querySelector('#prototype');
const statusText = document.querySelector('#statusText');

function learnerById(id) { return learners.find((learner) => learner.id === id); }
function severityClass(severity) { return severity === 'High' ? 'red' : severity === 'Medium' ? 'amber' : ''; }
function learnerRow(learner, selected = false) {
  return `<button class="learner-row ${selected ? 'is-selected' : ''}" data-select-learner="${learner.id}" type="button">
    <span><span class="learner-name">${learner.name}</span><span class="learner-meta">${learner.signal}<br>${learner.detail}</span></span>
    <span class="pill ${severityClass(learner.severity)}">${learner.severity}</span>
  </button>`;
}

function evidencePanel(learner, title, description) {
  return `<div class="panel">
    <div class="panel-header"><div><p class="eyebrow">CRITICAL INTERACTION</p><h3>${title}</h3><p>${description}</p></div><span class="pill ${severityClass(learner.severity)}">${learner.severity} signal</span></div>
    <h3>${learner.name}</h3>
    <div class="detail-list">
      <div class="detail-item"><span>Observed signal</span><strong>${learner.signal}</strong></div>
      <div class="detail-item"><span>Supporting context</span><strong>${learner.detail}</strong></div>
      <div class="detail-item"><span>AI limit</span><strong>This is a support signal, not a diagnosis.</strong></div>
    </div>
    <div class="callout">Before contacting this learner, check whether the signal could have another explanation.</div>
    <div class="button-row">
      <button class="button button-primary" data-action="prioritize" data-id="${learner.id}" type="button">Prioritize learner</button>
      <button class="button button-secondary" data-action="message" data-id="${learner.id}" type="button">Draft check-in</button>
      <button class="button button-danger" data-action="dismiss" data-id="${learner.id}" type="button">Dismiss summary</button>
    </div>
  </div>`;
}

function renderA() {
  const learner = learnerById(selectedLearner);
  prototypeRoot.innerHTML = `<div class="panel-grid">
    <div class="panel"><div class="panel-header"><div><p class="eyebrow">OPTION A / INSTRUCTOR-LED</p><h3>Choose who to inspect</h3><p>AI summarizes the learner you select. It does not rank the whole cohort.</p></div><span class="pill">Ask</span></div><div class="learner-list">${learners.map((item) => learnerRow(item, item.id === selectedLearner)).join('')}</div></div>
    ${dismissed.has(learner.id) ? '<div class="panel empty-state">Summary dismissed. Select another learner or reset this option.</div>' : evidencePanel(learner, 'Review an AI evidence summary', 'You keep the decision about where to start.')}
  </div>`;
  statusText.textContent = `Option A / ${learner.name} selected`;
}

function renderB() {
  const items = queue.filter((id) => !dismissed.has(id)).map(learnerById);
  prototypeRoot.innerHTML = `<div class="panel-grid">
    <div class="panel"><div class="panel-header"><div><p class="eyebrow">OPTION B / AI QUEUE</p><h3>Today's suggested support queue</h3><p>AI generated a reviewable ranking from activity, deadlines and quiz signals.</p></div><span class="pill amber">Preview</span></div><div class="rank-list">${items.map((learner, index) => `<div class="rank-item"><div class="rank-top"><div><span class="rank-number">${index + 1}</span> <strong>${learner.name}</strong></div><span class="pill ${severityClass(learner.severity)}">${learner.score}% confidence</span></div><p class="rank-reason">${learner.signal}. ${learner.detail}.</p><div class="queue-actions"><button class="mini-button" data-action="move-up" data-id="${learner.id}" type="button">Move up</button><button class="mini-button" data-action="reject" data-id="${learner.id}" type="button">Reject</button><button class="mini-button" data-action="message" data-id="${learner.id}" type="button">Draft check-in</button></div></div>`).join('')}</div></div>
    <div class="panel"><div class="panel-header"><div><p class="eyebrow">YOUR DECISION</p><h3>Review before acting</h3><p>AI can suggest order, but it cannot contact a learner.</p></div></div><div class="detail-list"><div class="detail-item"><span>What the ranking uses</span><strong>Recent login, missed deadlines, quiz trend and interaction.</strong></div><div class="detail-item"><span>Uncertainty</span><strong>Signals can reflect illness, travel, access problems or a temporary break.</strong></div><div class="detail-item"><span>Your control</span><strong>Move, reject, edit or return to the manual learner list.</strong></div></div><div class="button-row"><button class="button button-primary" data-action="approve-queue" type="button">Approve queue</button><button class="button button-secondary" data-action="reset-queue" type="button">Restore queue</button></div></div>
  </div>`;
  statusText.textContent = `Option B / ${items.length} learners in queue`;
}

function renderC() {
  const report = selfReports[selectedReport];
  const learner = learnerById(report.learner.toLowerCase());
  prototypeRoot.innerHTML = `<div class="panel-grid">
    <div class="panel"><div class="panel-header"><div><p class="eyebrow">OPTION C / LEARNER SIGNAL</p><h3>Triage learner check-ins</h3><p>AI groups self-reports with activity data. Silent learners may be missing.</p></div><span class="pill amber">Ask</span></div>${selfReports.map((item, index) => `<div class="report ${index === selectedReport ? 'is-selected' : ''}"><button data-select-report="${index}" type="button"><div class="report-title"><strong>${item.learner}</strong><span class="pill ${item.confidence === 'High' ? '' : 'amber'}">${item.confidence}</span></div><p class="report-copy">${item.title}</p><p class="source-label">${item.source}</p></button></div>`).join('')}</div>
    <div class="panel">${evidencePanel(learner, 'Review a triage suggestion', 'AI combines what the learner reported with the activity signals available to you.').replace('Prioritize learner', 'Approve for priority').replace('Dismiss summary', 'Dismiss report')}</div>
  </div>`;
  statusText.textContent = `Option C / ${report.learner} report selected`;
}

function render() { mode === 'a' ? renderA() : mode === 'b' ? renderB() : renderC(); }

document.querySelectorAll('.mode-tab').forEach((tab) => tab.addEventListener('click', () => {
  mode = tab.dataset.mode;
  document.querySelectorAll('.mode-tab').forEach((item) => item.classList.toggle('is-active', item === tab));
  render();
}));

document.querySelector('#resetButton').addEventListener('click', () => {
  selectedLearner = 'an'; selectedReport = 0; accepted = new Set(); dismissed = new Set(); queue = ['ha', 'an', 'duy', 'binh', 'chi']; render();
});

prototypeRoot.addEventListener('click', (event) => {
  const learnerTarget = event.target.closest('[data-select-learner]');
  const reportTarget = event.target.closest('[data-select-report]');
  const actionTarget = event.target.closest('[data-action]');
  if (learnerTarget) { selectedLearner = learnerTarget.dataset.selectLearner; dismissed.delete(selectedLearner); render(); return; }
  if (reportTarget) { selectedReport = Number(reportTarget.dataset.selectReport); render(); return; }
  if (!actionTarget) return;
  const action = actionTarget.dataset.action;
  const id = actionTarget.dataset.id;
  if (action === 'dismiss' || action === 'reject') dismissed.add(id);
  if (action === 'prioritize' || action === 'approve-queue') accepted.add(id || 'queue');
  if (action === 'move-up') { const index = queue.indexOf(id); if (index > 0) [queue[index - 1], queue[index]] = [queue[index], queue[index - 1]]; }
  if (action === 'reset-queue') { queue = ['ha', 'an', 'duy', 'binh', 'chi']; dismissed = new Set(); }
  if (action === 'message') window.alert('Canned action: draft a respectful check-in message for review.');
  render();
});

render();
