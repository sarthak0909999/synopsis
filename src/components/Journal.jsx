import React, { useState } from 'react';
import { Trash2, NotebookPen } from 'lucide-react';
import { Button, WidgetCard, SectionHeader, EmptyState } from './ui';
import { sounds } from '../utils/soundEffects';

/* A short-form term journal: one entry at a time, newest first.
   Entries are private to this browser, like the rest of the board. */
export const Journal = ({ entries, onAddEntry, onDeleteEntry }) => {
  const [draft, setDraft] = useState('');

  const save = () => {
    if (!draft.trim()) return;
    onAddEntry({ id: `j-${Date.now()}`, date: new Date().toISOString(), text: draft.trim() });
    setDraft('');
    sounds.playSuccess();
  };

  const fmt = (iso) =>
    new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <WidgetCard padded={false} className="p-6 sm:p-8">
      <SectionHeader
        eyebrow="Reflection"
        title="Journal"
        subtitle="A few honest lines a day. What worked, what didn't, what tomorrow needs."
      />

      <div className="mt-5">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) save(); }}
          rows={3}
          placeholder="Write today's entry. Ctrl+Enter saves."
          className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-[6px] focus:outline-none focus:border-[#2F6B58]"
        />
        <div className="mt-2 flex justify-end">
          <Button variant="primary" onClick={save} disabled={!draft.trim()}>Save entry</Button>
        </div>
      </div>

      {entries.length === 0 ? (
        <EmptyState
          badge="No entries yet"
          title="Start the record"
          description="One entry a day is enough. Future you will want the detail."
        />
      ) : (
        <ul className="mt-4 space-y-3">
          {entries.map((en) => (
            <li key={en.id} className="border border-[#E2DFD7] rounded-[8px] p-4 group flex gap-3">
              <span className="p-2 h-fit rounded-[6px] bg-[#EFECE6] text-[#5C5E5A]"><NotebookPen className="w-4 h-4" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-mono-num text-[11px] text-[#8A8C87]">{fmt(en.date)}</p>
                <p className="text-sm text-[#141514] mt-1 whitespace-pre-wrap break-words">{en.text}</p>
              </div>
              <button
                onClick={() => { sounds.playClick(); onDeleteEntry(en.id); }}
                className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 h-fit text-[#8A8C87] hover:text-[#B3541E] rounded transition-all"
                aria-label="Delete journal entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </WidgetCard>
  );
};
