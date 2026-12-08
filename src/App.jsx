import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  loadStoredData, 
  saveStoredData, 
  resetStoredData, 
  initialStudentData 
} from './utils/storage';
import { sounds } from './utils/soundEffects';
import { computeStreak, bestStreak, analyticsFromHistory, userLeagueRow, todayKey, dayKey } from './utils/metrics';

// Components
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DashboardOverview } from './components/DashboardOverview';
import { PomodoroTimer } from './components/PomodoroTimer';
import { AcademicHabits } from './components/AcademicHabits';
import { FitnessTracker } from './components/FitnessTracker';
import { NutritionTracker } from './components/NutritionTracker';
import { AnalyticsSection } from './components/AnalyticsSection';
import { CampusLeaderboard } from './components/CampusLeaderboard';
import { StudentProfileModal } from './components/StudentProfileModal';
import { Projects } from './components/Projects';
import { Goals } from './components/Goals';
import { Journal } from './components/Journal';
import { Footer } from './components/Footer';

export default function App() {
  const [data, setData] = useState(() => loadStoredData());
  const [isDarkMode, setIsDarkMode] = useState(true); // Permanent dark mode default as requested
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // Sync state to LocalStorage
  useEffect(() => {
    saveStoredData(data);
  }, [data]);

  // Mirror today's board state into the daily history (single source of truth
  // for streaks, analytics, heatmap and league). Runs whenever board data
  // changes; only writes when the entry actually differs.
  useEffect(() => {
    const k = todayKey();
    const entry = {
      totalTasks: data.habits.length,
      completedTasks: data.habits.filter((h) => h.completed).length,
      focusBlocks: data.study.focusBlocksToday,
      focusMinutes: data.study.totalMinutesToday,
      steps: data.fitness.stepsToday,
      workoutMins: data.fitness.workoutMinutesToday,
      protein: data.nutrition.meals.reduce((a, m) => a + (m.protein || 0), 0),
      calories: data.nutrition.meals.reduce((a, m) => a + (m.calories || 0), 0),
      shield: data.streakEngine.shieldActive
    };
    const cur = data.history?.[k];
    if (cur && JSON.stringify(cur) === JSON.stringify(entry)) return;
    setData((prev) => ({
      ...prev,
      history: { ...prev.history, [k]: entry }
    }));
  }, [
    data.habits,
    data.study.focusBlocksToday,
    data.study.totalMinutesToday,
    data.fitness.stepsToday,
    data.fitness.workoutMinutesToday,
    data.fitness.workouts,
    data.nutrition.meals,
    data.streakEngine.shieldActive
  ]);

  // Derived values, computed from history on every render
  const liveStreak = computeStreak(data.history, data.streakEngine.shieldActive);
  const liveBest = Math.max(bestStreak(data.history, data.streakEngine.shieldActive), data.streakEngine.bestStreak);
  const liveStreakEngine = {
    ...data.streakEngine,
    currentStreak: liveStreak,
    bestStreak: liveBest,
    streakHistory: Array.from({ length: 7 }, (_, idx) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - idx));
      const e = data.history[dayKey(d)];
      return e ? (e.shield || (e.totalTasks > 0 ? e.completedTasks / e.totalTasks >= 0.75 : e.focusBlocks >= 4)) : false;
    })
  };
  const liveAnalytics = { ...data.analytics, ...analyticsFromHistory(data.history, data.nutrition) };
  const liveLeaderboard = data.leaderboard.map((u) =>
    u.isUser ? { ...u, ...userLeagueRow(data.history, data.profile, liveStreak, data.streakEngine.graceDaysUsed) } : u
  );

  // Permanently enforce dark mode on root HTML
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
  }, []);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  // Calculate overall completion percentage
  const calculateOverallProgress = () => {
    // 1. Habits (35%)
    const completedHabits = data.habits.filter(h => h.completed).length;
    const totalHabits = data.habits.length;
    const habitScore = totalHabits > 0 ? (completedHabits / totalHabits) * 35 : 0;

    // 2. Study Blocks (25%)
    const studyScore = Math.min(25, (data.study.focusBlocksToday / data.study.dailyBlockTarget) * 25);

    // 3. Fitness: Steps & Workouts (20%)
    const stepRatio = Math.min(1, data.fitness.stepsToday / data.fitness.stepGoal);
    const workoutRatio = data.fitness.workouts.length > 0 ? 1 : 0;
    const fitnessScore = (stepRatio * 0.6 + workoutRatio * 0.4) * 20;

    // 4. Nutrition: Protein & Calories (20%)
    const totalProtein = data.nutrition.meals.reduce((sum, m) => sum + (m.protein || 0), 0);
    const totalCal = data.nutrition.meals.reduce((sum, m) => sum + (m.calories || 0), 0);
    const proteinRatio = Math.min(1, totalProtein / data.nutrition.proteinGoal);
    const calRatio = Math.min(1, totalCal / data.nutrition.calorieGoal);
    const nutritionScore = (proteinRatio * 0.6 + calRatio * 0.4) * 20;

    return Math.round(habitScore + studyScore + fitnessScore + nutritionScore);
  };

  const overallProgress = calculateOverallProgress();

  // Streak & Grace Shield Handler
  const handleToggleGraceShield = () => {
    setData((prev) => {
      const isCurrentlyActive = prev.streakEngine.shieldActive;
      const nextActive = !isCurrentlyActive;
      
      let nextAvailable = prev.streakEngine.graceDaysAvailable;
      let nextUsed = prev.streakEngine.graceDaysUsed;

      if (nextActive) {
        if (nextAvailable > 0) {
          nextAvailable -= 1;
          nextUsed += 1;
          showNotification("Grace Shield activated. Your streak is safely frozen today.");
        } else {
          showNotification("No Grace Day shields remaining this month.");
          return prev;
        }
      } else {
        nextAvailable += 1;
        nextUsed = Math.max(0, nextUsed - 1);
        showNotification("Grace Shield disengaged.");
      }

      return {
        ...prev,
        streakEngine: {
          ...prev.streakEngine,
          shieldActive: nextActive,
          graceDaysAvailable: nextAvailable,
          graceDaysUsed: nextUsed
        }
      };
    });
  };

  // Pomodoro Focus Completion
  const handleCompleteFocusBlock = (minutes, subject) => {
    setData((prev) => {
      const newBlocks = prev.study.focusBlocksToday + 1;
      const newMins = prev.study.totalMinutesToday + minutes;
      showNotification(`25m focus block recorded for "${subject}"!`);

      return {
        ...prev,
        study: {
          ...prev.study,
          focusBlocksToday: newBlocks,
          totalMinutesToday: newMins,
          activeSubject: subject
        }
      };
    });
  };

  // Habits Handlers
  const handleToggleHabit = (id) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id === id) {
          const nextState = !h.completed;
          return {
            ...h,
            completed: nextState,
            streak: nextState ? h.streak + 1 : Math.max(0, h.streak - 1)
          };
        }
        return h;
      })
    }));
  };

  const handleAddHabit = (newHabit) => {
    setData((prev) => ({
      ...prev,
      habits: [
        {
          id: `h-${Date.now()}`,
          ...newHabit,
          completed: false,
          streak: 1
        },
        ...prev.habits
      ]
    }));
    showNotification(`Academic Task "${newHabit.title}" created.`);
  };

  const handleDeleteHabit = (id) => {
    setData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id)
    }));
    showNotification("Task removed.");
  };

  // Fitness Handlers
  const handleAddSteps = (amount) => {
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        stepsToday: prev.fitness.stepsToday + amount
      }
    }));
    showNotification(`+${amount.toLocaleString()} steps logged!`);
  };

  const handleLogWorkout = (workout) => {
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        workoutMinutesToday: prev.fitness.workoutMinutesToday + workout.duration,
        workouts: [{ id: `w-${Date.now()}`, ...workout }, ...prev.fitness.workouts]
      }
    }));
    showNotification(`Workout "${workout.name}" logged successfully!`);
  };

  const handleDeleteWorkout = (id) => {
    setData((prev) => ({
      ...prev,
      fitness: {
        ...prev.fitness,
        workouts: prev.fitness.workouts.filter((w) => w.id !== id)
      }
    }));
  };

  // Nutrition Handlers
  const handleAddMeal = (meal) => {
    setData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        meals: [{ id: `m-${Date.now()}`, ...meal }, ...prev.nutrition.meals]
      }
    }));
    showNotification(`Logged "${meal.name}" (${meal.protein}g protein).`);
  };

  const handleDeleteMeal = (id) => {
    setData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        meals: prev.nutrition.meals.filter((m) => m.id !== id)
      }
    }));
  };

  // Demo Presentation Reset
  const handleResetDemoData = () => {
    const fresh = resetStoredData();
    setData({ ...fresh });
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.5 }
    });
    showNotification("✨ Academic Presentation Demo Data Reloaded!");
  };

  const handleUpdateProfile = (newProfile) => {
    setData((prev) => ({
      ...prev,
      profile: newProfile
    }));
    showNotification("Student profile updated.");
  };


  // Projects, Goals, Journal
  const handleAddProject = (project) => {
    setData((prev) => ({ ...prev, projects: [project, ...prev.projects] }));
    showNotification(`Project "${project.title}" created.`);
  };
  const handleToggleMilestone = (projectId, milestoneId) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, milestones: p.milestones.map((m) => (m.id === milestoneId ? { ...m, done: !m.done } : m)) }
          : p
      )
    }));
  };
  const handleDeleteProject = (id) => {
    setData((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
    showNotification("Project removed.");
  };
  const handleAddGoal = (goal) => {
    setData((prev) => ({ ...prev, goals: [goal, ...prev.goals] }));
    showNotification(`Goal set: "${goal.title}".`);
  };
  const handleUpdateGoal = (id, value) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, current: value } : g))
    }));
  };
  const handleDeleteGoal = (id) => {
    setData((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== id) }));
    showNotification("Goal removed.");
  };
  const handleAddEntry = (entry) => {
    setData((prev) => ({ ...prev, journal: [entry, ...prev.journal] }));
    showNotification("Journal entry saved.");
  };
  const handleDeleteEntry = (id) => {
    setData((prev) => ({ ...prev, journal: prev.journal.filter((j) => j.id !== id) }));
  };

  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalProteinLogged = data.nutrition.meals.reduce((acc, m) => acc + (m.protein || 0), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#141514] transition-colors duration-300">
      
      {/* Toast Notification Alert */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white border border-slate-700 shadow-editorial text-xs font-semibold flex items-center gap-2 animate-bounce">
          <span>{notification}</span>
        </div>
      )}

      {/* Hero Video & Dedicated Sub-Section Action Bar */}
      <HeroSection 
        onExplore={scrollToDashboard}
        streakCount={data.streakEngine.currentStreak}
        focusBlocks={data.study.focusBlocksToday}
        steps={data.fitness.stepsToday}
        protein={totalProteinLogged}
      />

      {/* Main SaaS App Bar (Dark Obsidian) */}
      <Navbar
        streakCount={data.streakEngine.currentStreak}
        graceDays={data.streakEngine.graceDaysAvailable}
        overallProgress={overallProgress}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        onResetDemoData={handleResetDemoData}
        onOpenProfile={() => setProfileModalOpen(true)}
        profile={data.profile}
      />

      {/* Main Tracking Dashboard Body - All Dark Obsidian Aesthetic */}
      <main className="flex-1 space-y-12 pb-16 bg-[#F7F5F0]">
        
        {/* Core Section 2: Dashboard Overview & Streak Engine */}
        <DashboardOverview
          streakEngine={liveStreakEngine}
          onToggleGraceShield={handleToggleGraceShield}
          overallProgress={overallProgress}
          study={data.study}
          habits={data.habits}
          fitness={data.fitness}
          nutrition={data.nutrition}
          profile={data.profile}
          onOpenProfile={() => setProfileModalOpen(true)}
        />

        {/* Core Section 3: Study Planner & Productivity Tracker */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <PomodoroTimer
            study={data.study}
            onCompleteFocusBlock={handleCompleteFocusBlock}
          />

          <AcademicHabits
            habits={data.habits}
            onToggleHabit={handleToggleHabit}
            onAddHabit={handleAddHabit}
            onDeleteHabit={handleDeleteHabit}
          />
        </div>

        {/* Core Section 4: Fitness & Workout Goals */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FitnessTracker
            fitness={data.fitness}
            onAddSteps={handleAddSteps}
            onLogWorkout={handleLogWorkout}
            onDeleteWorkout={handleDeleteWorkout}
          />
        </div>

        {/* Core Section 5: Diet & Nutrition Monitor */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NutritionTracker
            nutrition={data.nutrition}
            onAddMeal={handleAddMeal}
            onDeleteMeal={handleDeleteMeal}
          />
        </div>

        {/* Core Section 6: Analytics & Charts */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnalyticsSection
            analytics={liveAnalytics}
            streakEngine={liveStreakEngine}
          />
        </div>


        {/* Projects, Goals, Journal */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Projects
            projects={data.projects || []}
            onAddProject={handleAddProject}
            onToggleMilestone={handleToggleMilestone}
            onDeleteProject={handleDeleteProject}
          />
          <Goals
            goals={data.goals || []}
            onAddGoal={handleAddGoal}
            onUpdateGoal={handleUpdateGoal}
            onDeleteGoal={handleDeleteGoal}
          />
          <Journal
            entries={data.journal || []}
            onAddEntry={handleAddEntry}
            onDeleteEntry={handleDeleteEntry}
          />
        </div>

        {/* Campus Leaderboard (Homage to Reference Image) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CampusLeaderboard
            leaderboard={liveLeaderboard}
          />
        </div>

      </main>

      {/* Student Profile Modal */}
      <StudentProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={data.profile}
        onUpdateProfile={handleUpdateProfile}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
