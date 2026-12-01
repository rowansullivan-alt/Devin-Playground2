import { CATEGORIES, EXERCISES } from './data.js';

// Groups the exercise library into categories and movement patterns, keeping
// only exercises that match the search text, the chosen category, and (when
// `equipment` is given) the user's gear.
export function browseLibrary({ query = '', category = 'all', equipment = null } = {}) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (ex, cat, patternLabel) => {
    if (equipment && !ex.needs.every((n) => equipment.includes(n))) return false;
    const text = `${ex.name} ${patternLabel} ${cat.label}`.toLowerCase();
    return words.every((w) => text.includes(w));
  };
  const categories = CATEGORIES
    .filter((c) => category === 'all' || c.id === category)
    .map((c) => ({
      ...c,
      groups: Object.entries(c.patterns)
        .map(([p, label]) => ({ pattern: p, label, exercises: EXERCISES.filter((e) => e.p === p && matches(e, c, label)) }))
        .filter((g) => g.exercises.length),
    }))
    .filter((c) => c.groups.length);
  const count = categories.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.exercises.length, 0), 0);
  return { categories, count };
}

export function categoryCounts() {
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, EXERCISES.filter((e) => e.p in c.patterns).length]));
}
