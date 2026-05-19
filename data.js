// ── SHARED DATA MODEL ─────────────────────────────────────────
// All three HTML files import this via <script src="data.js">
// localStorage key: 'fa_revision_progress'
// BroadcastChannel: 'fa_revision_sync'

const EXAM_DATE = new Date('2026-06-02T09:00:00');

const PHASES = [
  { id: 'reactivate', label: 'Reactivate', days: [1,2,3],    color: '#0D7377' },
  { id: 'accuracy',   label: 'Accuracy',   days: [4,5,6],    color: '#145A32' },
  { id: 'speed',      label: 'Speed',      days: [7,8,9],    color: '#7D3200' },
  { id: 'stamina',    label: 'Stamina',    days: [10,11,12], color: '#4A235A' },
  { id: 'winddown',   label: 'Wind Down',  days: [13,14],    color: '#555555' },
];

const DAYS = [
  {
    id: 1, label: 'Tuesday', date: '19 May', type: 'off',
    note: 'Free after 4pm. Probation meeting + doctor before this.',
    sessions: [
      { id: 'd1_test8',   label: 'Test #8 — VAT, Discounts & Petty Cash (30Q, 45 min)',  type: 'test' },
      { id: 'd1_kit_vat', label: 'Half Kit — VAT chapter (10Q)',                          type: 'kit'  },
      { id: 'd1_sh_vat',  label: 'Study Hub — VAT (10Q)',                                 type: 'sh'   },
    ]
  },
  {
    id: 2, label: 'Wednesday', date: '20 May', type: 'work',
    note: 'Shift 7am–2:30pm. Study starts 3:30pm.',
    sessions: [
      { id: 'd2_test9',    label: 'Test #9 — IAS 38 + IAS 37 combined (30Q, 45 min)',     type: 'test' },
      { id: 'd2_kit_ias',  label: 'Full Kit — IAS 38 + IAS 37 (22Q)',                     type: 'kit'  },
      { id: 'd2_sh_bd',    label: 'Study Hub — Bad Debts & Allowance (15Q)',               type: 'sh'   },
    ]
  },
  {
    id: 3, label: 'Thursday', date: '21 May', type: 'off',
    note: 'Full off day. Two topic tests.',
    sessions: [
      { id: 'd3_test10',   label: 'Test #10 — IAS 10 Events After Reporting (30Q)',        type: 'test' },
      { id: 'd3_kit_ias10h',label: 'Half Kit — IAS 10 (8Q)',                              type: 'kit'  },
      { id: 'd3_sh_ca',    label: 'Study Hub — Control Accounts (15Q)',                    type: 'sh'   },
      { id: 'd3_sh_all',   label: 'Study Hub — Allowance for Doubtful Debts (15Q)',        type: 'sh'   },
      { id: 'd3_test11',   label: 'Test #11 — Errors & Suspense (30Q)',                    type: 'test' },
      { id: 'd3_kit_err_h',label: 'Half Kit — Errors (12Q)',                              type: 'kit'  },
      { id: 'd3_kit_ias10f',label: 'Full Kit — IAS 10 remaining (10Q)',                   type: 'kit'  },
      { id: 'd3_kit_err_f',label: 'Full Kit — Errors remaining (15Q)',                    type: 'kit'  },
    ]
  },
  {
    id: 4, label: 'Friday', date: '22 May', type: 'off',
    note: 'Full off day. Two major tests. Send rota tonight.',
    sessions: [
      { id: 'd4_test12',    label: 'Test #12 — Limited Company full (30Q, 50 min)',         type: 'test' },
      { id: 'd4_kit_ltd_h', label: 'Half Kit — Ltd Co chapter (15Q)',                       type: 'kit'  },
      { id: 'd4_sh_ltd',    label: 'Study Hub — Limited Company (20Q)',                     type: 'sh'   },
      { id: 'd4_test13',    label: 'Test #13 — Cash Flow + Consolidation (30Q, 50 min)',    type: 'test' },
      { id: 'd4_kit_con_h', label: 'Half Kit — Consolidation (12Q)',                        type: 'kit'  },
      { id: 'd4_sh_con',    label: 'Study Hub — Consolidation (15Q)',                       type: 'sh'   },
      { id: 'd4_kit_ltd_f', label: 'Full Kit — Ltd Co remaining (15Q)',                     type: 'kit'  },
      { id: 'd4_rota',      label: '⚡ Send next week\'s rota to Claude',                   type: 'action'},
    ]
  },
  {
    id: 5, label: 'Saturday', date: '23 May', type: 'off',
    note: 'Full off day. Full Kit chapters — CRITICAL topics.',
    sessions: [
      { id: 'd5_kit_con_f', label: 'Full Kit — Consolidation remaining (13Q)',              type: 'kit'  },
      { id: 'd5_kit_cf',    label: 'Full Kit — Cash Flow (20Q)',                            type: 'kit'  },
      { id: 'd5_sh_dep',    label: 'Study Hub — Depreciation (20Q)',                        type: 'sh'   },
      { id: 'd5_sh_br',     label: 'Study Hub — Bank Reconciliation (15Q)',                 type: 'sh'   },
      { id: 'd5_kit_dep',   label: 'Full Kit — Depreciation (25Q) ← most important Kit',  type: 'kit'  },
      { id: 'd5_kit_br',    label: 'Full Kit — Bank Reconciliation (20Q)',                  type: 'kit'  },
      { id: 'd5_kit_acc',   label: 'Full Kit — Accruals & Prepayments (15Q)',               type: 'kit'  },
    ]
  },
  {
    id: 6, label: 'Sunday', date: '24 May', type: 'off',
    note: 'Full off day. Close all Kit chapters. HALF MOCK 1 evening.',
    sessions: [
      { id: 'd6_kit_bd',    label: 'Full Kit — Bad Debts (20Q)',                            type: 'kit'  },
      { id: 'd6_kit_ca',    label: 'Full Kit — Control Accounts (15Q)',                     type: 'kit'  },
      { id: 'd6_sh_acc',    label: 'Study Hub — Accruals (15Q)',                            type: 'sh'   },
      { id: 'd6_sh_con2',   label: 'Study Hub — Consolidation 2nd round (15Q)',             type: 'sh'   },
      { id: 'd6_sh_err',    label: 'Study Hub — Errors (15Q)',                              type: 'sh'   },
      { id: 'd6_kit_fw',    label: 'Full Kit — Framework + Interpretation (15Q)',           type: 'kit'  },
      { id: 'd6_kit_inv',   label: 'Full Kit — Inventory (15Q)',                            type: 'kit'  },
      { id: 'd6_halfmock1', label: '🔴 HALF MOCK 1 — Section A only (35Q, 60 min strict)', type: 'mock' },
    ]
  },
  // WEEK 2 — LOCKED PENDING ROTA
  {
    id: 7,  label: 'Monday',    date: '25 May', type: 'locked', note: 'Rota pending — send Friday to unlock.', sessions: [] },
  {
    id: 8,  label: 'Tuesday',   date: '26 May', type: 'locked', note: 'Rota pending.', sessions: [] },
  {
    id: 9,  label: 'Wednesday', date: '27 May', type: 'locked', note: 'Rota pending.', sessions: [] },
  {
    id: 10, label: 'Thursday',  date: '28 May', type: 'locked', note: '🔴 BPP FULL MOCK 1 — 2 hrs strict (to be scheduled).', sessions: [] },
  {
    id: 11, label: 'Friday',    date: '29 May', type: 'locked', note: 'Mock 1 review + patches.', sessions: [] },
  {
    id: 12, label: 'Saturday',  date: '30 May', type: 'locked', note: '🔴 BPP FULL MOCK 2 — 2 hrs strict (to be scheduled).', sessions: [] },
  {
    id: 13, label: 'Sunday',    date: '31 May', type: 'locked', note: 'Wind down — error log, formulas, Anki 30 cards.', sessions: [] },
  {
    id: 14, label: 'Monday',    date: '1 June', type: 'rest',
    note: '30 Anki cards only. Stop by 12pm. Sleep by 10pm.',
    sessions: [
      { id: 'd14_anki',  label: '30 Anki cards only — stop after',                         type: 'action' },
      { id: 'd14_prep',  label: 'Practical prep: ID, calculator, train time, Kaplan address',type: 'action' },
      { id: 'd14_sleep', label: 'In bed by 10pm',                                           type: 'action' },
    ]
  },
];

const TOPICS = [
  { id: 1,  label: 'Framework',                priority: 'CRITICAL', done: true  },
  { id: 2,  label: 'Accruals & Prepayments',   priority: 'CRITICAL', done: true  },
  { id: 3,  label: 'Depreciation + NCA',       priority: 'CRITICAL', done: true  },
  { id: 4,  label: 'Bad Debts / Allowance',    priority: 'CRITICAL', done: true  },
  { id: 5,  label: 'Inventory',                priority: 'HIGH',     done: true  },
  { id: 6,  label: 'Bank Reconciliation',      priority: 'HIGH',     done: true  },
  { id: 7,  label: 'Control Accounts',         priority: 'HIGH',     done: true  },
  { id: 8,  label: 'VAT / Discounts',          priority: 'MEDIUM',   done: false,
    actions: { test:'d1_test8', kit_h:'d1_kit_vat', kit_f:'d5_kit_cf_vat', sh:'d1_sh_vat' } },
  { id: 9,  label: 'IAS 38 + IAS 37',         priority: 'MEDIUM',   done: false,
    actions: { test:'d2_test9', kit_h:'d2_kit_ias', kit_f:'d2_kit_ias', sh:'d2_sh_bd' } },
  { id: 10, label: 'IAS 10',                   priority: 'MEDIUM',   done: false,
    actions: { test:'d3_test10', kit_h:'d3_kit_ias10h', kit_f:'d3_kit_ias10f', sh:'d3_sh_ca' } },
  { id: 11, label: 'Errors & Suspense',        priority: 'HIGH',     done: false,
    actions: { test:'d3_test11', kit_h:'d3_kit_err_h', kit_f:'d3_kit_err_f', sh:'d3_sh_all' } },
  { id: 12, label: 'Limited Company',          priority: 'CRITICAL', done: false,
    actions: { test:'d4_test12', kit_h:'d4_kit_ltd_h', kit_f:'d4_kit_ltd_f', sh:'d4_sh_ltd' } },
  { id: 13, label: 'Cash Flow + Consolidation',priority: 'CRITICAL', done: false,
    actions: { test:'d4_test13', kit_h:'d4_kit_con_h', kit_f:'d5_kit_con_f', sh:'d4_sh_con' } },
];

const MOCKS = [
  { id: 'half_mock_1', label: 'Half Mock 1 — Section A (35Q, 60 min)', taskId: 'd6_halfmock1' },
  { id: 'half_mock_2', label: 'Half Mock 2 — Section A (35Q, 60 min)', taskId: null },
  { id: 'full_mock_1', label: 'Full Mock 1 — Complete paper (2 hrs)',  taskId: null },
  { id: 'full_mock_2', label: 'Full Mock 2 — Complete paper (2 hrs)',  taskId: null },
];

// ── STORAGE HELPERS ───────────────────────────────────────────
const STORAGE_KEY = 'fa_revision_progress';
const CHANNEL_NAME = 'fa_revision_sync';

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch { return {}; }
}

function saveProgress(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isTaskDone(taskId) {
  return !!getProgress()[taskId];
}

function toggleTask(taskId) {
  const p = getProgress();
  p[taskId] = !p[taskId];
  saveProgress(p);
  // broadcast to other tabs
  try {
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type: 'toggle', taskId, done: p[taskId] });
    ch.close();
  } catch(e) {}
  return p[taskId];
}

// ── STATS ─────────────────────────────────────────────────────
function getStats() {
  const p = getProgress();
  let totalSessions = 0, doneSessions = 0;
  let week1Total = 0, week1Done = 0;

  DAYS.forEach(day => {
    day.sessions.forEach(s => {
      if (day.type === 'locked') return;
      totalSessions++;
      if (p[s.id]) doneSessions++;
      if (day.id <= 6) { week1Total++; if (p[s.id]) week1Done++; }
    });
  });

  const topicsDone = TOPICS.filter(t => {
    if (t.done) return true;
    if (!t.actions) return false;
    return Object.values(t.actions).every(id => p[id]);
  }).length;

  const mocksDone = MOCKS.filter(m => m.taskId && p[m.taskId]).length;

  return { totalSessions, doneSessions, week1Total, week1Done, topicsDone, mocksDone,
           pct: totalSessions ? Math.round(doneSessions/totalSessions*100) : 0 };
}

function getTodayDay() {
  const today = new Date();
  const dates = {
    '19 May': 1, '20 May': 2, '21 May': 3, '22 May': 4,
    '23 May': 5, '24 May': 6, '25 May': 7, '26 May': 8,
    '27 May': 9, '28 May': 10, '29 May': 11, '30 May': 12,
    '31 May': 13, '1 June': 14,
  };
  const key = today.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
    .replace(/^0/, '');
  // normalise
  for (const [k,v] of Object.entries(dates)) {
    const norm = k.replace(' ', ' ');
    if (norm === key.replace(' ', ' ')) return v;
  }
  return null;
}
