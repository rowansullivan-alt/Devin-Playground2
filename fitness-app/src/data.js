export const GOALS = [
  { id: 'muscle', label: 'Build muscle', blurb: 'Add size and shape' },
  { id: 'strength', label: 'Get stronger', blurb: 'Lift heavier, move better' },
  { id: 'fat_loss', label: 'Lose fat', blurb: 'Burn calories, keep muscle' },
  { id: 'endurance', label: 'Boost endurance', blurb: 'Run, ride, go longer' },
  { id: 'general', label: 'General fitness', blurb: 'Healthy, balanced, capable' },
  { id: 'mobility', label: 'Mobility & flexibility', blurb: 'Move freely, feel better' },
];

export const LEVELS = [
  { id: 'beginner', label: 'Beginner', blurb: '< 6 months consistent training' },
  { id: 'intermediate', label: 'Intermediate', blurb: '6 months – 2 years' },
  { id: 'advanced', label: 'Advanced', blurb: '2+ years, comfortable with heavy lifts' },
];

export const EQUIPMENT = [
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'kettlebell', label: 'Kettlebell' },
  { id: 'barbell', label: 'Barbell & rack' },
  { id: 'bench', label: 'Bench' },
  { id: 'pullup_bar', label: 'Pull-up bar' },
  { id: 'bands', label: 'Resistance bands' },
  { id: 'cardio_machine', label: 'Cardio machine (bike/rower/treadmill)' },
  { id: 'machines', label: 'Cables & machines' },
];

export const EQUIPMENT_PRESETS = [
  { id: 'none', label: 'No equipment', equipment: [] },
  { id: 'home', label: 'Home basics', equipment: ['dumbbells', 'bands', 'pullup_bar'] },
  { id: 'gym', label: 'Full gym', equipment: EQUIPMENT.map((e) => e.id) },
];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const MINUTE_OPTIONS = [0, 10, 15, 20, 30, 45, 60, 75, 90, 120];

// Exercise library sections, each listing its movement patterns in display order.
export const CATEGORIES = [
  { id: 'legs', label: 'Legs', patterns: { squat: 'Squat', lunge: 'Lunge & split squat', deadlift: 'Deadlift & hip thrust', hinge: 'Hip hinge' } },
  { id: 'push', label: 'Push', patterns: { push_h: 'Chest press', push_v: 'Overhead press', triceps: 'Triceps' } },
  { id: 'pull', label: 'Pull', patterns: { pull_v: 'Vertical pull', pull_h: 'Row', biceps: 'Biceps' } },
  { id: 'shoulders', label: 'Shoulders', patterns: { delts: 'Raises & rear delts' } },
  { id: 'core', label: 'Core', patterns: { core: 'Core stability', carry: 'Carries & crawls' } },
  { id: 'conditioning', label: 'Conditioning', patterns: { conditioning: 'HIIT', cardio_intervals: 'Cardio intervals', cardio_steady: 'Steady cardio' } },
  { id: 'mobility', label: 'Mobility', patterns: { mobility: 'Stretches & flows' } },
];

// Within a pattern, exercises are listed in order of preference; the first one the
// user has equipment (and experience) for is chosen. Every pattern ends with a
// no-equipment, beginner-friendly fallback. `rx` is the exercise's own prescription,
// used when it replaces a slot's preferred exercise (`ex`).
export const EXERCISES = [
  { id: 'bb_back_squat', name: 'Barbell Back Squat', p: 'squat', needs: ['barbell'] },
  { id: 'leg_press', name: 'Leg Press', p: 'squat', needs: ['machines'] },
  { id: 'db_goblet_squat', name: 'Dumbbell Goblet Squat', p: 'squat', needs: ['dumbbells'] },
  { id: 'kb_goblet_squat', name: 'Kettlebell Goblet Squat', p: 'squat', needs: ['kettlebell'] },
  { id: 'band_squat', name: 'Banded Squat', p: 'squat', needs: ['bands'] },
  { id: 'bw_tempo_squat', name: 'Bodyweight Tempo Squat', p: 'squat', needs: [] },

  { id: 'bb_deadlift', name: 'Barbell Deadlift', p: 'deadlift', needs: ['barbell'] },
  { id: 'db_deadlift', name: 'Dumbbell Deadlift', p: 'deadlift', needs: ['dumbbells'] },
  { id: 'kb_deadlift', name: 'Kettlebell Deadlift', p: 'deadlift', needs: ['kettlebell'] },
  { id: 'sl_hip_thrust', name: 'Single-Leg Hip Thrust', p: 'deadlift', needs: [] },

  { id: 'bb_rdl', name: 'Barbell Romanian Deadlift', p: 'hinge', needs: ['barbell'] },
  { id: 'db_rdl', name: 'Dumbbell Romanian Deadlift', p: 'hinge', needs: ['dumbbells'] },
  { id: 'kb_rdl', name: 'Kettlebell Romanian Deadlift', p: 'hinge', needs: ['kettlebell'] },
  { id: 'cable_pull_through', name: 'Cable Pull-Through', p: 'hinge', needs: ['machines'] },
  { id: 'band_good_morning', name: 'Banded Good Morning', p: 'hinge', needs: ['bands'] },
  { id: 'sl_rdl', name: 'Single-Leg RDL (bodyweight)', p: 'hinge', needs: [] },
  { id: 'glute_bridge', name: 'Glute Bridge', p: 'hinge', needs: [] },

  { id: 'db_bulgarian', name: 'Dumbbell Bulgarian Split Squat', p: 'lunge', needs: ['dumbbells'] },
  { id: 'kb_reverse_lunge', name: 'Kettlebell Reverse Lunge', p: 'lunge', needs: ['kettlebell'] },
  { id: 'bb_reverse_lunge', name: 'Barbell Reverse Lunge', p: 'lunge', needs: ['barbell'], minLevel: 'intermediate' },
  { id: 'bw_bulgarian', name: 'Bulgarian Split Squat (bodyweight)', p: 'lunge', needs: [] },
  { id: 'reverse_lunge', name: 'Reverse Lunge', p: 'lunge', needs: [] },

  { id: 'bb_bench', name: 'Barbell Bench Press', p: 'push_h', needs: ['barbell', 'bench'] },
  { id: 'db_bench', name: 'Dumbbell Bench Press', p: 'push_h', needs: ['dumbbells', 'bench'] },
  { id: 'machine_chest_press', name: 'Machine Chest Press', p: 'push_h', needs: ['machines'] },
  { id: 'db_floor_press', name: 'Dumbbell Floor Press', p: 'push_h', needs: ['dumbbells'] },
  { id: 'band_chest_press', name: 'Banded Chest Press', p: 'push_h', needs: ['bands'] },
  { id: 'push_up', name: 'Push-Up', p: 'push_h', needs: [] },
  { id: 'incline_push_up', name: 'Incline Push-Up', p: 'push_h', needs: [] },

  { id: 'bb_ohp', name: 'Barbell Overhead Press', p: 'push_v', needs: ['barbell'] },
  { id: 'db_shoulder_press', name: 'Seated Dumbbell Shoulder Press', p: 'push_v', needs: ['dumbbells'] },
  { id: 'machine_shoulder_press', name: 'Machine Shoulder Press', p: 'push_v', needs: ['machines'] },
  { id: 'kb_press', name: 'Kettlebell Overhead Press', p: 'push_v', needs: ['kettlebell'] },
  { id: 'band_ohp', name: 'Banded Overhead Press', p: 'push_v', needs: ['bands'] },
  { id: 'pike_push_up', name: 'Pike Push-Up', p: 'push_v', needs: [] },

  { id: 'pull_up', name: 'Pull-Up', p: 'pull_v', needs: ['pullup_bar'], minLevel: 'intermediate' },
  { id: 'lat_pulldown', name: 'Lat Pulldown', p: 'pull_v', needs: ['machines'] },
  { id: 'band_pull_up', name: 'Band-Assisted Pull-Up', p: 'pull_v', needs: ['pullup_bar', 'bands'] },
  { id: 'negative_pull_up', name: 'Negative Pull-Up', p: 'pull_v', needs: ['pullup_bar'] },
  { id: 'band_pulldown', name: 'Banded Lat Pulldown', p: 'pull_v', needs: ['bands'] },
  { id: 'prone_ytw', name: 'Prone Y-T-W Raise', p: 'pull_v', needs: [] },

  { id: 'bb_row', name: 'Barbell Bent-Over Row', p: 'pull_h', needs: ['barbell'] },
  { id: 'cable_row', name: 'Seated Cable Row', p: 'pull_h', needs: ['machines'] },
  { id: 'db_row', name: 'One-Arm Dumbbell Row', p: 'pull_h', needs: ['dumbbells'] },
  { id: 'kb_row', name: 'Kettlebell Row', p: 'pull_h', needs: ['kettlebell'] },
  { id: 'band_row', name: 'Banded Row', p: 'pull_h', needs: ['bands'] },
  { id: 'inverted_row', name: 'Inverted Row (sturdy table or bar)', p: 'pull_h', needs: [] },

  { id: 'db_lateral_raise', name: 'Dumbbell Lateral Raise', p: 'delts', needs: ['dumbbells'] },
  { id: 'cable_lateral_raise', name: 'Cable Lateral Raise', p: 'delts', needs: ['machines'] },
  { id: 'band_face_pull', name: 'Banded Face Pull', p: 'delts', needs: ['bands'] },
  { id: 'bb_upright_row', name: 'Barbell Wide-Grip Upright Row', p: 'delts', needs: ['barbell'] },
  { id: 'prone_t_raise', name: 'Prone T-Raise', p: 'delts', needs: [] },

  { id: 'db_curl', name: 'Dumbbell Curl', p: 'biceps', needs: ['dumbbells'] },
  { id: 'bb_curl', name: 'Barbell Curl', p: 'biceps', needs: ['barbell'] },
  { id: 'cable_curl', name: 'Cable Curl', p: 'biceps', needs: ['machines'] },
  { id: 'band_curl', name: 'Banded Curl', p: 'biceps', needs: ['bands'] },
  { id: 'chin_up', name: 'Chin-Up', p: 'biceps', needs: ['pullup_bar'], minLevel: 'intermediate' },
  { id: 'towel_curl', name: 'Towel Isometric Curl', p: 'biceps', needs: [] },

  { id: 'cable_pushdown', name: 'Cable Triceps Pushdown', p: 'triceps', needs: ['machines'] },
  { id: 'db_oh_ext', name: 'Dumbbell Overhead Triceps Extension', p: 'triceps', needs: ['dumbbells'] },
  { id: 'cg_bench', name: 'Close-Grip Bench Press', p: 'triceps', needs: ['barbell', 'bench'] },
  { id: 'band_pushdown', name: 'Banded Triceps Pushdown', p: 'triceps', needs: ['bands'] },
  { id: 'chair_dip', name: 'Chair Dip', p: 'triceps', needs: [] },
  { id: 'diamond_push_up', name: 'Diamond Push-Up', p: 'triceps', needs: [] },

  { id: 'hanging_knee_raise', name: 'Hanging Knee Raise', p: 'core', needs: ['pullup_bar'], rx: '10–12' },
  { id: 'cable_pallof', name: 'Cable Pallof Press', p: 'core', needs: ['machines'], rx: '10 / side' },
  { id: 'band_pallof', name: 'Banded Pallof Press', p: 'core', needs: ['bands'], rx: '10 / side' },
  { id: 'dead_bug', name: 'Dead Bug', p: 'core', needs: [], rx: '10 / side' },
  { id: 'plank', name: 'Plank', p: 'core', needs: [], rx: '30–45 s' },
  { id: 'side_plank', name: 'Side Plank', p: 'core', needs: [], rx: '20–30 s / side' },

  { id: 'db_farmer', name: "Dumbbell Farmer's Carry", p: 'carry', needs: ['dumbbells'] },
  { id: 'kb_farmer', name: "Kettlebell Farmer's Carry", p: 'carry', needs: ['kettlebell'] },
  { id: 'bear_crawl', name: 'Bear Crawl', p: 'carry', needs: [] },

  { id: 'kb_swing', name: 'Kettlebell Swing', p: 'conditioning', needs: ['kettlebell'], rx: '30 s on / 30 s off' },
  { id: 'db_thruster', name: 'Dumbbell Thruster', p: 'conditioning', needs: ['dumbbells'], rx: '30 s on / 30 s off' },
  { id: 'machine_sprint', name: 'Bike/Rower Sprints', p: 'conditioning', needs: ['cardio_machine'], rx: '20 s sprint / 40 s easy' },
  { id: 'burpee', name: 'Burpees', p: 'conditioning', needs: [], rx: '30 s on / 30 s off' },
  { id: 'mountain_climber', name: 'Mountain Climbers', p: 'conditioning', needs: [], rx: '40 s on / 20 s off' },
  { id: 'jump_squat', name: 'Squat Jumps', p: 'conditioning', needs: [], rx: '30 s on / 30 s off' },

  { id: 'machine_steady', name: 'Steady Bike/Rower/Treadmill', p: 'cardio_steady', needs: ['cardio_machine'] },
  { id: 'run_walk', name: 'Easy Run or Brisk Walk', p: 'cardio_steady', needs: [] },

  { id: 'machine_intervals', name: 'Bike/Rower Intervals', p: 'cardio_intervals', needs: ['cardio_machine'], rx: '30 s hard / 60 s easy' },
  { id: 'run_intervals', name: 'Run/Walk Intervals', p: 'cardio_intervals', needs: [], rx: 'Jog 1–3 min / walk 1–2 min' },

  { id: 'worlds_greatest', name: "World's Greatest Stretch", p: 'mobility', needs: [], rx: '5 reps / side, slow' },
  { id: 'hip_90_90', name: '90/90 Hip Switches', p: 'mobility', needs: [], rx: '8 switches, controlled' },
  { id: 'cat_cow', name: 'Cat-Cow', p: 'mobility', needs: [], rx: '10 slow reps' },
  { id: 'thoracic_rotation', name: 'Open-Book Thoracic Rotation', p: 'mobility', needs: [], rx: '8 reps / side' },
  { id: 'couch_stretch', name: 'Couch Stretch', p: 'mobility', needs: [], rx: '60 s / side' },
  { id: 'deep_squat_hold', name: 'Deep Squat Hold', p: 'mobility', needs: [], rx: 'Accumulate 2–3 min' },
  { id: 'band_dislocate', name: 'Band Shoulder Pass-Through', p: 'mobility', needs: ['bands'], rx: '10–15 reps' },
  { id: 'wall_slide', name: 'Wall Slides', p: 'mobility', needs: [], rx: '10–12 reps' },
  { id: 'hamstring_floss', name: 'Supine Hamstring Floss', p: 'mobility', needs: [], rx: '10 reps / side' },
  { id: 'childs_pose', name: "Child's Pose Breathing", p: 'mobility', needs: [], rx: '10 deep breaths' },
];

// Strength slot: fixed sets × reps with rest (seconds). Timed slot: a [min, max]
// minute range that stretches to fill the available time.
// pri 1 = essential, 2 = important, 3 = optional (first dropped when short on time).
const S = (p, sets, reps, rest, pri = 1, extra = {}) => ({ p, sets, reps, rest, pri, ...extra });
const T = (p, min, max, scheme, pri = 1, extra = {}) => ({ p, timed: true, minutes: [min, max], scheme, pri, ...extra });

export const PROGRAMS = [
  {
    id: 'foundations',
    name: 'Full-Body Foundations',
    summary: 'Two alternating full-body workouts that teach the key movement patterns and build a base of strength.',
    goals: { general: 1, strength: 0.7, muscle: 0.7, fat_loss: 0.5, endurance: 0.3, mobility: 0.2 },
    levels: ['beginner'],
    days: [2, 4],
    minutes: [30, 60],
    requires: [],
    sessions: [
      { name: 'Full Body A', slots: [
        S('squat', 3, '8–10', 90), S('push_h', 3, '8–10', 90), S('pull_h', 3, '10', 90),
        S('hinge', 2, '10', 75, 2), S('core', 2, '30–45 s', 45, 3, { ex: 'plank' }),
      ] },
      { name: 'Full Body B', slots: [
        S('hinge', 3, '8–10', 90), S('push_v', 3, '8–10', 90), S('pull_v', 3, '8–10', 90),
        S('lunge', 2, '10 / leg', 75, 2), S('core', 2, '10 / side', 45, 3, { ex: 'dead_bug' }),
      ] },
    ],
  },
  {
    id: 'bodyweight',
    name: 'Anywhere Bodyweight Strength',
    summary: 'No gear, no excuses. Progressive bodyweight training you can do in a living room, hotel or park.',
    goals: { general: 0.9, muscle: 0.6, fat_loss: 0.6, strength: 0.5, endurance: 0.4, mobility: 0.3 },
    levels: ['beginner', 'intermediate'],
    days: [2, 5],
    minutes: [20, 45],
    requires: [],
    uses: ['pullup_bar', 'bands'],
    sessions: [
      { name: 'Lower + Push', slots: [
        S('squat', 3, '12–15', 60), S('push_h', 3, 'Max − 2 reps', 75), S('lunge', 3, '10 / leg', 60),
        S('push_v', 2, '8–12', 60, 2), S('core', 2, '30–45 s', 45, 3, { ex: 'plank' }),
      ] },
      { name: 'Hinge + Pull', slots: [
        S('hinge', 3, '12–15', 60), S('pull_h', 3, '8–12', 75), S('pull_v', 3, '10', 60),
        S('core', 2, '10 / side', 45, 2, { ex: 'dead_bug' }),
        T('conditioning', 4, 8, '30 s on / 30 s off', 3, { ex: 'burpee' }),
      ] },
    ],
  },
  {
    id: 'db_upper_lower',
    name: 'Dumbbell Upper / Lower Hypertrophy',
    summary: 'A muscle-building split built entirely around dumbbells — ideal for a home gym.',
    goals: { muscle: 1, strength: 0.6, general: 0.6, fat_loss: 0.4, endurance: 0.1 },
    levels: ['intermediate', 'advanced'],
    days: [3, 4],
    minutes: [45, 75],
    requires: ['dumbbells'],
    uses: ['dumbbells', 'bench', 'pullup_bar', 'bands'],
    sessions: [
      { name: 'Upper', slots: [
        S('push_h', 4, '8–12', 90), S('pull_h', 4, '8–12', 90), S('push_v', 3, '10–12', 75),
        S('pull_v', 3, '8–12', 75, 2), S('delts', 3, '12–15', 45, 2),
        S('biceps', 2, '12–15', 45, 3), S('triceps', 2, '12–15', 45, 3),
      ] },
      { name: 'Lower', slots: [
        S('squat', 4, '8–12', 90), S('hinge', 3, '10–12', 90), S('lunge', 3, '10 / leg', 75),
        S('core', 3, '10 / side', 45, 2, { ex: 'dead_bug' }), S('carry', 3, '30–40 m', 60, 3),
      ] },
    ],
  },
  {
    id: 'barbell_5x5',
    name: 'Barbell Strength Base (5×5)',
    summary: 'Classic linear progression: add a little weight every session on the big compound lifts.',
    goals: { strength: 1, muscle: 0.7, general: 0.5, fat_loss: 0.3 },
    levels: ['beginner', 'intermediate'],
    days: [2, 3],
    minutes: [45, 90],
    requires: ['barbell'],
    sessions: [
      { name: 'Workout A', slots: [
        S('squat', 5, '5', 180, 1, { ex: 'bb_back_squat' }), S('push_h', 5, '5', 180), S('pull_h', 5, '5', 150),
        S('core', 3, '30–45 s', 45, 3, { ex: 'plank' }),
      ] },
      { name: 'Workout B', slots: [
        S('squat', 5, '5', 180, 1, { ex: 'bb_back_squat' }), S('push_v', 5, '5', 180), S('deadlift', 2, '5', 180),
        S('pull_v', 3, '6–8', 120, 2), S('core', 2, '10 / side', 45, 3, { ex: 'dead_bug' }),
      ] },
    ],
  },
  {
    id: 'powerbuilding',
    name: 'Powerbuilding 4-Day',
    summary: 'Heavy strength days paired with higher-volume muscle days for lifters who want both.',
    goals: { strength: 0.9, muscle: 0.9, general: 0.4, fat_loss: 0.3 },
    levels: ['intermediate', 'advanced'],
    days: [4, 4],
    minutes: [60, 90],
    requires: ['barbell'],
    sessions: [
      { name: 'Upper Strength', slots: [
        S('push_h', 4, '4–6', 180), S('pull_h', 4, '6–8', 120), S('push_v', 3, '6–8', 120, 2),
        S('pull_v', 3, '8–10', 90, 2), S('triceps', 2, '10–12', 60, 3), S('biceps', 2, '10–12', 60, 3),
      ] },
      { name: 'Lower Strength', slots: [
        S('squat', 4, '4–6', 180), S('hinge', 3, '6–8', 120), S('lunge', 3, '8 / leg', 90, 2),
        S('core', 3, '10–12', 60, 3, { ex: 'hanging_knee_raise' }),
      ] },
      { name: 'Upper Volume', slots: [
        S('push_v', 4, '8–10', 90), S('pull_v', 4, '8–12', 90), S('push_h', 3, '10–12', 75, 2, { variant: 1 }),
        S('pull_h', 3, '10–12', 75, 2, { variant: 1 }), S('delts', 3, '12–15', 45, 2),
        S('biceps', 2, '12–15', 45, 3), S('triceps', 2, '12–15', 45, 3),
      ] },
      { name: 'Lower Volume', slots: [
        S('deadlift', 3, '3–5', 180), S('squat', 3, '10–12', 90, 1, { variant: 1 }), S('lunge', 3, '10 / leg', 75, 2),
        S('carry', 3, '30–40 m', 60, 3), S('core', 3, '10 / side', 45, 3, { ex: 'side_plank' }),
      ] },
    ],
  },
  {
    id: 'ppl',
    name: 'Push / Pull / Legs',
    summary: 'The bodybuilding staple. Run it once (3 days) or twice (6 days) per week.',
    goals: { muscle: 1, strength: 0.6, general: 0.4, fat_loss: 0.3 },
    levels: ['intermediate', 'advanced'],
    days: [3, 6],
    minutes: [45, 90],
    requires: [],
    requiresAny: ['dumbbells', 'barbell', 'machines'],
    sessions: [
      { name: 'Push', slots: [
        S('push_h', 4, '6–10', 120), S('push_v', 3, '8–12', 90), S('push_h', 3, '10–12', 75, 2, { variant: 1 }),
        S('delts', 3, '12–15', 45, 2), S('triceps', 3, '10–12', 60, 3),
      ] },
      { name: 'Pull', slots: [
        S('pull_v', 4, '6–10', 120), S('pull_h', 3, '8–12', 90), S('pull_h', 3, '10–12', 75, 2, { variant: 1 }),
        S('biceps', 3, '10–12', 60, 2), S('core', 3, '10–12', 45, 3, { ex: 'hanging_knee_raise' }),
      ] },
      { name: 'Legs', slots: [
        S('squat', 4, '6–10', 150), S('hinge', 3, '8–10', 120), S('lunge', 3, '10 / leg', 75, 2),
        S('core', 3, '10 / side', 45, 3, { ex: 'dead_bug' }),
      ] },
    ],
  },
  {
    id: 'metcon',
    name: 'Fat-Loss Metabolic Circuits',
    summary: 'Short-rest strength circuits plus intervals to maximise calorie burn while keeping muscle.',
    goals: { fat_loss: 1, general: 0.8, endurance: 0.7, muscle: 0.3, strength: 0.3 },
    levels: ['beginner', 'intermediate', 'advanced'],
    days: [3, 5],
    minutes: [20, 45],
    requires: [],
    sessions: [
      { name: 'Circuit A', slots: [
        S('squat', 3, '12', 30), S('push_h', 3, '10–15', 30), S('pull_h', 3, '12', 30),
        T('conditioning', 6, 12, '40 s on / 20 s off', 1), S('core', 2, '30–45 s', 30, 3, { ex: 'plank' }),
      ] },
      { name: 'Circuit B', slots: [
        S('lunge', 3, '10 / leg', 30), S('push_v', 3, '10–12', 30), S('hinge', 3, '12–15', 30),
        T('cardio_intervals', 6, 15, '30 s hard / 60 s easy', 1), S('core', 2, '10 / side', 30, 3, { ex: 'dead_bug' }),
      ] },
      { name: 'Steady Cardio + Core', slots: [
        T('cardio_steady', 20, 35, 'Zone 2 — conversational pace'),
        S('core', 3, '10 / side', 30, 2, { ex: 'side_plank' }), S('carry', 3, '30–40 m', 45, 3),
      ] },
    ],
  },
  {
    id: 'kettlebell',
    name: 'Kettlebell Conditioning',
    summary: 'One bell, total body. Swings, presses and squats for strength-endurance and fat loss.',
    goals: { fat_loss: 0.9, general: 0.9, endurance: 0.8, strength: 0.5, muscle: 0.4 },
    levels: ['beginner', 'intermediate'],
    days: [2, 4],
    minutes: [20, 45],
    requires: ['kettlebell'],
    uses: ['kettlebell', 'bands', 'pullup_bar'],
    sessions: [
      { name: 'Swing & Press', slots: [
        T('conditioning', 6, 12, 'EMOM: 15 swings each minute', 1, { ex: 'kb_swing' }),
        S('squat', 4, '10', 60), S('push_v', 3, '8 / side', 60), S('pull_h', 3, '10 / side', 60, 2),
        S('carry', 3, '30–40 m', 45, 3),
      ] },
      { name: 'Hinge & Lunge', slots: [
        S('deadlift', 4, '10', 60), S('lunge', 3, '8 / leg', 60), S('push_h', 3, '10–15', 60),
        S('pull_v', 3, '8–10', 60, 2), T('conditioning', 4, 10, '30 s swings / 30 s rest', 3, { ex: 'kb_swing' }),
      ] },
    ],
  },
  {
    id: 'c25k',
    name: 'Run Starter: Couch to 5K',
    summary: 'Run/walk intervals that build up to 30 minutes of continuous running. No gear beyond shoes.',
    goals: { endurance: 1, fat_loss: 0.7, general: 0.7, mobility: 0.2 },
    levels: ['beginner'],
    days: [3, 4],
    minutes: [20, 45],
    requires: [],
    uses: ['cardio_machine'],
    sessions: [
      { name: 'Run/Walk Intervals', slots: [
        T('cardio_intervals', 15, 30, 'Jog 1–3 min / walk 1–2 min — add jog time each week', 1, { ex: 'run_intervals' }),
        T('mobility', 3, 8, '30–60 s per side', 3, { ex: 'couch_stretch' }),
      ] },
      { name: 'Easy Aerobic', slots: [
        T('cardio_steady', 15, 35, 'Easy pace — you should be able to talk'),
        T('mobility', 3, 8, '30–60 s per side', 3, { ex: 'hamstring_floss' }),
      ] },
    ],
  },
  {
    id: 'hybrid',
    name: 'Hybrid Athlete: Strength + Endurance',
    summary: 'Lift, run and condition in one balanced week — strong and fit, no compromises.',
    goals: { general: 1, endurance: 0.9, strength: 0.7, fat_loss: 0.6, muscle: 0.5 },
    levels: ['intermediate', 'advanced'],
    days: [4, 6],
    minutes: [40, 75],
    requires: [],
    sessions: [
      { name: 'Strength A', slots: [
        S('squat', 4, '5–6', 150), S('push_h', 4, '6–8', 120), S('pull_h', 3, '8–10', 90),
        S('core', 3, '10 / side', 45, 3, { ex: 'dead_bug' }),
      ] },
      { name: 'Intervals', slots: [
        T('cardio_intervals', 20, 35, 'Repeat 3 min hard / 2 min easy'),
        T('mobility', 5, 10, 'Flow through hips & T-spine', 3, { ex: 'worlds_greatest' }),
      ] },
      { name: 'Strength B', slots: [
        S('deadlift', 4, '4–6', 150), S('push_v', 3, '6–8', 120), S('pull_v', 3, '6–10', 90),
        S('carry', 3, '30–40 m', 60, 3),
      ] },
      { name: 'Long Aerobic', slots: [T('cardio_steady', 30, 60, 'Zone 2 — steady and conversational')] },
      { name: 'Mixed Conditioning', slots: [
        T('conditioning', 10, 20, '40 s on / 20 s off'), S('lunge', 3, '10 / leg', 60, 2),
        S('core', 3, '30–45 s', 45, 3, { ex: 'side_plank' }),
      ] },
    ],
  },
  {
    id: 'express',
    name: 'Express 20: Minimum Effective Dose',
    summary: 'Short, dense full-body sessions for busy weeks. Big results from 15–25 minutes.',
    goals: { general: 0.9, fat_loss: 0.8, strength: 0.5, muscle: 0.5, endurance: 0.5 },
    levels: ['beginner', 'intermediate', 'advanced'],
    days: [3, 6],
    minutes: [10, 25],
    requires: [],
    sessions: [
      { name: 'Express A', slots: [
        S('squat', 3, '10', 45), S('push_h', 3, '10', 45), S('pull_h', 3, '10', 45),
        T('conditioning', 3, 6, '20 s on / 10 s off (Tabata)', 2),
      ] },
      { name: 'Express B', slots: [
        S('hinge', 3, '10', 45), S('push_v', 3, '10', 45), S('pull_v', 3, '10', 45),
        T('conditioning', 3, 6, '20 s on / 10 s off (Tabata)', 2, { variant: 1 }),
      ] },
    ],
  },
  {
    id: 'mobility',
    name: 'Mobility & Recovery Flow',
    summary: 'Gentle daily flows to loosen hips, spine and shoulders. Great alone or alongside training.',
    goals: { mobility: 1, general: 0.6, endurance: 0.1 },
    levels: ['beginner', 'intermediate', 'advanced'],
    days: [2, 7],
    minutes: [10, 30],
    requires: [],
    noWarmup: true,
    sessions: [
      { name: 'Hips & Lower Body', slots: [
        T('mobility', 2, 5, '5 reps / side, slow', 1, { ex: 'worlds_greatest' }),
        T('mobility', 2, 5, '8 switches, controlled', 1, { ex: 'hip_90_90' }),
        T('mobility', 2, 5, '60 s / side', 2, { ex: 'couch_stretch' }),
        T('mobility', 2, 5, '10 reps / side', 2, { ex: 'hamstring_floss' }),
        T('mobility', 2, 5, 'Accumulate 2–3 min', 3, { ex: 'deep_squat_hold' }),
      ] },
      { name: 'Spine & Shoulders', slots: [
        T('mobility', 2, 5, '10 slow reps', 1, { ex: 'cat_cow' }),
        T('mobility', 2, 5, '8 reps / side', 1, { ex: 'thoracic_rotation' }),
        T('mobility', 2, 5, '10–15 reps', 2, { ex: 'band_dislocate' }),
        T('mobility', 2, 5, '10–12 reps', 2, { ex: 'wall_slide' }),
        T('mobility', 2, 5, '10 deep breaths', 3, { ex: 'childs_pose' }),
      ] },
    ],
  },
];
