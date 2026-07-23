/* gym-tracker shared logic — everything persists in localStorage on this browser */

const STORE = {
  visits: 'gt_visits',      // { "YYYY-MM-DD": level(1-4) }
  tasks: 'gt_tasks',        // [{id, name}]
  taskLog: 'gt_task_log',   // { "YYYY-MM-DD": { taskId: true } }
  notes: 'gt_notes'         // [{id, text, created, updated}]
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function keyToDate(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function fmtLong(date) {
  return date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/* ---- streak calculation ---- */
function getVisits() {
  return loadJSON(STORE.visits, {});
}
function computeStreak(visits) {
  let streak = 0;
  let cursor = new Date();
  // if today isn't logged yet, start counting from yesterday so an unfinished day doesn't zero the streak
  if (!visits[todayKey(cursor)]) cursor = addDays(cursor, -1);
  while (visits[todayKey(cursor)]) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}
function computeMonthCount(visits, year, month) {
  let count = 0;
  for (const key in visits) {
    if (visits[key]) {
      const d = keyToDate(key);
      if (d.getFullYear() === year && d.getMonth() === month) count++;
    }
  }
  return count;
}
function computeTotal(visits) {
  return Object.values(visits).filter(Boolean).length;
}

/* ---- export / import (manual backup, since GitHub Pages has no server) ---- */
function exportData() {
  const bundle = {
    exported: new Date().toISOString(),
    visits: loadJSON(STORE.visits, {}),
    tasks: loadJSON(STORE.tasks, []),
    taskLog: loadJSON(STORE.taskLog, {}),
    notes: loadJSON(STORE.notes, [])
  };
  const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gym-tracker-backup-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file, onDone) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const bundle = JSON.parse(reader.result);
      if (bundle.visits) saveJSON(STORE.visits, bundle.visits);
      if (bundle.tasks) saveJSON(STORE.tasks, bundle.tasks);
      if (bundle.taskLog) saveJSON(STORE.taskLog, bundle.taskLog);
      if (bundle.notes) saveJSON(STORE.notes, bundle.notes);
      if (onDone) onDone(true);
    } catch (e) {
      if (onDone) onDone(false);
    }
  };
  reader.readAsText(file);
}

function wireFooterBackup() {
  const exportBtn = document.getElementById('exportBtn');
  const importInput = document.getElementById('importInput');
  if (exportBtn) exportBtn.addEventListener('click', exportData);
  if (importInput) {
    importInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      importData(file, (ok) => {
        alert(ok ? 'Backup restored. Reloading…' : 'Could not read that file.');
        if (ok) location.reload();
      });
      e.target.value = '';
    });
  }
}

function highlightActiveTab() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.tabs a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveTab();
  wireFooterBackup();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}
