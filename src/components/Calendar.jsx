import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { dayKey, todayKey, dayQualified } from '../utils/metrics';
import { WidgetCard, SectionHeader, Button } from './ui';
import { sounds } from '../utils/soundEffects';

/* Term calendar: a month grid that layers three kinds of signal on each day —
   logged events, derived consistency dots from persisted history, and goal
   deadlines. Everything shown is derived at render; only events are stored. */

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const Calendar = ({ events, history, goals, onAddEvent, onDeleteEvent }) => {
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth() };
  });
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title: '', time: '', kind: 'deadline' });

  const todayStr = todayKey();

  // Month grid: leading blanks so Monday is column 1, six weeks tall.
  const cells = useMemo(() => {
    const first = new Date(cursor.y, cursor.m, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(cursor.y, cursor.m + 1, 0).getDate();
    return [
      ...Array.from({ length: lead }, () => null),
      ...Array.from({ length: days }, (_, i) => new Date(cursor.y, cursor.m, i + 1)),
    ];
  }, [cursor]);

  const eventsByDay = useMemo(() => {
    const map = {};
    for (const e of events) (map[e.date] ??= []).push(e);
    return map;
  }, [events]);

  const goalDeadlines = useMemo(
    () =>
      (goals || [])
        .filter((g) => g.deadline)
        .map((g) => ({ date: g.deadline, title: g.title })),
    [goals]
  );

  const shift = (dir) => {
    sounds.playClick?.();
    setCursor((c) => {
      const d = new Date(c.y, c.m + dir, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  };

  const monthLabel = new Date(cursor.y, cursor.m, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const selectedEvents = selected ? eventsByDay[selected] || [] : [];
  const selectedGoals = selected ? goalDeadlines.filter((g) => g.date === selected) : [];

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !selected) return;
    onAddEvent({
      id: `cal-${Date.now()}`,
      date: selected,
      title: form.title.trim(),
      time: form.time || null,
      kind: form.kind,
    });
    sounds.playSuccess?.();
    setForm({ title: '', time: '', kind: form.kind });
  };

  return (
    <WidgetCard padded={false} className="p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Term Calendar"
          title="Calendar"
          subtitle="Events, goal deadlines and consistency marks — one grid for the term."
        />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => shift(-1)}
            aria-label="Previous month"
            className="h-9 w-9 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-[#5C5E5A] hover:text-[#141514] flex items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono-num text-xs uppercase tracking-widest text-[#141514] px-2 min-w-[140px] text-center">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Next month"
            className="h-9 w-9 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-[#5C5E5A] hover:text-[#141514] flex items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_300px] gap-8">
        {/* Month grid */}
        <div>
          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="font-mono-num text-[10px] uppercase tracking-widest text-[#8A8C87] text-center py-1"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              if (!d) return <div key={`b${i}`} aria-hidden="true" />;
              const key = dayKey(d);
              const isToday = key === todayStr;
              const isSelected = key === selected;
              const qualified = history?.[key] ? dayQualified(history[key]) : false;
              const evs = eventsByDay[key] || [];
              const hasDeadline = goalDeadlines.some((g) => g.date === key);
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => {
                    sounds.playClick?.();
                    setSelected(isSelected ? null : key);
                  }}
                  className={`relative aspect-square min-h-[56px] rounded-[6px] border text-left p-1.5 transition-colors ${
                    isSelected
                      ? 'border-[#2F6B58] bg-[#2F6B58]/10'
                      : 'border-[#E2DFD7] bg-[#FFFFFF] hover:border-[#C9C5BB]'
                  }`}
                >
                  <span
                    className={`font-mono-num text-xs ${
                      isToday
                        ? 'inline-flex h-5 min-w-5 px-1 items-center justify-center rounded-full bg-[#141514] text-[#F7F5F0]'
                        : 'text-[#5C5E5A]'
                    }`}
                  >
                    {d.getDate()}
                  </span>
                  {(evs.length > 0 || hasDeadline) && (
                    <div className="mt-1 space-y-0.5 overflow-hidden">
                      <div className="text-[9px] leading-tight text-[#141514] truncate">
                        {evs.length > 0
                          ? evs[0].title
                          : goalDeadlines.find((g) => g.date === key)?.title}
                      </div>
                      {evs.length + (hasDeadline && evs.every((e) => e.kind !== 'goal') ? 1 : 0) > 1 && (
                        <div className="font-mono-num text-[9px] text-[#8A8C87]">
                          +{evs.length + (hasDeadline && evs.every((e) => e.kind !== 'goal') ? 1 : 0) - 1}
                        </div>
                      )}
                    </div>
                  )}
                  {qualified && (
                    <span
                      aria-label="Qualified day"
                      className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#2F6B58]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 font-mono-num text-[10px] uppercase tracking-wider text-[#8A8C87]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2F6B58]" /> Qualified day
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#141514]" /> Today
            </span>
          </div>
        </div>

        {/* Day detail / add panel */}
        <div>
          <div className="border border-[#E2DFD7] rounded-[8px] bg-[#FFFFFF] p-4">
            <p className="font-mono-num text-[11px] uppercase tracking-widest text-[#8A8C87]">
              {selected
                ? new Date(`${selected}T12:00:00`).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })
                : 'Select a day'}
            </p>

            {selected ? (
              <>
                <div className="mt-3 space-y-2">
                  {selectedGoals.map((g) => (
                    <div
                      key={g.title}
                      className="flex items-center gap-2 text-xs text-[#B3541E] font-medium"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B3541E] shrink-0" />
                      Deadline — {g.title}
                    </div>
                  ))}
                  {selectedEvents.map((e) => (
                    <div
                      key={e.id}
                      className="group flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="min-w-0">
                        {e.time && <span className="font-mono-num text-[#5C5E5A] mr-1.5">{e.time}</span>}
                        <span className="text-[#141514]">{e.title}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playClick?.();
                          onDeleteEvent(e.id);
                        }}
                        aria-label={`Delete ${e.title}`}
                        className="opacity-0 group-hover:opacity-100 text-[#8A8C87] hover:text-[#B3541E]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                  {selectedEvents.length === 0 && selectedGoals.length === 0 && (
                    <p className="text-xs text-[#8A8C87]">Nothing logged yet.</p>
                  )}
                </div>

                <form onSubmit={submit} className="mt-4 space-y-2 border-t border-[#E2DFD7] pt-4">
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="Event title"
                    className="w-full text-xs px-3 py-2 rounded-[6px] border border-[#E2DFD7] bg-[#F7F5F0] text-[#141514] placeholder:text-[#8A8C87] focus:outline-none focus:border-[#2F6B58]"
                  />
                  <div className="flex gap-2">
                    <input
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                      className="w-28 text-xs px-3 py-2 rounded-[6px] border border-[#E2DFD7] bg-[#F7F5F0] text-[#141514] focus:outline-none focus:border-[#2F6B58]"
                    />
                    <select
                      value={form.kind}
                      onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value }))}
                      className="flex-1 text-xs px-2 py-2 rounded-[6px] border border-[#E2DFD7] bg-[#F7F5F0] text-[#141514] focus:outline-none focus:border-[#2F6B58]"
                    >
                      <option value="deadline">Deadline</option>
                      <option value="class">Class</option>
                      <option value="exam">Exam</option>
                      <option value="personal">Personal</option>
                    </select>
                  </div>
                  <Button type="submit" variant="primary" size="sm" className="w-full justify-center">
                    <Plus className="h-3.5 w-3.5" /> Add to {monthLabel.split(' ')[0]}
                  </Button>
                </form>
              </>
            ) : (
              <p className="mt-2 text-xs text-[#8A8C87]">
                Click a day to see or add events. Green dots mark days that qualified toward your
                streak.
              </p>
            )}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
};
