import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES, PROGRAMS, CATEGORIES } from '../src/data.js';
import { browseLibrary } from '../src/library.js';
import { recommend, fitSession, buildWeek, chooseTrainingDays, candidatesFor, missingEquipment } from '../src/engine.js';

const profile = (overrides = {}) => ({
  goal: 'general', secondary: '', level: 'beginner', equipment: [], schedule: [45, 0, 45, 0, 45, 0, 0], ...overrides,
});
const byId = (id) => PROGRAMS.find((p) => p.id === id);
const allSlots = PROGRAMS.flatMap((p) => p.sessions.flatMap((s) => s.slots));

test('every pattern has a no-equipment beginner fallback', () => {
  for (const pattern of new Set(allSlots.map((s) => s.p))) {
    assert.ok(candidatesFor(pattern, new Set(), 'beginner').length > 0, pattern);
  }
});

test('preferred exercise ids reference real exercises of the right pattern', () => {
  for (const slot of allSlots.filter((s) => s.ex)) {
    const ex = EXERCISES.find((e) => e.id === slot.ex);
    assert.ok(ex, slot.ex);
    assert.equal(ex.p, slot.p);
  }
});

test('programs needing gear are locked without it', () => {
  const { ranked, locked } = recommend(profile());
  const ids = ranked.map((r) => r.program.id);
  for (const id of ['barbell_5x5', 'db_upper_lower', 'kettlebell', 'ppl']) assert.ok(!ids.includes(id), id);
  assert.ok(locked.some((l) => l.program.id === 'barbell_5x5' && l.missing.includes('Barbell & rack')));
});

test('goal, gear and time steer the top recommendation', () => {
  const top = (p) => recommend(profile(p)).ranked[0].program.id;
  assert.equal(top({ goal: 'strength', equipment: ['barbell', 'bench'], schedule: [60, 0, 60, 0, 60, 0, 0] }), 'barbell_5x5');
  assert.equal(top({ goal: 'muscle', level: 'intermediate', equipment: ['dumbbells', 'bench'], schedule: [60, 60, 0, 60, 60, 0, 0] }), 'db_upper_lower');
  assert.equal(top({ goal: 'endurance', schedule: [30, 0, 30, 0, 30, 0, 0] }), 'c25k');
  assert.equal(top({ goal: 'mobility', schedule: [15, 15, 15, 15, 15, 0, 0] }), 'mobility');
  const kb = recommend(profile({ goal: 'fat_loss', equipment: ['kettlebell'], schedule: [30, 0, 30, 0, 30, 0, 0] }));
  assert.ok(kb.ranked.slice(0, 2).some((r) => r.program.id === 'kettlebell'));
  assert.equal(top({ goal: 'general', level: 'intermediate', schedule: [15, 15, 15, 15, 15, 0, 0] }), 'express');
});

test('sessions fit inside the available time and drop optional work first', () => {
  const program = byId('db_upper_lower');
  const p = profile({ level: 'intermediate', equipment: ['dumbbells', 'bench'] });
  const full = fitSession(program, program.sessions[0], 75, p);
  const short = fitSession(program, program.sessions[0], 30, p);
  assert.ok(full.totalMinutes <= 75);
  assert.ok(short.totalMinutes <= 30);
  assert.ok(short.exercises.length < full.exercises.length);
  assert.ok(short.dropped.length > 0);
  assert.ok(short.exercises.some((e) => e.exercise.id === 'db_bench'));
  assert.ok(!short.exercises.some((e) => e.exercise.p === 'triceps'));
});

test('essential work survives very short windows', () => {
  const c25k = byId('c25k');
  const run = fitSession(c25k, c25k.sessions[0], 15, profile());
  assert.equal(run.exercises[0].exercise.id, 'run_intervals');
  assert.ok(!run.exercises.some((e) => e.exercise.p === 'mobility'));
  assert.ok(run.totalMinutes <= 15);
  const fiveByFive = byId('barbell_5x5');
  const lift = fitSession(fiveByFive, fiveByFive.sessions[0], 10, profile({ equipment: ['barbell', 'bench'] }));
  assert.equal(lift.exercises[0].exercise.id, 'bb_back_squat');
  assert.ok(lift.totalMinutes <= 10);
});

test('timed blocks stretch to use spare time', () => {
  const program = byId('c25k');
  const s20 = fitSession(program, program.sessions[1], 20, profile());
  const s45 = fitSession(program, program.sessions[1], 45, profile());
  assert.ok(s45.totalMinutes > s20.totalMinutes);
  assert.ok(s45.totalMinutes <= 45);
});

test('exercises adapt to equipment and do not repeat within a session', () => {
  const program = byId('foundations');
  const bw = fitSession(program, program.sessions[0], 60, profile());
  assert.ok(bw.exercises.every((e) => e.exercise.needs.length === 0));
  const gym = fitSession(program, program.sessions[0], 60, profile({ equipment: ['barbell', 'bench', 'machines'] }));
  assert.equal(gym.exercises[0].exercise.id, 'bb_back_squat');
  for (const s of [bw, gym]) {
    const names = s.exercises.map((e) => e.exercise.name);
    assert.equal(new Set(names).size, names.length);
  }
});

test('swaps override the default exercise without creating repeats', () => {
  const program = byId('foundations');
  const s = fitSession(program, program.sessions[0], 60, profile({ equipment: ['dumbbells'] }), { 0: 'bw_tempo_squat' });
  assert.equal(s.exercises[0].exercise.id, 'bw_tempo_squat');
  const ppl = byId('ppl');
  const p = profile({ level: 'intermediate', equipment: ['barbell', 'bench', 'dumbbells'] });
  const push = fitSession(ppl, ppl.sessions[0], 90, p, { 2: 'bb_bench' });
  const names = push.exercises.map((e) => e.exercise.name);
  assert.equal(new Set(names).size, names.length);
  assert.ok(!push.exercises[2].alternatives.some((a) => a.id === 'bb_bench'));
});

test('a swapped-in exercise brings its own prescription', () => {
  const kb = byId('kettlebell');
  const p = profile({ equipment: ['kettlebell'] });
  const swing = fitSession(kb, kb.sessions[0], 45, p).exercises[0];
  assert.match(swing.scheme, /swings/);
  const burpee = fitSession(kb, kb.sessions[0], 45, p, { 0: 'burpee' }).exercises[0];
  assert.equal(burpee.exercise.id, 'burpee');
  assert.doesNotMatch(burpee.scheme, /swing/i);
  const ppl = byId('ppl');
  const core = fitSession(ppl, ppl.sessions[1], 90, profile({ level: 'intermediate', equipment: ['dumbbells'] })).exercises.at(-1);
  assert.equal(core.exercise.id, 'dead_bug');
  assert.equal(core.reps, '10 / side');
});

test('training days prefer longer windows and avoid back-to-back days', () => {
  assert.deepEqual(chooseTrainingDays([60, 60, 60, 60, 60, 60, 60], 3, 60), [0, 2, 4]);
  assert.deepEqual(chooseTrainingDays([20, 60, 20, 60, 20, 60, 20], 3, 60), [1, 3, 5]);
  assert.deepEqual(chooseTrainingDays([30, 0, 0, 0, 0, 0, 30], 3, 60), [0, 6]);
});

test('buildWeek rotates sessions and honours per-day overrides', () => {
  const program = byId('foundations');
  const p = profile({ schedule: [45, 0, 45, 0, 45, 0, 0] });
  const plan = buildWeek(program, p, { overrides: { 2: 20, 4: 0 } });
  assert.deepEqual(plan.trainingDays, [0, 2, 4]);
  assert.equal(plan.week[0].templateName, 'Full Body A');
  assert.equal(plan.week[2].templateName, 'Full Body B');
  assert.ok(plan.week[2].session.totalMinutes <= 20);
  assert.equal(plan.week[4].session, null);
  assert.equal(plan.week[4].skipped, true);
});

test('every program produces a valid week for a wide range of schedules', () => {
  const kits = [[], ['barbell'], ['dumbbells'], ['kettlebell'], ['bands'], ['machines'],
    ['dumbbells', 'kettlebell', 'barbell', 'bench', 'pullup_bar', 'bands', 'cardio_machine', 'machines']];
  for (const program of PROGRAMS) for (const equipment of kits) {
    if (missingEquipment(program, equipment).length) continue;
    for (const minutes of [10, 20, 45, 120]) {
      const p = profile({ level: 'advanced', equipment, schedule: [minutes, minutes, 0, minutes, minutes, minutes, minutes] });
      const plan = buildWeek(program, p);
      for (const d of plan.week.filter((x) => x.session)) {
        assert.ok(d.session.exercises.length > 0, `${program.id} ${minutes}`);
        const names = [...d.session.exercises, ...d.session.dropped].map((e) => e.exercise?.name ?? e);
        assert.equal(new Set(names).size, names.length, `${program.id} repeats: ${names}`);
        assert.ok(d.session.totalMinutes <= Math.max(d.minutes, 5) + 1, `${program.id} ${minutes}: ${d.session.totalMinutes}`);
      }
    }
  }
});

test('the exercise library puts every exercise in exactly one category', () => {
  const owners = (p) => CATEGORIES.filter((c) => p in c.patterns).length;
  for (const e of EXERCISES) assert.equal(owners(e.p), 1, `${e.name} (${e.p})`);
  const { count, categories } = browseLibrary();
  assert.equal(count, EXERCISES.length);
  assert.deepEqual(categories.map((c) => c.label), CATEGORIES.map((c) => c.label));
});

test('library filters by category, search text and equipment', () => {
  const legs = browseLibrary({ category: 'legs' });
  assert.deepEqual(legs.categories.map((c) => c.id), ['legs']);
  assert.ok(legs.categories[0].groups.flatMap((g) => g.exercises).every((e) => ['squat', 'lunge', 'deadlift', 'hinge'].includes(e.p)));

  const db = browseLibrary({ query: 'dumbbell press' });
  assert.ok(db.count > 0);
  for (const c of db.categories) for (const g of c.groups) for (const e of g.exercises) assert.match(e.name, /Dumbbell.*Press/i);

  const bodyweight = browseLibrary({ equipment: [] });
  assert.ok(bodyweight.count > 0 && bodyweight.count < EXERCISES.length);
  for (const c of bodyweight.categories) for (const g of c.groups) for (const e of g.exercises) assert.deepEqual(e.needs, []);

  assert.equal(browseLibrary({ query: 'pull', category: 'pull' }).categories.length, 1);
  assert.equal(browseLibrary({ query: 'zzz' }).count, 0);
});
