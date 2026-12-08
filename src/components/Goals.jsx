import React, { useState } from 'react';
import { Plus, Trash2, Target } from 'lucide-react';
import { Button, WidgetCard, SectionHeader, ProgressBar, EmptyState } from './ui';
import { sounds } from '../utils/soundEffects';

/* Measurable goals: a current value against a target, updated in steps.
   The progress bar and the remaining amount are derived at render time. */
export const Goals = ({ goals, onAddGoal, onUpdateGoal, onDeleteGoal }) => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', target: 10, step: 1, unit: 'sessions', deadline: '' });

  const submit = () => {
    if (!form.title.trim() || !Number(form.target)) return;
    onAddGoal({
      id: `g-${Date.now()}`,
      title: form.title.trim(),
      target: Number(form.target),
      current: 0,
      step: Number(form.step) || 1,
      unit: form.unit || 'units',
      deadline: form.deadline || null
    });
    setForm({ title: '', target: 10, step: 1, unit: 'sessions', deadline: '' });
    setShowForm(false);
    sounds.playSuccess();
  };

  const daysLeft = (d) => {
    if (!d) return null;
    const diff = Math.ceil((new Date(d + 'T12:00') - new Date()) / 864e5);
    return diff >= 0 ? diff : -1;
  };

  return (
    <WidgetCard padded={false} id="goals" className="p-6 sm:p-8">
      <SectionHeader
        eyebrow="Term Targets"
        title="Goals"
        subtitle="Measurable term goals. Log progress in steps and watch the bars fill."
        action={
          <Button variant="sage" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" />
            <span>{showForm ? 'Close' : 'New Goal'}</span>
          </Button>
        }
      />

      {showForm && (
        <div className="mt-5 p-4 bg-[#FAF9F6] border border-[#E2DFD7] rounded-[8px] grid sm:grid-cols-5 gap-3 items-end">
          <label className="sm:col-span-2 text-xs text-[#5C5E5A] block">
            Goal
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. LeetCode problems" className="mt-1 w-full px-3 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px]" />
          </label>
          <label className="text-xs text-[#5C5E5A] block">
            Target
            <input type="number" min="1" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="mt-1 w-full px-3 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px]" />
          </label>
          <label className="text-xs text-[#5C5E5A] block">
            Step / unit
            <div className="mt-1 flex gap-1.5">
              <input type="number" min="1" value={form.step} onChange={(e) => setForm({ ...form, step: e.target.value })}
                className="w-16 px-2 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px]" />
              <input type="text" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                placeholder="units" className="w-20 px-2 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px]" />
            </div>
          </label>
          <div className="flex gap-2">
            <label className="text-xs text-[#5C5E5A] block">
              By
              <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="mt-1 px-2 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px]" />
            </label>
            <Button variant="primary" onClick={submit}>Add</Button>
          </div>
        </div>
      )}

      {goals.length === 0 && !showForm ? (
        <EmptyState
          badge="No goals yet"
          title="Set a term target"
          description="Pick something countable: problem sets, pages read, kilometers run. Steps make it easy to log."
          action={<Button variant="sage" onClick={() => setShowForm(true)}><Plus className="w-4 h-4" />New Goal</Button>}
        />
      ) : (
        <div className="mt-5 space-y-3">
          {goals.map((g) => {
            const left = daysLeft(g.deadline);
            const complete = g.current >= g.target;
            return (
              <div key={g.id} className="border border-[#E2DFD7] rounded-[8px] p-4 group">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`p-2 rounded-[6px] ${complete ? 'bg-[#E3EDE8] text-[#2F6B58]' : 'bg-[#F6EEDB] text-[#7D5E1B]'}`}>
                      <Target className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className={`text-sm font-semibold truncate ${complete ? 'text-[#2F6B58]' : 'text-[#141514]'}`}>{g.title}</h3>
                      <p className="font-mono-num text-[11px] text-[#8A8C87]">
                        {g.current} / {g.target} {g.unit}
                        {left !== null && (left >= 0 ? ` · ${left} days left` : ' · deadline passed')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!complete && (
                      <Button variant="secondary" size="sm" onClick={() => { sounds.playClick(); onUpdateGoal(g.id, Math.min(g.target, g.current + g.step)); }}>
                        +{g.step}
                      </Button>
                    )}
                    {complete && <span className="font-mono-num text-[11px] px-2 py-1 rounded-[4px] bg-[#E3EDE8] text-[#2F6B58]">Done</span>}
                    <button
                      onClick={() => { sounds.playClick(); onDeleteGoal(g.id); }}
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 text-[#8A8C87] hover:text-[#B3541E] rounded transition-all"
                      aria-label={`Delete goal ${g.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="mt-3">
                  <ProgressBar value={g.current} max={g.target} tone={complete ? 'sage' : 'ochre'} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </WidgetCard>
  );
};
