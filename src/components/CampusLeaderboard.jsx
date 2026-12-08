import React, { useState } from 'react';
import { 
  Trophy, 
  Crown, 
  Flame, 
  Award, 
  Footprints, 
  Brain, 
  Utensils, 
  Zap,
  TrendingUp,
  UserCheck
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const CampusLeaderboard = ({ leaderboard }) => {
  const [boardType, setBoardType] = useState('workout'); // 'workout' | 'study' | 'nutrition'

  const firstPlace = leaderboard.find(u => u.rank === 1);
  const secondPlace = leaderboard.find(u => u.rank === 2);
  const thirdPlace = leaderboard.find(u => u.rank === 3);

  return (
    <div id="leaderboard" className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-500 to-emerald-500 p-0.5 shadow-card-soft">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#141514] flex items-center gap-2">
              <span>Campus League & Student Hall of Fame</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-yellow-100 dark:bg-yellow-950 text-yellow-800 dark:text-yellow-300 font-mono">
                Season 4
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Inspired by healthy peer motivation, campus study rooms, and fitness streaks.
            </p>
          </div>
        </div>

        {/* Tab switcher (Workout / Study / Nutrition) styled after the reference image */}
        <div className="flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 self-start sm:self-auto">
          <button
            onClick={() => {
              sounds.playClick();
              setBoardType('workout');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              boardType === 'workout'
                ? 'bg-emerald-500 text-[#141514] shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>Workout / Steps</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setBoardType('study');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              boardType === 'study'
                ? 'bg-indigo-600 text-[#141514] shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Study Hours</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setBoardType('nutrition');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              boardType === 'nutrition'
                ? 'bg-amber-500 text-[#141514] shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-[#141514]'
            }`}
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Cooking / Diet</span>
          </button>
        </div>
      </div>

      {/* PODIUM & PEDESTAL DISPLAY (Exact homage to user's reference image!) */}
      <div className="py-8 my-4 rounded-3xl bg-[#141514] border border-[#2A2B29] text-[#F7F5F0] relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-lg mx-auto flex items-end justify-center gap-3 sm:gap-6 pt-10 px-4">
          
          {/* 2nd Place (Left Pedestal) */}
          {secondPlace && (
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-2">
                <img
                  src={secondPlace.avatar}
                  alt={secondPlace.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-slate-400/60 shadow-card-soft"
                />
                <div className="absolute -top-2 -right-1 p-1 bg-slate-300 text-slate-900 rounded-full font-bold text-[10px]">
                  🥈
                </div>
              </div>
              <span className="text-xs font-bold text-slate-200 text-center truncate max-w-[100px]">
                {secondPlace.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono mb-2">
                {boardType === 'workout' ? secondPlace.stepsFormatted : `${secondPlace.studyHours}h focus`}
              </span>
              {/* Pedestal Block 2 */}
              <div className="w-full h-24 sm:h-28 rounded-t-2xl bg-gradient-to-t from-slate-800 to-slate-700 flex flex-col items-center justify-center border-t-2 border-slate-400 shadow-md">
                <span className="text-3xl font-extrabold text-slate-300 font-mono">2</span>
              </div>
            </div>
          )}

          {/* 1st Place (Center Tallest Pedestal with Crown) */}
          {firstPlace && (
            <div className="flex-1 flex flex-col items-center -mt-6">
              <Crown className="w-6 h-6 text-yellow-400 animate-bounce mb-1" />
              <div className="relative mb-2">
                <img
                  src={firstPlace.avatar}
                  alt={firstPlace.name}
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-full object-cover ring-4 ring-yellow-400 shadow-card-soft"
                />
                <div className="absolute -top-2 -right-1 p-1 bg-yellow-400 text-slate-950 rounded-full font-bold text-[10px]">
                  🥇
                </div>
              </div>
              <span className="text-sm font-extrabold text-[#141514] text-center truncate max-w-[120px]">
                {firstPlace.name}
              </span>
              <span className="text-[11px] text-emerald-400 font-mono font-semibold mb-2">
                {boardType === 'workout' ? `${firstPlace.stepsFormatted} steps` : `${firstPlace.studyHours}h study`}
              </span>
              {/* Pedestal Block 1 */}
              <div className="w-full h-32 sm:h-36 rounded-t-2xl bg-gradient-to-t from-emerald-600 to-lime-500 flex flex-col items-center justify-center border-t-2 border-yellow-300 shadow-card-soft">
                <span className="text-4xl font-extrabold text-slate-950 font-mono">1</span>
                <span className="text-[10px] uppercase font-bold text-slate-900 tracking-wider">Top Scholar</span>
              </div>
            </div>
          )}

          {/* 3rd Place (Right Pedestal) */}
          {thirdPlace && (
            <div className="flex-1 flex flex-col items-center">
              <div className="relative mb-2">
                <img
                  src={thirdPlace.avatar}
                  alt={thirdPlace.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-amber-600/60 shadow-card-soft"
                />
                <div className="absolute -top-2 -right-1 p-1 bg-amber-600 text-[#141514] rounded-full font-bold text-[10px]">
                  🥉
                </div>
              </div>
              <span className="text-xs font-bold text-slate-200 text-center truncate max-w-[100px]">
                {thirdPlace.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono mb-2">
                {boardType === 'workout' ? thirdPlace.stepsFormatted : `${thirdPlace.studyHours}h focus`}
              </span>
              {/* Pedestal Block 3 */}
              <div className="w-full h-20 sm:h-24 rounded-t-2xl bg-gradient-to-t from-slate-800 to-slate-700 flex flex-col items-center justify-center border-t-2 border-amber-600 shadow-md">
                <span className="text-3xl font-extrabold text-slate-300 font-mono">3</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ALL USERS LEADERBOARD LIST (Homage to reference image with highlighting current user!) */}
      <div className="pt-4">
        <div className="flex items-center justify-between pb-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide font-mono">
            Campus Ranking Table
          </span>
          <span className="text-xs text-slate-400 font-mono">Top 5 Campus Leaders</span>
        </div>

        <div className="space-y-2.5">
          {leaderboard.map((user) => {
            const isSelf = user.isUser;
            return (
              <div
                key={user.rank}
                className={`p-3.5 sm:p-4 rounded-2xl flex items-center justify-between transition-all ${
                  isSelf
                    ? 'bg-emerald-500/15 border-2 border-emerald-500 text-slate-900 dark:text-[#141514] shadow-card-soft'
                    : 'bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  {/* Rank number circle */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs font-mono ${
                    user.rank === 1
                      ? 'bg-yellow-400 text-slate-950'
                      : user.rank === 2
                      ? 'bg-slate-300 text-slate-950'
                      : user.rank === 3
                      ? 'bg-amber-600 text-[#141514]'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {user.rank}
                  </div>

                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold">
                        {user.name}
                      </span>
                      {isSelf && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500 text-[#141514] font-bold font-mono">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{user.tag}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                        <Flame className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                        {user.streak}d streak
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-sm sm:text-base font-extrabold font-mono text-slate-900 dark:text-[#141514]">
                    {boardType === 'workout' 
                      ? user.stepsFormatted 
                      : `${user.studyHours}h`}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {boardType === 'workout' ? 'steps' : 'focus logged'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
