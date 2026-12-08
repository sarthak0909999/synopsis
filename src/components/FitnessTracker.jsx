import React, { useState } from 'react';
import { 
  Dumbbell, 
  Footprints, 
  Flame, 
  Plus, 
  Timer, 
  Check, 
  TrendingUp, 
  Activity, 
  Zap,
  Trash2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export const FitnessTracker = ({ fitness, onAddSteps, onLogWorkout, onDeleteWorkout }) => {
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);
  const [workoutType, setWorkoutType] = useState('Strength & Gym');
  const [workoutName, setWorkoutName] = useState('');
  const [duration, setDuration] = useState(45);
  const [intensity, setIntensity] = useState('High');
  const [sets, setSets] = useState(12);

  const stepPercent = Math.min(100, Math.round((fitness.stepsToday / fitness.stepGoal) * 100));
  const estimatedKm = (fitness.stepsToday * 0.00075).toFixed(1);
  const estimatedStepKcal = Math.round(fitness.stepsToday * 0.04);

  const workoutTypes = [
    'Strength & Gym',
    'Running / Cardio',
    'HIIT & Circuit',
    'Yoga & Mobility',
    'Swimming',
    'Calisthenics'
  ];

  const handleStepAdd = (amount) => {
    sounds.playClick();
    onAddSteps(amount);
    if (fitness.stepsToday + amount >= fitness.stepGoal && fitness.stepsToday < fitness.stepGoal) {
      sounds.playSuccess();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleWorkoutSubmit = (e) => {
    e.preventDefault();
    if (!workoutName.trim()) return;

    sounds.playSuccess();
    const estCalories = Math.round(duration * (intensity === 'High' ? 9.5 : intensity === 'Medium' ? 7 : 5));

    onLogWorkout({
      type: workoutType,
      name: workoutName.trim(),
      duration: Number(duration),
      intensity,
      sets: Number(sets) || 0,
      calories: estCalories,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setWorkoutName('');
    setShowWorkoutForm(false);
  };

  return (
    <div id="fitness" className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#141514]">
              Fitness & Movement Goals
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Campus step tracking, weight training, and active university recovery sessions.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowWorkoutForm(!showWorkoutForm);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[#141514] text-xs font-semibold shadow-card-soft transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{showWorkoutForm ? 'Close Form' : 'Log Workout Session'}</span>
        </button>
      </div>

      {/* Main Grid: Steps Widget + Workout Logger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        
        {/* STEP COUNTER TRACKER WIDGET */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-white to-amber-50/20 dark:from-[#EFECE6] dark:via-[#FFFFFF] dark:to-[#FFFFFF] rounded-2xl p-6 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <Footprints className="w-4 h-4 text-amber-500" />
                Step Counter Engine
              </span>
              <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                {stepPercent}% Goal
              </span>
            </div>

            {/* Visual Circular Step Ring */}
            <div className="relative w-44 h-44 mx-auto my-3 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-slate-200/70 dark:stroke-slate-800"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-amber-500 transition-all duration-700"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (stepPercent / 100) * 264}
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <Footprints className="w-5 h-5 text-amber-500 mb-0.5" />
                <span className="text-3xl font-extrabold text-slate-900 dark:text-[#141514] font-mono tracking-tight">
                  {fitness.stepsToday.toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-400">
                  / {fitness.stepGoal.toLocaleString()} Target
                </span>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 gap-2 my-4 text-center">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-400">Est. Distance</div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200 font-mono">{estimatedKm} km</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <div className="text-[11px] text-slate-400">Energy Burn</div>
                <div className="text-sm font-bold text-amber-600 dark:text-amber-400 font-mono">~{estimatedStepKcal} kcal</div>
              </div>
            </div>
          </div>

          {/* Quick Step Increment Buttons */}
          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800">
            <span className="text-[11px] text-slate-400 block mb-2">Quick Add Campus Steps:</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleStepAdd(500)}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 transition-colors"
              >
                +500
              </button>
              <button
                onClick={() => handleStepAdd(1000)}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 transition-colors"
              >
                +1,000
              </button>
              <button
                onClick={() => handleStepAdd(2500)}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-[#141514] shadow-sm transition-colors"
              >
                +2,500
              </button>
            </div>
          </div>
        </div>

        {/* WORKOUT SESSION LOGGER & HISTORY */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          
          {/* Workout Form (if opened) */}
          {showWorkoutForm && (
            <form onSubmit={handleWorkoutSubmit} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-indigo-100 dark:border-indigo-900/60 space-y-4">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wide">
                Log New Exercise Session
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Workout Discipline</label>
                  <select
                    value={workoutType}
                    onChange={(e) => setWorkoutType(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  >
                    {workoutTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Workout Title / Routine</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Leg Day: Squats & Romanian Deadlifts"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Duration (min)</label>
                  <input
                    type="number"
                    min="10"
                    max="240"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Intensity</label>
                  <select
                    value={intensity}
                    onChange={(e) => setIntensity(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  >
                    <option value="High">High (Vigorous)</option>
                    <option value="Medium">Medium (Moderate)</option>
                    <option value="Low">Low (Light/Mobility)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Total Sets</label>
                  <input
                    type="number"
                    min="0"
                    max="60"
                    value={sets}
                    onChange={(e) => setSets(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWorkoutForm(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-[#141514]"
                >
                  Save Workout Log
                </button>
              </div>
            </form>
          )}

          {/* Workout History Card List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide font-mono">
                Today's Workout Sessions ({fitness.workouts.length})
              </span>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                {fitness.workouts.reduce((acc, w) => acc + w.duration, 0)} Active Minutes
              </span>
            </div>

            <div className="space-y-3">
              {fitness.workouts.length === 0 ? (
                <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-xs">
                  No workouts logged yet today. Click "Log Workout Session" to record your gym or run!
                </div>
              ) : (
                fitness.workouts.map((w) => (
                  <div
                    key={w.id}
                    className="p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between group hover:border-amber-400/50 transition-all"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
                        <Activity className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-[#141514]">
                            {w.name}
                          </h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                            {w.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1">
                          <span className="flex items-center gap-1 font-mono">
                            <Timer className="w-3 h-3" />
                            {w.duration} mins
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-mono font-semibold">
                            <Flame className="w-3 h-3 fill-amber-500 text-amber-500" />
                            {w.calories} kcal
                          </span>
                          {w.sets > 0 && (
                            <>
                              <span>•</span>
                              <span className="font-mono">{w.sets} sets</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                        {w.time}
                      </span>
                      <button
                        onClick={() => {
                          sounds.playClick();
                          onDeleteWorkout(w.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-red-500 transition-all"
                        title="Delete workout"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Fitness Goal Summary Banner */}
          <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-300">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-500" />
              <span>Campus Fitness Target: 60 Active Mins / 10k Steps</span>
            </div>
            <span className="font-bold font-mono">
              {fitness.workouts.reduce((acc, w) => acc + w.duration, 0) >= 60 ? "✓ Daily Goal Achieved!" : "In Progress"}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
