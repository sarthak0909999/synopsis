/* Derived metrics: every number the UI shows about progress is computed
   from the persisted daily history, never stored as an editable field. */

export const dayKey = (d) => {
  const t = d instanceof Date ? d : new Date(d);
  const pad = (n) => String(n).padStart(2, '0');
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
};

export const todayKey = () => dayKey(new Date());

/* A day qualifies toward the streak when the board was meaningfully done:
   at least 75% of logged tasks, or 4+ focus blocks on a task-light day.
   A spent grace shield also qualifies (the streak was frozen, not broken). */
export const dayQualified = (entry) => {
  if (!entry) return false;
  if (entry.shield) return true;
  if (entry.totalTasks > 0) return entry.completedTasks / entry.totalTasks >= 0.75;
  return (entry.focusBlocks || 0) >= 4;
};

/* Streak counts backwards from today. Today is treated as open: an
   unqualified today does not break the chain, it just does not extend it.
   Days with a shield count. */
export const computeStreak = (history, shieldActive = false) => {
  const keys = Object.keys(history).sort();
  const set = new Map(keys.map((k) => [k, history[k]]));
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = dayKey(cursor);
    const entry = set.get(key);
    const isToday = i === 0;
    if (entry && (dayQualified(entry) || (isToday && shieldActive))) {
      streak++;
    } else if (!isToday) {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

export const bestStreak = (history, shieldActive = false) => {
  const keys = Object.keys(history).sort();
  let best = computeStreak(history, shieldActive);
  let run = 0;
  keys.forEach((k) => {
    if (dayQualified(history[k])) {
      run++;
      best = Math.max(best, run);
    } else {
      run = 0;
    }
  });
  return best;
};

/* Last n days as arrays for the analytics charts. */
export const weeklySeries = (history, n = 7) => {
  const days = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() - (n - 1));
  for (let i = 0; i < n; i++) {
    days.push({
      key: dayKey(cursor),
      label: cursor.toLocaleDateString('en-GB', { weekday: 'short' }),
      entry: history[dayKey(cursor)] || null
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
};

export const analyticsFromHistory = (history, goals) => {
  const week = weeklySeries(history, 7);
  const proteinGoal = goals?.proteinGoal || 145;
  const arr = (get) => week.map((d) => (d.entry ? get(d.entry) : 0));
  return {
    weekDays: week.map((d) => d.label),
    studyHours: arr((e) => +((e.focusMinutes || 0) / 60).toFixed(1)),
    workoutMins: arr((e) => e.workoutMins || 0),
    nutritionAdherence: arr((e) =>
      e.protein ? Math.min(120, Math.round((e.protein / proteinGoal) * 100)) : 0
    ),
    stepHistory: arr((e) => e.steps || 0)
  };
};

export const formatSteps = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}m`;
  if (n >= 1e3) return `${Math.round(n / 1e3)}k`;
  return String(n);
};

/* The user's own league row, computed from the last 7 days. */
export const userLeagueRow = (history, profile, streakNow, shieldsUsed) => {
  const week = weeklySeries(history, 7);
  const steps = week.reduce((a, d) => a + (d.entry?.steps || 0), 0);
  const studyHours = +(
    week.reduce((a, d) => a + (d.entry?.focusMinutes || 0), 0) / 60
  ).toFixed(1);
  const qualified = week.filter((d) => dayQualified(d.entry)).length;
  const focusScore = Math.round((qualified / 7) * 100);
  return {
    name: `${profile.name} (You)`,
    avatar: profile.avatar,
    streak: streakNow,
    stepsFormatted: formatSteps(steps),
    focusScore,
    studyHours,
    tag: profile.major || 'Student',
    isUser: true,
    weeklySteps: steps
  };
};
