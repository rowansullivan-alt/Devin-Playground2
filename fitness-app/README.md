# FitMatch

A zero-dependency web app that recommends a workout program based on your **goal**, **equipment** and **time available each day of the week**, then builds a week of workouts that fit each day's time window.

## Run

Requires Node 20+.

```bash
cd fitness-app
npm start      # http://localhost:5173
npm test       # unit tests for the recommendation + scheduling engine
```

## How it works

- `src/data.js` — goals, equipment, an exercise library (grouped by movement pattern, with a no-equipment fallback for every pattern) and 12 program templates.
- `src/engine.js` — pure logic:
  - `recommend()` scores each program on goal fit (incl. optional secondary goal), days/week, session length and experience level; programs missing required equipment are listed separately with what they need.
  - `buildWeek()` picks the best training days (longest windows, avoiding back-to-back days), rotates the program's sessions across them, and `fitSession()` fits each session to that day's minutes — dropping/trimming optional work first and stretching cardio/conditioning blocks to use spare time.
  - Exercises are chosen from what you own and your level; each can be swapped for an alternative.
- `src/library.js` — `browseLibrary()` groups the exercise library into the `CATEGORIES` from `src/data.js` (Legs, Push, Pull, Shoulders, Core, Conditioning, Mobility) and filters it by search text, category and equipment.
- `src/app.js` — UI: the program finder (`#finder`) and the exercise library (`#library`). State is saved in `localStorage`.
