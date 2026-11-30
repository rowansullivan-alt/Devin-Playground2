import { EXERCISES, PROGRAMS, LEVELS, EQUIPMENT, DAYS } from './data.js';

const LEVEL_IDX = Object.fromEntries(LEVELS.map((l, i) => [l.id, i]));
const EQUIP_LABEL = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e.label]));
const WORK_SECONDS_PER_SET = 45;

export const MAX_SCORE = { goal: 55, days: 20, minutes: 15, level: 10 };

export function setMinutes(sets, restSeconds) {
  return (sets * (WORK_SECONDS_PER_SET + restSeconds)) / 60;
}

export function usableEquipment(program, userEquipment) {
  const allowed = program.uses ? new Set(program.uses) : null;
  return new Set(userEquipment.filter((e) => !allowed || allowed.has(e)));
}

export function candidatesFor(pattern, equipment, level) {
  const lvl = LEVEL_IDX[level] ?? 0;
  return EXERCISES.filter(
    (e) => e.p === pattern && e.needs.every((n) => equipment.has(n)) && LEVEL_IDX[e.minLevel ?? 'beginner'] <= lvl,
  );
}

export function pickExercise(slot, candidates, usedNames = new Set(), swapId) {
  const byId = (id) => candidates.find((c) => c.id === id);
  if (swapId && byId(swapId) && !usedNames.has(byId(swapId).name)) return byId(swapId);
  if (slot.ex && byId(slot.ex) && !usedNames.has(byId(slot.ex).name)) return byId(slot.ex);
  const fresh = candidates.filter((c) => !usedNames.has(c.name));
  const pool = fresh.length ? fresh : candidates;
  return pool[Math.min(slot.variant ?? 0, pool.length - 1)];
}

export function warmupMinutes(minutes, noWarmup) {
  if (noWarmup) return 0;
  return minutes >= 30 ? 5 : minutes >= 20 ? 4 : 3;
}

// Fits a session template into `minutes`, dropping or trimming the lowest-priority
// work first and stretching timed blocks (cardio, circuits) to fill spare time.
export function fitSession(program, session, minutes, profile, swaps = {}) {
  const warmup = warmupMinutes(minutes, program.noWarmup);
  let remaining = minutes - warmup;
  const items = session.slots.map((slot, index) => ({ slot, index, sets: 0, minutes: 0 }));
  const byPriority = [...items].sort((a, b) => a.slot.pri - b.slot.pri || a.index - b.index);
  const EPS = 1e-6;

  for (const it of byPriority) {
    const { slot } = it;
    const essential = slot.pri === 1;
    if (slot.timed) {
      // Essential blocks shrink to whatever time is left rather than being dropped.
      const take = slot.minutes[0] <= remaining + EPS ? slot.minutes[0] : essential ? Math.floor(remaining + EPS) : 0;
      if (take > 0) {
        it.minutes = take;
        remaining -= take;
      }
      continue;
    }
    for (let sets = slot.sets; sets >= Math.min(essential ? 1 : 2, slot.sets); sets--) {
      const m = setMinutes(sets, slot.rest);
      if (m <= remaining + EPS) {
        it.sets = sets;
        it.minutes = m;
        remaining -= m;
        break;
      }
    }
  }
  for (const it of byPriority) {
    if (it.slot.timed && it.minutes > 0) {
      const extra = Math.max(0, Math.floor(Math.min(it.slot.minutes[1] - it.minutes, remaining)));
      it.minutes += extra;
      remaining -= extra;
    }
  }
  if (!items.some((it) => it.minutes > 0)) {
    const it = byPriority[0];
    const room = Math.max(1, minutes - warmup);
    if (it.slot.timed) it.minutes = Math.min(it.slot.minutes[0], room);
    else {
      it.sets = 1;
      it.minutes = setMinutes(1, it.slot.rest);
    }
  }

  const equipment = usableEquipment(program, profile.equipment);
  const usedNames = new Set();
  const exercises = [];
  const dropped = [];
  for (const it of items) {
    const candidates = candidatesFor(it.slot.p, equipment, profile.level);
    const exercise = pickExercise(it.slot, candidates, usedNames, swaps[it.index]);
    usedNames.add(exercise.name);
    const ownRx = it.slot.ex && exercise.id !== it.slot.ex ? exercise.rx : undefined;
    if (it.minutes <= 0) {
      dropped.push(exercise.name);
      continue;
    }
    exercises.push({
      slotIndex: it.index,
      exercise,
      alternatives: candidates,
      sets: it.sets,
      reps: (!it.slot.timed && ownRx) || it.slot.reps,
      rest: it.slot.rest,
      scheme: (it.slot.timed && ownRx) || it.slot.scheme,
      timed: !!it.slot.timed,
      minutes: it.minutes,
      trimmed: !it.slot.timed && it.sets < it.slot.sets,
    });
  }
  for (const e of exercises) {
    const takenElsewhere = new Set(exercises.filter((o) => o !== e).map((o) => o.exercise.name));
    e.alternatives = e.alternatives.filter((a) => !takenElsewhere.has(a.name));
  }
  const total = Math.round(warmup + exercises.reduce((sum, e) => sum + e.minutes, 0));
  return { name: session.name, warmup, exercises, dropped, totalMinutes: total };
}

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function missingEquipment(program, userEquipment) {
  const have = new Set(userEquipment);
  const missing = program.requires.filter((r) => !have.has(r));
  if (program.requiresAny && !program.requiresAny.some((r) => have.has(r))) {
    missing.push(program.requiresAny.map((r) => EQUIP_LABEL[r]).join(' or '));
  }
  return missing.map((m) => EQUIP_LABEL[m] ?? m);
}

export function scoreProgram(program, profile) {
  const reasons = [];
  const warnings = [];
  const missing = missingEquipment(program, profile.equipment);
  const available = profile.schedule.filter((m) => m > 0);
  const nDays = available.length;
  const typical = nDays ? median(available) : 0;

  const primary = program.goals[profile.goal] ?? 0;
  let goal;
  if (profile.secondary && profile.secondary !== profile.goal) {
    const secondary = program.goals[profile.secondary] ?? 0;
    goal = primary * 40 + secondary * 15;
    if (secondary >= 0.7) reasons.push('Also supports your secondary goal');
  } else {
    goal = primary * MAX_SCORE.goal;
  }
  if (primary >= 0.9) reasons.push('Built for your main goal');
  else if (primary >= 0.6) reasons.push('Good fit for your main goal');
  else warnings.push('Not focused on your main goal');

  const [minDays, maxDays] = program.days;
  let days;
  if (nDays >= minDays) {
    days = MAX_SCORE.days;
    reasons.push(nDays > maxDays
      ? `Uses ${maxDays} of your ${nDays} available days, leaving room to recover`
      : `Fits your ${nDays} training day${nDays === 1 ? '' : 's'} per week`);
  } else {
    days = MAX_SCORE.days * 0.6 * (nDays / minDays);
    warnings.push(`Works best with ${minDays}+ days; you have ${nDays}`);
  }

  const [minMin, maxMin] = program.minutes;
  let minutes;
  if (typical >= minMin) {
    minutes = MAX_SCORE.minutes;
    reasons.push(typical > maxMin
      ? `Sessions take about ${maxMin} min, well within your time`
      : `Sessions fit your ~${Math.round(typical)} min windows`);
  } else {
    minutes = MAX_SCORE.minutes * (typical / minMin) ** 2;
    warnings.push(`Designed for ${minMin}+ min sessions; workouts will be condensed`);
  }

  const levelGap = Math.min(...program.levels.map((l) => Math.abs(LEVEL_IDX[l] - LEVEL_IDX[profile.level])));
  const level = levelGap === 0 ? MAX_SCORE.level : levelGap === 1 ? 4 : 0;
  if (levelGap === 0) reasons.push('Matches your experience level');
  else if (LEVEL_IDX[program.levels[0]] > LEVEL_IDX[profile.level]) warnings.push('Aimed at more experienced lifters');
  else warnings.push('May feel too easy for your experience');

  const usesGear = program.requires.length > 0 || (program.requiresAny && missing.length === 0);
  if (usesGear && missing.length === 0) {
    const gear = program.requires.length ? program.requires : program.requiresAny.filter((r) => profile.equipment.includes(r));
    reasons.push(`Makes good use of your ${gear.map((g) => EQUIP_LABEL[g].toLowerCase()).join(' & ')}`);
  }

  const total = goal + days + minutes + level;
  const max = MAX_SCORE.goal + MAX_SCORE.days + MAX_SCORE.minutes + MAX_SCORE.level;
  return {
    program,
    eligible: missing.length === 0 && nDays > 0,
    missing,
    score: total + (usesGear && missing.length === 0 ? 3 : 0),
    match: Math.round((total / max) * 100),
    reasons,
    warnings,
  };
}

export function recommend(profile, programs = PROGRAMS) {
  const scored = programs.map((p) => scoreProgram(p, profile));
  const sort = (a, b) => b.score - a.score || a.program.name.localeCompare(b.program.name);
  return {
    ranked: scored.filter((s) => s.eligible).sort(sort),
    locked: scored.filter((s) => !s.eligible && s.missing.length).sort(sort),
  };
}

function combinations(items, k) {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [head, ...rest] = items;
  return [...combinations(rest, k - 1).map((c) => [head, ...c]), ...combinations(rest, k)];
}

// Picks which available days to train on: favours longer windows and avoids
// back-to-back sessions where possible.
export function chooseTrainingDays(schedule, count, sessionCap) {
  const available = schedule.map((m, i) => (m > 0 ? i : -1)).filter((i) => i >= 0);
  const n = Math.min(count, available.length);
  if (n === available.length) return available;
  let best = null;
  let bestScore = -Infinity;
  for (const combo of combinations(available, n)) {
    const time = combo.reduce((s, d) => s + Math.min(schedule[d], sessionCap), 0) / (sessionCap * n);
    let backToBack = 0;
    for (let i = 0; i < combo.length; i++) {
      const next = combo[(i + 1) % combo.length];
      if ((next - combo[i] + 7) % 7 === 1) backToBack++;
    }
    const score = time - 0.3 * backToBack;
    if (score > bestScore + 1e-9) {
      best = combo;
      bestScore = score;
    }
  }
  return best;
}

export function buildWeek(program, profile, { overrides = {}, swaps = {} } = {}) {
  const sessionCap = program.minutes[1];
  const trainingDays = chooseTrainingDays(profile.schedule, program.days[1], sessionCap);
  const week = DAYS.map((day, i) => ({ day, index: i, available: profile.schedule[i], session: null }));
  trainingDays.forEach((dayIdx, n) => {
    const template = program.sessions[n % program.sessions.length];
    const planned = Math.min(profile.schedule[dayIdx], sessionCap);
    const minutes = overrides[dayIdx] ?? planned;
    week[dayIdx].planned = planned;
    week[dayIdx].minutes = minutes;
    week[dayIdx].session = minutes > 0 ? fitSession(program, template, minutes, profile, swaps[dayIdx]) : null;
    week[dayIdx].templateName = template.name;
    week[dayIdx].skipped = minutes === 0;
  });
  const totalMinutes = week.reduce((s, d) => s + (d.session?.totalMinutes ?? 0), 0);
  return { program, week, trainingDays, totalMinutes };
}
