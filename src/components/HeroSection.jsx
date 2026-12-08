import React, { useRef, useState } from 'react';
import { ArrowDown, Flame, Sparkles, Brain, Dumbbell, ShieldCheck, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const HeroSection = ({ onExplore, streakCount, focusBlocks, steps, protein }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const handleScrollClick = () => {
    sounds.playClick();
    if (onExplore) {
      onExplore();
    } else {
      const el = document.getElementById('dashboard');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const togglePlay = () => {
    sounds.playClick();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    sounds.playClick();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative w-full flex flex-col items-center bg-[#141514] text-white overflow-hidden select-none">
      
      {/* ======================================================== */}
      {/* 1. CINEMATIC VIDEO SECTION (UNOBSTRUCTED, CENTER IS CLEAR) */}
      {/* ======================================================== */}
      <div className="relative w-full min-h-[70vh] sm:min-h-[78vh] lg:min-h-[82vh] flex flex-col justify-between items-center overflow-hidden border-b border-slate-800/80">
        
        {/* Full-bleed Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover object-center filter contrast-[1.08] brightness-[0.85] transition-all duration-700"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>

          {/* Gentle cinematic top and bottom vignettes - keeps the center completely open */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141514] via-transparent to-black/75 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/50 pointer-events-none" />
        </div>

        {/* Top Header & Branding (Floating gracefully above the athletes) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-8 sm:pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono tracking-widest text-slate-200 uppercase shadow-card-soft">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-card-soft" />
              <span>Academic Term 2026–27 • Student OS</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-semibold text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Smart Life & Habit Tracker</span>
            </div>
          </div>

          {/* Video Controls (Play/Pause & Sound) */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={togglePlay}
              className="p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white/80 hover:text-white backdrop-blur-md border border-white/10 transition-all text-xs flex items-center gap-1.5"
              title={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="text-[11px] font-mono pr-1">{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              onClick={toggleMute}
              className="p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white/80 hover:text-white backdrop-blur-md border border-white/10 transition-all"
              title={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
          </div>
        </div>

        {/* Center Space is DELIBERATELY UNOBSTRUCTED to showcase the sprinting athletes */}
        <div className="flex-1 w-full pointer-events-none" />

        {/* Bottom Banner Over Video: Clean Title & Motivational Quote */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
              Architect Your Daily <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-emerald-300 font-light">
                University Mastery
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl italic  font-light border-l-2 border-emerald-400/80 pl-3 py-0.5">
              "Consistency is what transforms ordinary habits into extraordinary success"
            </p>
          </div>

          <div className="flex items-center gap-2 self-center sm:self-end">
            <button
              onClick={handleScrollClick}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider uppercase transition-all shadow-card-soft flex items-center gap-2 group cursor-pointer"
            >
              <span>Scroll Down</span>
              <ArrowDown className="w-4 h-4 text-slate-950 group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 2. DEDICATED ACTION SECTION (BELOW THE VIDEO SECTION)     */}
      {/* ======================================================== */}
      <div className="w-full bg-[#F7F5F0] border-b border-[#E2DFD7] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8 flex-wrap">
          
          {/* Main Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={handleScrollClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#141514] hover:bg-[#245445] text-[#F7F5F0] font-bold text-sm tracking-wide shadow-editorial transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Enter Daily Dashboard</span>
              <div className="w-6 h-6 rounded-full bg-[#F7F5F0] text-[#141514] flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
                <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
            </button>

            <a
              href="#pomodoro"
              onClick={() => sounds.playClick()}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 hover:text-white font-semibold text-sm backdrop-blur-md border border-indigo-500/40 transition-all duration-300 flex items-center justify-center gap-2.5 shadow-card-soft"
            >
              <Brain className="w-4 h-4 text-emerald-400" />
              <span>Launch Pomodoro</span>
            </a>
          </div>

          {/* Quick Metrics Bar (Placed cleanly below the video) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 flex-1 basis-full">
            <div className="p-3.5 rounded-xl bg-white border border-[#E2DFD7] flex items-center gap-3 text-left hover:border-[#2F6B58]/40 transition-colors shadow-card">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Flame className="w-4 h-4 fill-emerald-400" />
              </div>
              <div>
                <div className="text-base font-bold font-mono text-[#141514]">{streakCount} Days</div>
                <div className="text-[11px] text-[#8A8C87] font-medium">Active Streak</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E2DFD7] flex items-center gap-3 text-left hover:border-[#2F6B58]/40 transition-colors shadow-card">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                <Brain className="w-4 h-4" />
              </div>
              <div>
                <div className="text-base font-bold font-mono text-[#141514]">{focusBlocks} Blocks</div>
                <div className="text-[11px] text-[#8A8C87] font-medium">Focus Recorded</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E2DFD7] flex items-center gap-3 text-left hover:border-[#C89B3C]/40 transition-colors shadow-card">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                <Dumbbell className="w-4 h-4" />
              </div>
              <div>
                <div className="text-base font-bold font-mono text-[#141514]">{steps.toLocaleString()}</div>
                <div className="text-[11px] text-[#8A8C87] font-medium">Daily Steps</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E2DFD7] flex items-center gap-3 text-left hover:border-[#2F6B58]/40 transition-colors shadow-card">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-base font-bold font-mono text-[#141514]">{protein}g</div>
                <div className="text-[11px] text-[#8A8C87] font-medium">Protein Logged</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
