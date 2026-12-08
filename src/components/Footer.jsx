import React from 'react';
import { Flame, Heart, Sparkles, GraduationCap, Github } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              </div>
            </div>
            <div>
              <span className="font-bold text-base text-[#141514] tracking-tight font-serif">
                Smart Life & Habit Tracker
              </span>
              <p className="text-xs text-slate-400">
                The Daily Operating System for High-Performing University Students
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <a 
              href="#dashboard" 
              onClick={() => sounds.playClick()}
              className="hover:text-emerald-400 transition-colors"
            >
              Dashboard
            </a>
            <a 
              href="#pomodoro" 
              onClick={() => sounds.playClick()}
              className="hover:text-indigo-400 transition-colors"
            >
              Pomodoro
            </a>
            <a 
              href="#habits" 
              onClick={() => sounds.playClick()}
              className="hover:text-emerald-400 transition-colors"
            >
              Habit Checklist
            </a>
            <a 
              href="#fitness" 
              onClick={() => sounds.playClick()}
              className="hover:text-amber-400 transition-colors"
            >
              Fitness & Steps
            </a>
            <a 
              href="#nutrition" 
              onClick={() => sounds.playClick()}
              className="hover:text-emerald-400 transition-colors"
            >
              Diet & Nutrition
            </a>
            <a 
              href="#analytics" 
              onClick={() => sounds.playClick()}
              className="hover:text-indigo-400 transition-colors"
            >
              Analytics
            </a>
            <a 
              href="#leaderboard" 
              onClick={() => sounds.playClick()}
              className="hover:text-yellow-400 transition-colors"
            >
              Campus League
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>Designed for University Academic Presentation Demos • Built with React & Vite</span>
          </div>

          <p className="italic text-slate-400 text-center sm:text-right">
            "Consistency is what transforms ordinary habits into extraordinary success"
          </p>
        </div>

      </div>
    </footer>
  );
};
