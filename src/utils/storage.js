// Storage and State Management for Smart Life & Habit Tracker

const STORAGE_KEY = 'smart_life_habit_tracker_v2';

/* Deterministic 90-day seeded history so the analytics, heatmap and league
   have real data on first run. Each day: completed/total tasks, focus
   blocks and minutes, steps, workout minutes, protein and calories. */
const buildHistory = (days = 90) => {
  const out = {};
  const pad = (n) => String(n).padStart(2, '0');
  const now = new Date();
  for (let i = days; i >= 1; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const k = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const s = (i * 7919) % 100; // deterministic pseudo-random per day
    const total = 5 + (s % 2);
    const completed = Math.min(total, 3 + (s % 4));
    const focus = Math.round((s % 5) * 0.9);
    const rest = i % 7 === 0;
    out[k] = {
      totalTasks: total,
      completedTasks: completed,
      focusBlocks: focus,
      focusMinutes: focus * 25,
      steps: rest ? 4000 + (s % 2000) : 6500 + (s % 6000),
      workoutMins: rest ? 0 : 30 + (s % 40),
      protein: 90 + (s % 80),
      calories: 1500 + (s % 900),
      shield: false
    };
  }
  return out;
};

export const initialStudentData = {
  history: buildHistory(),
  projects: [
    {
      id: 'p-1',
      title: 'CS501 Capstone: GNN Paper Reproduction',
      milestones: [
        { id: 'ms-1', title: 'Literature review complete', done: true },
        { id: 'ms-2', title: 'PyTorch baseline reproduced', done: true },
        { id: 'ms-3', title: 'Ablation study run', done: false },
        { id: 'ms-4', title: 'Final write-up & submission', done: false }
      ]
    }
  ],
  goals: [
    { id: 'g-1', title: 'LeetCode problems solved', target: 100, current: 34, step: 5, unit: 'problems', deadline: null },
    { id: 'g-2', title: 'Networking book pages read', target: 240, current: 96, step: 30, unit: 'pages', deadline: null }
  ],
  journal: [
    {
      id: 'j-1',
      date: new Date(Date.now() - 864e5).toISOString(),
      text: 'Longest focus streak of the week today. The 25-minute blocks work better than marathon sessions. Tomorrow: finish the ablation script before the gym.'
    }
  ],
  calendarEvents: [
    {
      id: 'cal-1',
      date: new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10),
      title: 'Midterm — Deep Learning',
      time: '09:00',
      kind: 'exam'
    },
    {
      id: 'cal-2',
      date: new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10),
      title: 'Capstone advisor sync',
      time: '15:30',
      kind: 'class'
    }
  ],
  profile: {
    name: "Emma Richardson",
    university: "State University / CS & Tech",
    major: "B.S. Computer Science & AI",
    year: "Junior — Class of 2027",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    tags: ["#DeanList", "#CodeAndLift", "#ConsistencyIsKey", "#CleanNutrition"],
    stats: {
      age: "20 y.o.",
      weight: "62 kg",
      height: "172 cm",
      bodyFat: "19%",
      gpa: "3.92"
    }
  },
  streakEngine: {
    currentStreak: 14,
    bestStreak: 28,
    graceDaysAvailable: 2,
    graceDaysUsed: 1,
    shieldActive: true,
    lastActiveDate: new Date().toISOString().split('T')[0],
    streakHistory: [true, true, true, true, false, true, true] // last 7 days (false was covered by grace day!)
  },
  study: {
    focusBlocksToday: 4,
    dailyBlockTarget: 6,
    totalMinutesToday: 100,
    activeSubject: "Machine Learning & Algorithms",
    pomodoroPresets: [
      { id: 'focus', name: 'Deep Focus', minutes: 25 },
      { id: 'short', name: 'Short Break', minutes: 5 },
      { id: 'long', name: 'Long Break', minutes: 15 }
    ]
  },
  habits: [
    {
      id: 'h-1',
      title: "Review Linear Algebra (SVD & Eigenvectors)",
      category: "Academic",
      priority: "High",
      estimatedMin: 45,
      completed: true,
      streak: 9
    },
    {
      id: 'h-2',
      title: "Implement Graph Neural Network in PyTorch",
      category: "Academic",
      priority: "High",
      estimatedMin: 60,
      completed: true,
      streak: 6
    },
    {
      id: 'h-3',
      title: "Read 25 Pages of Cognitive Science & Neural Bases",
      category: "Reading",
      priority: "Medium",
      estimatedMin: 30,
      completed: false,
      streak: 14
    },
    {
      id: 'h-4',
      title: "Submit Distributed Systems Weekly Quiz",
      category: "Academic",
      priority: "High",
      estimatedMin: 35,
      completed: false,
      streak: 4
    },
    {
      id: 'h-5',
      title: "Morning 10-Minute Mindfulness & Goal Alignment",
      category: "Mindset",
      priority: "Low",
      estimatedMin: 10,
      completed: true,
      streak: 21
    },
    {
      id: 'h-6',
      title: "Hydrate: Drink 3L Filtered Electrolyte Water",
      category: "Health",
      priority: "Medium",
      estimatedMin: 5,
      completed: true,
      streak: 14
    }
  ],
  fitness: {
    stepGoal: 10000,
    stepsToday: 7850,
    workoutGoalMins: 60,
    workoutMinutesToday: 50,
    workouts: [
      {
        id: 'w-1',
        type: "Strength & Gym",
        name: "Upper Body Hypertrophy & Delts",
        duration: 50,
        calories: 410,
        time: "07:30 AM",
        intensity: "High",
        sets: 16
      }
    ]
  },
  nutrition: {
    calorieGoal: 2300,
    proteinGoal: 145, // in grams
    carbsGoal: 240,   // in grams
    fatGoal: 65,      // in grams
    meals: [
      {
        id: 'm-1',
        category: "Breakfast",
        name: "Whey Protein & Cinnamon Rolled Oats",
        calories: 440,
        protein: 38,
        carbs: 56,
        fat: 8,
        time: "08:15 AM",
        img: "https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 'm-2',
        category: "Lunch",
        name: "Lemon-Herb Butter Salmon & Wild Rice",
        calories: 620,
        protein: 45,
        carbs: 46,
        fat: 20,
        time: "01:15 PM",
        img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 'm-3',
        category: "Snack",
        name: "Greek Yogurt Bowl with Blueberries & Chia",
        calories: 250,
        protein: 24,
        carbs: 22,
        fat: 6,
        time: "04:30 PM",
        img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 'm-4',
        category: "Dinner",
        name: "Spicy Thai Seafood & Veggie Medley",
        calories: 430,
        protein: 42,
        carbs: 16,
        fat: 14,
        time: "07:45 PM",
        img: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  analytics: {
    weekDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    studyHours: [5.2, 6.0, 4.5, 7.2, 5.5, 3.5, 4.5],
    workoutMins: [50, 45, 0, 60, 50, 75, 40],
    nutritionAdherence: [96, 101, 92, 98, 95, 104, 97],
    stepHistory: [9200, 11400, 7800, 10500, 8900, 12600, 7850]
  },
  leaderboard: [
    {
      rank: 1,
      name: "Regina Fly",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      streak: 24,
      stepsFormatted: "2.3m",
      focusScore: 98,
      studyHours: 42.5,
      tag: "Pre-Med / Neuroscience",
      isUser: false
    },
    {
      rank: 2,
      name: "Alex Freedman",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      streak: 21,
      stepsFormatted: "1.8m",
      focusScore: 94,
      studyHours: 38.0,
      tag: "Data Science & Stats",
      isUser: false
    },
    {
      rank: 3,
      name: "Methew Apostol",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      streak: 19,
      stepsFormatted: "1.5m",
      focusScore: 91,
      studyHours: 35.5,
      tag: "Mechanical Engineering",
      isUser: false
    },
    {
      rank: 4,
      name: "Emma Richardson (You)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      streak: 14,
      stepsFormatted: "987k",
      focusScore: 89,
      studyHours: 36.4,
      tag: "Computer Science & AI",
      isUser: true
    },
    {
      rank: 5,
      name: "Jordan Rivera",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
      streak: 12,
      stepsFormatted: "860k",
      focusScore: 85,
      studyHours: 31.0,
      tag: "Biomedical Engineering",
      isUser: false
    }
  ]
};

export const loadStoredData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialStudentData;
    const parsed = JSON.parse(raw);
    // Deep-merge history so a stored state never loses seed history days
    return {
      ...initialStudentData,
      ...parsed,
      history: { ...initialStudentData.history, ...(parsed.history || {}) }
    };
  } catch (err) {
    console.warn("Error loading stored data:", err);
    return initialStudentData;
  }
};

export const saveStoredData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Error saving data to localStorage:", err);
  }
};

export const resetStoredData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error(err);
  }
  return initialStudentData;
};
