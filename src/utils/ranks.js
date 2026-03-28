export const AGE_GROUPS = [
  { min: 5, max: 8, name: 'Rookie', icon: '🌱', color: '#4dd46c' },
  { min: 9, max: 11, name: 'Explorer', icon: '🔭', color: '#4fc3f7' },
  { min: 12, max: 18, name: 'Screen Star', icon: '⭐', color: '#f9d423' },
];

export const DIFF_XP = { easy: 100, medium: 150, hard: 250 };
export const MAX_WRONG = 5;

export function getAgeGroup(age) {
  return (
    AGE_GROUPS.find((g) => age >= g.min && age <= g.max) ||
    AGE_GROUPS[AGE_GROUPS.length - 1]
  );
}

export function getXPForNextGroup(currentGroup) {
  const idx = AGE_GROUPS.findIndex((g) => g.name === currentGroup.name);
  return idx < AGE_GROUPS.length - 1 ? AGE_GROUPS[idx + 1] : null;
}