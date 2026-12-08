import React from 'react';
import { 
  Flame, 
  Shield, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  Dumbbell, 
  Footprints, 
  Utensils, 
  TrendingUp, 
  Award,
  Zap,
  Info
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const DashboardOverview = ({
  streakEngine,
  onToggleGraceShield,
  overallProgress,
  study,
  habits,
  fitness,
  nutrition,
  profile,
  onOpenProfile
}) => {
  const completedHabitsCount = habits.filter(h => h.completed).length;
  const totalHabitsCount = habits.length;
  const habitCompletionRate = totalHabitsCount > 0 ? Math.round((completedHabitsCount / totalHabitsCount) * 100) : 0;

  const stepProgress = Math.min(100, Math.round((fitness.stepsToday / fitness.stepGoal) * 100));
  const studyProgress = Math.min(100, Math.round((study.focusBlocksToday / study.dailyBlockTarget) * 100));
  const proteinProgress = Math.min(100, Math.round((nutrition.meals.reduce((acc, m) => acc + (m.protein || 0), 0) / nutrition.proteinGoal) * 100));
  const calorieConsumed = nutrition.meals.reduce((acc, m) => acc + (m.calories || 0), 0);

  return (
    <section id="dashboard" className="w-full pt-8 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome & University Student Hero Banner (Reflecting Reference Image Aesthetics) */}
        <div className="relative overflow-hidden rounded-3xl bg-[#141514] text-[#F7F5F0] p-6 sm:p-8 border border-[#2A2B29] shadow-editorial">
          {/* Subtle Ambient Radial Highlights */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-6">
              <button 
                onClick={onOpenProfile}
                className="relative group focus:outline-none"
              >
                <img 
                  src={profile.avatar} 
                  alt={profile.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-emerald-500/40 shadow-card-soft group-hover:scale-105 transition-transform" 
                />
                <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 text-slate-950 rounded-full shadow">
                  <Award className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              </button>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl sm:text-2xl tracking-tight text-[#141514]">
                    {profile.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                    Junior • Term 2
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold hidden sm:inline-block">
                    GPA: {profile.stats.gpa}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  {profile.major} • <span className="text-slate-400">{profile.university}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {profile.tags.map((tag) => (
                    <span key={tag} className="text-[11px] font-mono text-emerald-400/90 bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-800/40">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Completion Gauge */}
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/10 self-stretch sm:self-auto justify-between sm:justify-start">
              <div>
                <div className="text-xs text-slate-400 font-medium">Daily Completion</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#141514] flex items-baseline gap-1">
                  <span>{overallProgress}%</span>
                  <span className="text-xs font-semibold text-emerald-400">On Target</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {completedHabitsCount}/{totalHabitsCount} tasks • {study.focusBlocksToday} blocks done
                </div>
              </div>
              
              {/* Circular Gauge Preview */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-700/60"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-400"
                    strokeDasharray={`${overallProgress}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <Zap className="w-5 h-5 text-emerald-400 absolute fill-emerald-400/30" />
              </div>
            </div>
          </div>
        </div>

        {/* STREAK ENGINE & GRACE DAY CONCEPT CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Streak Counter & History */}
          <div className="lg:col-span-8 bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-emerald-500 p-0.5 shadow-card-soft">
                  <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                    <Flame className="w-6 h-6 text-emerald-400 fill-emerald-400 animate-bounce" style={{ animationDuration: '2s' }} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#141514] flex items-center gap-2">
                    <span>Active Streak Engine</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-mono">
                      Level 4
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Calculated daily across study focus, academic checklists & nutrition targets.
                  </p>
                </div>
              </div>

              {/* Big Streak Numbers */}
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono">Current</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span>{streakEngine.currentStreak}</span>
                    <span className="text-sm font-semibold text-slate-400">Days</span>
                  </div>
                </div>
                <div className="w-px h-8 bg-slate-200 dark:bg-slate-700" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono">Personal Best</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <span>{streakEngine.bestStreak}</span>
                    <span className="text-sm font-semibold text-slate-400">Days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Streak Calendar / 7-Day Consistency Visualization */}
            <div className="pt-6">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Last 7 Days Consistency Heatmap</span>
                <span className="text-[11px] font-mono">1 Grace Day Protected On Thursday</span>
              </div>

              <div className="grid grid-cols-7 gap-2 sm:gap-3">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'].map((day, idx) => {
                  const isToday = idx === 6;
                  const isGraceDay = idx === 4; // Thursday
                  const isCompleted = streakEngine.streakHistory[idx] || isToday;

                  return (
                    <div 
                      key={day} 
                      className={`flex flex-col items-center p-3 rounded-2xl border text-center transition-all ${
                        isGraceDay
                          ? 'bg-amber-50/80 border-amber-300 dark:bg-amber-950/40 dark:border-amber-800'
                          : isCompleted
                          ? 'bg-emerald-50/80 border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-800'
                          : 'bg-slate-50 border-slate-200 dark:bg-slate-800/40 dark:border-slate-800'
                      }`}
                    >
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">{day}</span>
                      <div className="my-1">
                        {isGraceDay ? (
                          <Shield className="w-6 h-6 text-amber-500 fill-amber-500/30" />
                        ) : isCompleted ? (
                          <Flame className="w-6 h-6 text-emerald-500 fill-emerald-500" />
                        ) : (
                          <div className="w-6 h-6 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-600" />
                        )}
                      </div>
                      <span className="text-[10px] font-mono mt-1 font-medium text-slate-500 dark:text-slate-400">
                        {isGraceDay ? 'Grace Day' : isCompleted ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grace Days Engine Concept Card (Amber Theme as specified) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-amber-50/90 via-white to-amber-50/40 dark:from-[#F6EEDB] dark:via-[#FFFFFF] dark:to-[#F6EEDB] rounded-3xl p-6 sm:p-7 border border-amber-200/80 dark:border-amber-900/60 shadow-card-soft flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400">
                    <Shield className="w-5 h-5 fill-amber-500/20" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-[#141514]">
                    Grace-Day Engine
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300/80 dark:border-amber-800">
                  {streakEngine.graceDaysAvailable} Left
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                University life has midterm exams, project crunches, and sick days. 
                <strong className="text-amber-700 dark:text-amber-400"> Grace Days</strong> prevent accidental streak resets, keeping motivation intact without demoralizing punishment.
              </p>

              {/* Status Breakdown */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/60 dark:border-amber-900/40 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Available Shields:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400 font-mono">
                    {streakEngine.graceDaysAvailable} Shields
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Shield Status Today:</span>
                  <span className={`font-semibold ${streakEngine.shieldActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                    {streakEngine.shieldActive ? '● Active Protection' : '○ Dormant'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Monthly Refill:</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300">1st of Month (+2)</span>
                </div>
              </div>
            </div>

            {/* Action Toggle */}
            <div className="mt-6 pt-4 border-t border-amber-200/60 dark:border-amber-900/40">
              <button
                onClick={() => {
                  sounds.playAlert();
                  onToggleGraceShield();
                }}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  streakEngine.shieldActive 
                    ? 'bg-amber-500 hover:bg-amber-600 text-[#141514] shadow-card-soft' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>{streakEngine.shieldActive ? 'Streak Shield Is Engaged' : 'Engage Grace Shield For Today'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 CORE EXECUTIVE DASHBOARD METRIC TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Study Blocks */}
          <div className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-card-soft hover:border-indigo-400/50 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                Study Blocks
              </span>
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-[#141514]">
                {study.focusBlocksToday} / {study.dailyBlockTarget}
              </span>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                ({study.totalMinutesToday} mins)
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${studyProgress}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Target: 150m Focus</span>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{studyProgress}%</span>
            </div>
          </div>

          {/* Card 2: Academic Checklist Progress */}
          <div className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-card-soft hover:border-emerald-400/50 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                Habits & Tasks
              </span>
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-[#141514]">
                {completedHabitsCount} / {totalHabitsCount}
              </span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Completed
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${habitCompletionRate}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Daily Routine</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{habitCompletionRate}%</span>
            </div>
          </div>

          {/* Card 3: Fitness & Steps */}
          <div className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-card-soft hover:border-amber-400/50 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                Steps & Cardio
              </span>
              <div className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Footprints className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-[#141514]">
                {fitness.stepsToday.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                / {fitness.stepGoal.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-amber-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${stepProgress}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>{Math.round((fitness.stepsToday * 0.75) / 1000 * 10) / 10} km walked</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">{stepProgress}%</span>
            </div>
          </div>

          {/* Card 4: Nutrition & Fuel */}
          <div className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-card-soft hover:border-emerald-400/50 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                Fuel & Nutrition
              </span>
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <Utensils className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-[#141514]">
                {calorieConsumed}
              </span>
              <span className="text-xs text-slate-400 font-semibold">
                / {nutrition.calorieGoal} kcal
              </span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, Math.round((calorieConsumed / nutrition.calorieGoal) * 100))}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>{nutrition.calorieGoal - calorieConsumed} kcal remaining</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {nutrition.meals.reduce((acc, m) => acc + (m.protein || 0), 0)}g Prot
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
