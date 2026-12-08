import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Shield, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Sparkles, 
  CheckCircle2, 
  RotateCcw,
  Menu,
  X
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const Navbar = ({
  streakCount,
  graceDays,
  overallProgress,
  isDarkMode,
  setIsDarkMode,
  soundEnabled,
  setSoundEnabled,
  onResetDemoData,
  onOpenProfile,
  profile
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Overview', href: '#dashboard' },
    { name: 'Study & Pomodoro', href: '#pomodoro' },
    { name: 'Academic Tasks', href: '#habits' },
    { name: 'Fitness & Steps', href: '#fitness' },
    { name: 'Diet & Macros', href: '#nutrition' },
    { name: 'Projects', href: '#projects' },
    { name: 'Goals & Journal', href: '#goals' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'Campus Ranks', href: '#leaderboard' },
  ];

  const handleNavClick = (href) => {
    sounds.playClick();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md shadow-card-soft border-b border-[#E2DFD7]' 
          : 'bg-[#F7F5F0]/80 backdrop-blur-md border-b border-[#E2DFD7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#"
          onClick={() => sounds.playClick()}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#141514] p-1.5 shadow-card group-hover:scale-105 transition-transform">
            <div className="w-full h-full flex items-center justify-center">
              <Flame className="w-5 h-5 text-emerald-400 fill-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base sm:text-lg tracking-tight text-[#141514] font-serif">
                Smart Life
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded bg-[#2F6B58] text-[#F7F5F0] border border-[#2F6B58]">
                OS
              </span>
            </div>
            <p className="text-[11px] text-[#8A8C87] -mt-1 hidden sm:block">
              Habit & Productivity Tracker
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#5C5E5A]">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="px-3 py-2 rounded-lg text-[#5C5E5A] hover:text-[#141514] hover:bg-[#EFECE6] transition-colors"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Streak Pill */}
          <div 
            title="Current Streak Count (Active)"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E3EDE8] text-[#2F6B58] border border-[#E3EDE8] text-xs font-bold shadow-sm"
          >
            <Flame className="w-3.5 h-3.5 fill-[#2F6B58] text-[#2F6B58]" />
            <span>{streakCount}d</span>
          </div>

          {/* Grace Days Shield Pill */}
          <div 
            title={`${graceDays} Grace Day Shields Available to Protect Your Streak`}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/70 text-amber-300 border border-amber-800/80 text-xs font-semibold shadow-sm"
          >
            <Shield className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
            <span>{graceDays} Grace</span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              sounds.toggleSound(next);
              sounds.playClick();
            }}
            className="p-2 rounded-lg text-[#8A8C87] hover:text-[#141514] hover:bg-[#EFECE6] transition-colors"
            title={soundEnabled ? "Mute interactive sounds" : "Enable sound effects"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Dark Mode Indicator / Toggle */}
          <div
            className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-[#E2DFD7] text-slate-300 text-xs font-mono"
            title="Dark Theme Active Across All Pages"
          >
            <Moon className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/30" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400">Dark</span>
          </div>

          {/* Presentation Demo Preset Reset Button */}
          <button
            onClick={() => {
              sounds.playStreak();
              onResetDemoData();
            }}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 dark:bg-indigo-950/70 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800/80 rounded-lg transition-colors"
            title="Load Academic Presentation Demo state"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Demo State</span>
          </button>

          {/* Student Avatar button */}
          <button
            onClick={() => {
              sounds.playClick();
              onOpenProfile();
            }}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full border border-slate-200 dark:border-[#E2DFD7] hover:border-indigo-400 transition-colors group"
          >
            <img 
              src={profile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"}
              alt="Profile"
              className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-500"
            />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 hidden xl:inline">
              {profile?.name?.split(' ')[0]}
            </span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2DFD7] px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800 flex items-center justify-between"
            >
              <span>{link.name}</span>
              <span className="text-xs text-indigo-400">→</span>
            </button>
          ))}
          <div className="pt-3 border-t border-[#E2DFD7] flex items-center justify-between">
            <span className="text-xs text-slate-400">Presentation Ready</span>
            <button
              onClick={() => {
                sounds.playStreak();
                onResetDemoData();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-semibold text-indigo-400 px-3 py-1.5 rounded-md bg-indigo-950 border border-indigo-800"
            >
              Reload Demo State
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
