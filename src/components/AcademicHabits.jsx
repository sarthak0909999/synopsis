import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  BookOpen, 
  Flame, 
  Sparkles, 
  Tag, 
  Clock, 
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export const AcademicHabits = ({ habits, onToggleHabit, onAddHabit, onDeleteHabit }) => {
  const [filter, setFilter] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Academic');
  const [newPriority, setNewPriority] = useState('High');
  const [newEstMin, setNewEstMin] = useState(30);

  const categories = ['All', 'Academic', 'Reading', 'Health', 'Mindset'];

  const filteredHabits = habits.filter(h => {
    if (filter === 'All') return true;
    return h.category === filter;
  });

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length;

  const handleToggle = (id) => {
    const item = habits.find(h => h.id === id);
    if (item && !item.completed) {
      sounds.playSuccess();
      // If this completes all tasks, celebrate!
      if (completedCount + 1 === totalCount) {
        sounds.playStreak();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } else {
      sounds.playClick();
    }
    onToggleHabit(id);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    sounds.playClick();
    onAddHabit({
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      estimatedMin: Number(newEstMin) || 25
    });

    setNewTitle('');
    setShowAddForm(false);
  };

  return (
    <div id="habits" className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#141514] flex items-center gap-2">
              <span>Daily Academic Checklist</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-mono">
                {completedCount}/{totalCount} Completed
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Daily syllabus revision, problem sets, textbook reading & research blocks.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowAddForm(!showAddForm);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[#141514] text-xs font-semibold shadow-card-soft transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{showAddForm ? 'Close Form' : 'Add Academic Task'}</span>
        </button>
      </div>

      {/* Add Task Expandable Drawer */}
      {showAddForm && (
        <form onSubmit={handleCreate} className="my-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-indigo-100 dark:border-indigo-900/60 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wide">
              Create New University Habit / Task
            </span>
            <span className="text-[11px] text-slate-400">Press enter to save</span>
          </div>

          <input
            type="text"
            required
            placeholder="e.g., Code Binary Tree Inversion & BFS in LeetCode"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl text-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514] focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              >
                <option value="Academic">Academic</option>
                <option value="Reading">Reading</option>
                <option value="Health">Health</option>
                <option value="Mindset">Mindset</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Priority</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Est. Minutes</label>
              <input
                type="number"
                min="5"
                max="180"
                value={newEstMin}
                onChange={(e) => setNewEstMin(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-[#141514]"
            >
              Save Habit
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 py-4 overflow-x-auto">
        <Filter className="w-3.5 h-3.5 text-slate-400 mr-1" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setFilter(cat);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              filter === cat
                ? 'bg-slate-900 text-[#141514] dark:bg-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits List */}
      <div className="space-y-3 pt-2">
        {filteredHabits.length === 0 ? (
          <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-xs font-medium">
            No habits found in "{filter}". Click "Add Academic Task" to create one.
          </div>
        ) : (
          filteredHabits.map((habit) => (
            <div
              key={habit.id}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${
                habit.completed
                  ? 'bg-emerald-50/40 border-emerald-200/80 dark:bg-emerald-950/20 dark:border-emerald-900/40'
                  : 'bg-slate-50/70 border-slate-200/70 dark:bg-slate-900/60 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Checkbox & Details */}
              <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
                <button
                  onClick={() => handleToggle(habit.id)}
                  className="focus:outline-none transition-transform active:scale-90"
                  aria-label={habit.completed ? "Mark incomplete" : "Mark complete"}
                >
                  {habit.completed ? (
                    <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-[#141514] shadow-card-soft">
                      <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-lg border-2 border-slate-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-400 transition-colors" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-semibold transition-all ${
                      habit.completed 
                        ? 'line-through text-slate-400 dark:text-slate-500' 
                        : 'text-slate-800 dark:text-slate-100'
                    }`}>
                      {habit.title}
                    </span>

                    {/* Priority badge */}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      habit.priority === 'High'
                        ? 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400'
                        : habit.priority === 'Medium'
                        ? 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                        : 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
                    }`}>
                      {habit.priority}
                    </span>

                    {/* Category tag */}
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                      {habit.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      ~{habit.estimatedMin} mins
                    </span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                      <Flame className="w-3 h-3 fill-emerald-500 text-emerald-500" />
                      {habit.streak}d streak
                    </span>
                  </div>
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => {
                  sounds.playClick();
                  onDeleteHabit(habit.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 rounded-lg transition-all"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
