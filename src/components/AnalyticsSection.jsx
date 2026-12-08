import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Brain, 
  Footprints, 
  Utensils, 
  Award,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const AnalyticsSection = ({ analytics, streakEngine }) => {
  const [activeMetric, setActiveMetric] = useState('study'); // 'study' | 'fitness' | 'nutrition'
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const metricsConfig = {
    study: {
      label: 'Study Focus Hours',
      unit: 'hrs',
      color: 'bg-indigo-600',
      activeColor: 'bg-indigo-500',
      textColor: 'text-indigo-600 dark:text-indigo-400',
      data: analytics.studyHours,
      max: 10,
      target: 6.0,
      description: 'Daily recorded Pomodoro focus blocks and academic revision time.'
    },
    fitness: {
      label: 'Campus Steps',
      unit: 'steps',
      color: 'bg-amber-500',
      activeColor: 'bg-amber-400',
      textColor: 'text-amber-600 dark:text-amber-400',
      data: analytics.stepHistory,
      max: 15000,
      target: 10000,
      description: 'Campus walking, cardio, and active daily steps recorded.'
    },
    nutrition: {
      label: 'Nutrition Adherence',
      unit: '%',
      color: 'bg-emerald-500',
      activeColor: 'bg-emerald-400',
      textColor: 'text-emerald-600 dark:text-emerald-400',
      data: analytics.nutritionAdherence,
      max: 120,
      target: 100,
      description: 'Macronutrient and daily calorie target adherence.'
    }
  };

  const curr = metricsConfig[activeMetric];

  // Calculations
  const averageValue = (
    curr.data.reduce((a, b) => a + b, 0) / curr.data.length
  ).toFixed(activeMetric === 'study' ? 1 : 0);

  const bestDayIndex = curr.data.indexOf(Math.max(...curr.data));
  const bestDayName = analytics.weekDays[bestDayIndex];

  return (
    <div id="analytics" className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#141514]">
              Weekly Performance Analytics
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive 7-day correlation of study focus, physical movement, and nutritional discipline.
            </p>
          </div>
        </div>

        {/* Metric Switch Tabs */}
        <div className="flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 self-start sm:self-auto">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('study');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'study'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Study Hours</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('fitness');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'fitness'
                ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>Steps</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveMetric('nutrition');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeMetric === 'nutrition'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Nutrition %</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Weekly Daily Average</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-[#141514] font-mono mt-0.5">
            {averageValue} <span className="text-xs font-normal text-slate-400">{curr.unit}</span>
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% vs previous exam week</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Peak Performance Day</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-[#141514] font-mono mt-0.5">
            {bestDayName} <span className="text-xs font-normal text-slate-400">({Math.max(...curr.data)} {curr.unit})</span>
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 mt-1 font-semibold">
            Highest sustained focus block
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Consistency Health</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
            94% Score
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            {streakEngine.currentStreak}d Streak • 1 Grace Day Active
          </div>
        </div>
      </div>

      {/* Interactive Bar Chart Visualization */}
      <div className="pt-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {curr.label} Over 7 Days
          </span>
          <span className="font-mono text-[11px]">Target Baseline: {curr.target} {curr.unit}</span>
        </div>

        {/* Chart Canvas Area */}
        <div className="h-64 sm:h-72 w-full pt-8 pb-4 flex items-end justify-between gap-2 sm:gap-4 relative border-b border-slate-200 dark:border-slate-800">
          {/* Target Reference Line */}
          <div 
            className="absolute left-0 right-0 border-b-2 border-dashed border-slate-300 dark:border-slate-700 z-0 pointer-events-none"
            style={{ bottom: `${(curr.target / curr.max) * 85}%` }}
          >
            <span className="absolute right-0 -top-4 text-[10px] font-mono text-slate-400 bg-white dark:bg-[#FFFFFF] px-1">
              Target ({curr.target} {curr.unit})
            </span>
          </div>

          {/* Day Bars */}
          {analytics.weekDays.map((day, idx) => {
            const val = curr.data[idx];
            const heightPercent = Math.min(100, Math.max(12, (val / curr.max) * 100));
            const isHovered = hoveredIndex === idx;
            const isToday = idx === 6;

            return (
              <div
                key={day}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-1 flex flex-col items-center h-full justify-end group relative z-10 cursor-pointer"
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-10 bg-slate-900 text-[#141514] text-[11px] font-mono px-2.5 py-1 rounded-lg shadow-card-soft pointer-events-none whitespace-nowrap z-20 animate-fade-in border border-slate-700">
                    <span className="font-bold">{day}: </span>
                    <span>{val} {curr.unit}</span>
                  </div>
                )}

                {/* Animated Pillar */}
                <div 
                  className={`w-full max-w-[42px] rounded-t-xl transition-all duration-300 ${
                    isHovered 
                      ? `${curr.activeColor} shadow-card-soft scale-105` 
                      : isToday 
                      ? `${curr.color} shadow-md` 
                      : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
                  }`}
                  style={{ height: `${heightPercent}%` }}
                />

                {/* Bottom Day Label */}
                <div className="mt-2 text-center">
                  <span className={`text-xs font-semibold block transition-colors ${
                    isToday 
                      ? 'text-indigo-600 dark:text-indigo-400 font-bold' 
                      : 'text-slate-500 dark:text-slate-400'
                  }`}>
                    {day}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 block -mt-0.5">
                    {val}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
