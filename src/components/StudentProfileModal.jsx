import React, { useState } from 'react';
import { 
  X, 
  Award, 
  GraduationCap, 
  Heart, 
  Dumbbell, 
  Brain, 
  Edit3, 
  Check, 
  ShieldCheck,
  Flame,
  Activity
} from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export const StudentProfileModal = ({ isOpen, onClose, profile, onUpdateProfile }) => {
  if (!isOpen) return null;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name,
    major: profile.major,
    university: profile.university,
    age: profile.stats.age,
    weight: profile.stats.weight,
    height: profile.stats.height,
    bodyFat: profile.stats.bodyFat,
    gpa: profile.stats.gpa,
  });

  const handleSave = (e) => {
    e.preventDefault();
    sounds.playSuccess();
    onUpdateProfile({
      ...profile,
      name: formData.name,
      major: formData.major,
      university: formData.university,
      stats: {
        ...profile.stats,
        age: formData.age,
        weight: formData.weight,
        height: formData.height,
        bodyFat: formData.bodyFat,
        gpa: formData.gpa
      }
    });
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#FFFFFF] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-editorial overflow-hidden">
        
        {/* Modal Top Banner (Dark Luxe inspired by reference image 3rd screen) */}
        <div className="relative h-44 bg-[#141514] flex items-end justify-between p-6">
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-300 hover:text-[#141514] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Avatar with glow ring */}
          <div className="relative -mb-12 flex items-center gap-4">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-24 h-24 rounded-2xl object-cover ring-4 ring-emerald-500 shadow-card-soft"
            />
            <div className="text-[#141514] pb-1">
              <h3 className="text-lg font-bold">{profile.name}</h3>
              <p className="text-xs text-slate-300">{profile.year}</p>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              setIsEditing(!isEditing);
            }}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#141514] backdrop-blur-md border border-white/20 flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel' : 'Edit Stats'}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="pt-16 p-6 space-y-6">
          
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Student Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 mb-1 block">GPA</label>
                  <input
                    type="text"
                    value={formData.gpa}
                    onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-500 mb-1 block">Major & Department</label>
                <input
                  type="text"
                  value={formData.major}
                  onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 mb-1 block">Age</label>
                  <input
                    type="text"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 mb-1 block">Weight</label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 mb-1 block">Height</label>
                  <input
                    type="text"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-slate-500 mb-1 block">Body Fat</label>
                  <input
                    type="text"
                    value={formData.bodyFat}
                    onChange={(e) => setFormData({ ...formData, bodyFat: e.target.value })}
                    className="w-full px-2 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-[#141514]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* Bio Tags & University */}
              <div>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {profile.major} • <span className="text-slate-400">{profile.university}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {profile.tags.map((t) => (
                    <span key={t} className="text-xs font-mono px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Physical & Academic Stats Grid (Reference Image 3rd screen replica) */}
              <div className="grid grid-cols-4 gap-2 text-center p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 font-mono">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Age</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{profile.stats.age}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Weight</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{profile.stats.weight}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Height</div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{profile.stats.height}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Fat %</div>
                  <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{profile.stats.bodyFat}</div>
                </div>
              </div>

              {/* Academic Presentation Readiness Info */}
              <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-900/40 text-xs space-y-1">
                <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Academic Presentation Ready</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  All habit states, timer blocks, workout sessions, and meals are synchronized in real-time to LocalStorage and fully responsive for live interactive demonstrations.
                </p>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
