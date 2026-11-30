import { GOALS, LEVELS, EQUIPMENT, EQUIPMENT_PRESETS, DAYS, MINUTE_OPTIONS, PROGRAMS } from './data.js';
import { recommend, buildWeek, missingEquipment } from './engine.js';

const STORAGE_KEY = 'fitmatch:v1';
const DEFAULT_STATE = {
  profile: { goal: 'general', secondary: '', level: 'beginner', equipment: [], schedule: [45, 0, 45, 0, 45, 0, 0] },
  programId: null,
  overrides: {},
  swaps: {},
  showAll: false,
};

const TIPS = {
  muscle: 'Train each set close to failure (1–3 reps in reserve). When you hit the top of the rep range on every set, add weight next time.',
  strength: 'Add a small amount of weight each session while form stays crisp. If you stall twice in a row, drop the weight 10% and build back up.',
  fat_loss: 'Pair training with a modest calorie deficit and plenty of protein. Keep rests short and add a daily walk on rest days.',
  endurance: 'Keep most cardio easy enough to hold a conversation. Increase total weekly time by no more than ~10% per week.',
  general: 'Consistency beats intensity. Aim to leave each session feeling like you could have done a little more.',
  mobility: 'Move slowly and breathe. Mobility work is most effective little and often — even 10 minutes daily adds up.',
};

let state = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.profile) return { ...DEFAULT_STATE, ...saved, profile: { ...DEFAULT_STATE.profile, ...saved.profile } };
  } catch { /* ignore corrupt storage */ }
  return structuredClone(DEFAULT_STATE);
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const $ = (sel) => document.querySelector(sel);
const minutesLabel = (m) => (m === 0 ? 'Rest' : `${m} min`);
const howToUrl = (name) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} exercise form`)}`;

function renderProfile() {
  const p = state.profile;
  $('#profile').innerHTML = `
    <div class="step">
      <h2><span class="num">1</span> What's your main goal?</h2>
      <div class="choice-grid" role="radiogroup" aria-label="Main goal">
        ${GOALS.map((g) => `
          <label class="choice ${p.goal === g.id ? 'selected' : ''}">
            <input type="radio" name="goal" value="${g.id}" ${p.goal === g.id ? 'checked' : ''} />
            <strong>${g.label}</strong><small>${g.blurb}</small>
          </label>`).join('')}
      </div>
      <div class="row">
        <label class="field">Secondary goal (optional)
          <select name="secondary">
            <option value="">None</option>
            ${GOALS.filter((g) => g.id !== p.goal).map((g) => `<option value="${g.id}" ${p.secondary === g.id ? 'selected' : ''}>${g.label}</option>`).join('')}
          </select>
        </label>
        <fieldset class="field segmented">
          <legend>Experience</legend>
          ${LEVELS.map((l) => `
            <label title="${l.blurb}" class="${p.level === l.id ? 'selected' : ''}">
              <input type="radio" name="level" value="${l.id}" ${p.level === l.id ? 'checked' : ''} />${l.label}
            </label>`).join('')}
        </fieldset>
      </div>
    </div>
    <div class="step">
      <h2><span class="num">2</span> What equipment do you have?</h2>
      <div class="presets">
        Quick pick: ${EQUIPMENT_PRESETS.map((pr) => `<button type="button" class="link" data-action="preset" data-preset="${pr.id}">${pr.label}</button>`).join(' · ')}
      </div>
      <div class="chips">
        ${EQUIPMENT.map((e) => `
          <label class="chip ${p.equipment.includes(e.id) ? 'selected' : ''}">
            <input type="checkbox" name="equipment" value="${e.id}" ${p.equipment.includes(e.id) ? 'checked' : ''} />${e.label}
          </label>`).join('')}
      </div>
      <p class="hint">Bodyweight exercises are always included.</p>
    </div>
    <div class="step">
      <h2><span class="num">3</span> How much time do you have this week?</h2>
      <div class="week-input">
        ${DAYS.map((d, i) => `
          <label class="day ${p.schedule[i] > 0 ? 'on' : ''}">
            <span>${d}</span>
            <select name="day" data-day="${i}" aria-label="${d} minutes">
              ${MINUTE_OPTIONS.map((m) => `<option value="${m}" ${p.schedule[i] === m ? 'selected' : ''}>${minutesLabel(m)}</option>`).join('')}
            </select>
          </label>`).join('')}
      </div>
      <p class="hint">${summariseSchedule(p.schedule)}</p>
    </div>`;
}

function summariseSchedule(schedule) {
  const days = schedule.filter((m) => m > 0);
  if (!days.length) return 'Pick at least one day with some time available.';
  const total = days.reduce((a, b) => a + b, 0);
  return `${days.length} day${days.length === 1 ? '' : 's'} · ${total} min total available`;
}

function renderResults() {
  const el = $('#results');
  if (!state.profile.schedule.some((m) => m > 0)) {
    el.innerHTML = '';
    return;
  }
  const { ranked, locked } = recommend(state.profile);
  const shown = state.showAll ? ranked : ranked.slice(0, 3);
  el.innerHTML = `
    <h2 class="section-title">Your best matches</h2>
    <div class="cards">
      ${shown.map((r, i) => programCard(r, i === 0)).join('')}
    </div>
    ${ranked.length > 3 ? `<button type="button" class="link more" data-action="toggle-all">${state.showAll ? 'Show top 3 only' : `Show all ${ranked.length} matching programs`}</button>` : ''}
    ${locked.length ? `
      <details class="locked">
        <summary>${locked.length} more program${locked.length === 1 ? '' : 's'} need equipment you don't have</summary>
        <ul>${locked.map((l) => `<li><strong>${l.program.name}</strong> — needs ${l.missing.join(', ')}</li>`).join('')}</ul>
      </details>` : ''}`;
}

function programCard(r, top) {
  const p = r.program;
  const selected = state.programId === p.id;
  return `
    <article class="card ${top ? 'top' : ''} ${selected ? 'chosen' : ''}">
      ${top ? '<span class="badge">Best match</span>' : ''}
      <div class="card-head">
        <h3>${p.name}</h3>
        <div class="match" style="--pct:${r.match}"><span>${r.match}%</span></div>
      </div>
      <p>${p.summary}</p>
      <ul class="facts">
        <li>${p.days[0] === p.days[1] ? p.days[0] : `${p.days[0]}–${p.days[1]}`} days/wk</li>
        <li>${p.minutes[0]}–${p.minutes[1]} min</li>
        <li>${p.levels.map((l) => l[0].toUpperCase() + l.slice(1)).join(' / ')}</li>
      </ul>
      <ul class="reasons">
        ${r.reasons.map((x) => `<li class="ok">${x}</li>`).join('')}
        ${r.warnings.map((x) => `<li class="warn">${x}</li>`).join('')}
      </ul>
      <button type="button" class="btn ${selected ? 'secondary' : ''}" data-action="choose" data-program="${p.id}">
        ${selected ? 'Selected — view plan ↓' : 'Build my week'}
      </button>
    </article>`;
}

function renderPlan() {
  const el = $('#plan');
  const program = PROGRAMS.find((p) => p.id === state.programId);
  if (!program || !state.profile.schedule.some((m) => m > 0)) {
    el.innerHTML = '';
    return;
  }
  const missing = missingEquipment(program, state.profile.equipment);
  if (missing.length) {
    el.innerHTML = `
      <h2 class="section-title">Your week: ${program.name}</h2>
      <p class="tip">This program needs ${missing.join(', ')}, which isn't in your equipment list. Add it above or choose another program.</p>`;
    return;
  }
  const plan = buildWeek(program, state.profile, { overrides: state.overrides, swaps: state.swaps });
  const sessions = plan.week.filter((d) => d.session).length;
  el.innerHTML = `
    <div class="plan-head">
      <div>
        <h2 class="section-title">Your week: ${program.name}</h2>
        <p>${sessions} session${sessions === 1 ? '' : 's'} · ~${plan.totalMinutes} min total. Short on time on a given day? Change that day's time and the workout re-fits automatically.</p>
      </div>
      <div class="plan-actions">
        <button type="button" class="btn secondary" data-action="reset-day-times">Reset day times</button>
        <button type="button" class="btn secondary" data-action="print">Print</button>
      </div>
    </div>
    <p class="tip"><strong>Coach's tip:</strong> ${TIPS[state.profile.goal]}</p>
    <div class="week">${plan.week.map(dayCard).join('')}</div>`;
}

function dayCard(d) {
  if (d.planned === undefined) {
    return `<article class="day-card rest"><h3>${d.day}</h3><p class="muted">Rest day — walk, stretch, recover.</p></article>`;
  }
  const choices = [...new Set([...MINUTE_OPTIONS.filter((m) => m <= d.planned), d.planned])].sort((a, b) => a - b);
  const opts = choices.map((m) =>
    `<option value="${m}" ${m === d.minutes ? 'selected' : ''}>${m === 0 ? 'Skip today' : `${m} min`}</option>`).join('');
  const s = d.session;
  return `
    <article class="day-card ${d.skipped ? 'skipped' : ''}">
      <header>
        <h3>${d.day} <small>${d.templateName}</small></h3>
        <label class="time-today">Time today
          <select data-action="override" data-day="${d.index}">${opts}</select>
        </label>
      </header>
      ${!s ? '<p class="muted">Skipped. The rest of the week stays on track.</p>' : `
        <p class="est">≈ ${s.totalMinutes} min${d.minutes < d.planned ? ' <span class="pill">condensed</span>' : ''}</p>
        <ol class="exercises">
          ${s.warmup ? `<li class="warmup"><span class="ex-name">Warm-up</span><span class="rx">${s.warmup} min easy movement + ramp-up sets</span></li>` : ''}
          ${s.exercises.map((e) => exerciseRow(d.index, e)).join('')}
        </ol>
        ${s.dropped.length ? `<p class="muted small">Skipped to fit your time: ${s.dropped.join(', ')}</p>` : ''}`}
    </article>`;
}

function exerciseRow(dayIdx, e) {
  const rx = e.timed
    ? `${Math.round(e.minutes)} min · ${e.scheme}`
    : `${e.sets} × ${e.reps} · rest ${e.rest >= 60 ? `${e.rest / 60} min` : `${e.rest} s`}`;
  const swap = e.alternatives.length > 1
    ? `<select class="swap" data-action="swap" data-day="${dayIdx}" data-slot="${e.slotIndex}" aria-label="Swap exercise">
        ${e.alternatives.map((a) => `<option value="${a.id}" ${a.id === e.exercise.id ? 'selected' : ''}>${a.name}</option>`).join('')}
      </select>`
    : '';
  return `
    <li>
      <span class="ex-name"><a href="${howToUrl(e.exercise.name)}" target="_blank" rel="noopener" title="How to do it">${e.exercise.name}</a>
        ${e.trimmed ? '<span class="pill">fewer sets</span>' : ''}</span>
      <span class="rx">${rx}</span>
      ${swap}
    </li>`;
}

function renderAll() {
  renderProfile();
  renderDynamic();
}

function renderDynamic() {
  renderResults();
  renderPlan();
  save();
}

document.addEventListener('change', (ev) => {
  const t = ev.target;
  const p = state.profile;
  if (t.name === 'goal') {
    p.goal = t.value;
    if (p.secondary === p.goal) p.secondary = '';
  } else if (t.name === 'secondary') p.secondary = t.value;
  else if (t.name === 'level') p.level = t.value;
  else if (t.name === 'equipment') {
    p.equipment = [...document.querySelectorAll('input[name=equipment]:checked')].map((i) => i.value);
  } else if (t.name === 'day') {
    p.schedule[Number(t.dataset.day)] = Number(t.value);
    state.overrides = {};
  } else if (t.dataset.action === 'override') {
    const day = Number(t.dataset.day);
    state.overrides[day] = Number(t.value);
    renderDynamic();
    return;
  } else if (t.dataset.action === 'swap') {
    const day = t.dataset.day;
    state.swaps[day] = { ...(state.swaps[day] ?? {}), [t.dataset.slot]: t.value };
    renderDynamic();
    return;
  } else return;
  if (t.name === 'equipment' || t.name === 'level') state.swaps = {};
  renderAll();
});

document.addEventListener('click', (ev) => {
  const t = ev.target.closest('[data-action]');
  if (!t || t.tagName === 'SELECT') return;
  const action = t.dataset.action;
  if (action === 'preset') {
    state.profile.equipment = [...EQUIPMENT_PRESETS.find((p) => p.id === t.dataset.preset).equipment];
    state.swaps = {};
    renderAll();
  } else if (action === 'choose') {
    if (state.programId !== t.dataset.program) {
      state.programId = t.dataset.program;
      state.overrides = {};
      state.swaps = {};
    }
    renderDynamic();
    $('#plan').scrollIntoView({ behavior: 'smooth' });
  } else if (action === 'toggle-all') {
    state.showAll = !state.showAll;
    renderDynamic();
  } else if (action === 'reset-day-times') {
    state.overrides = {};
    renderDynamic();
  } else if (action === 'print') {
    window.print();
  }
});

renderAll();
