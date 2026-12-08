import React, { useState } from 'react';
import { Plus, Trash2, FolderKanban } from 'lucide-react';
import { Button, WidgetCard, SectionHeader, ProgressBar, EmptyState } from './ui';
import { sounds } from '../utils/soundEffects';

/* Projects with milestones. Progress is derived from milestone state;
   nothing here is stored as a display number. */
export const Projects = ({ projects, onAddProject, onToggleMilestone, onDeleteProject }) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [milestonesText, setMilestonesText] = useState('');

  const submit = () => {
    if (!title.trim()) return;
    const milestones = milestonesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((m, i) => ({ id: `ms-${Date.now()}-${i}`, title: m, done: false }));
    onAddProject({ id: `p-${Date.now()}`, title: title.trim(), milestones });
    setTitle('');
    setMilestonesText('');
    setShowForm(false);
    sounds.playSuccess();
  };

  return (
    <WidgetCard padded={false} id="projects" className="p-6 sm:p-8">
      <SectionHeader
        eyebrow="Long Game"
        title="Projects & Milestones"
        subtitle="Coursework, research and personal builds, tracked one milestone at a time."
        action={
          <Button variant="sage" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" />
            <span>{showForm ? 'Close' : 'New Project'}</span>
          </Button>
        }
      />

      {showForm && (
        <div className="mt-5 p-4 bg-[#FAF9F6] border border-[#E2DFD7] rounded-[8px] space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project name, e.g. CS501 capstone"
            className="w-full px-3 h-9 text-sm bg-white border border-[#E2DFD7] rounded-[6px] focus:outline-none focus:border-[#2F6B58]"
          />
          <textarea
            value={milestonesText}
            onChange={(e) => setMilestonesText(e.target.value)}
            placeholder={'One milestone per line, e.g.\nLiterature review\nPrototype v1\nFinal write-up'}
            rows={4}
            className="w-full px-3 py-2 text-sm bg-white border border-[#E2DFD7] rounded-[6px] focus:outline-none focus:border-[#2F6B58]"
          />
          <Button variant="primary" onClick={submit}>Create project</Button>
        </div>
      )}

      {projects.length === 0 && !showForm ? (
        <EmptyState
          badge="No projects yet"
          title="Start your first project"
          description="Break a course project or personal build into milestones and tick them off as you go."
          action={<Button variant="sage" onClick={() => setShowForm(true)}><Plus className="w-4 h-4" />New Project</Button>}
        />
      ) : (
        <div className="mt-5 grid md:grid-cols-2 gap-4">
          {projects.map((p) => {
            const done = p.milestones.filter((m) => m.done).length;
            const total = p.milestones.length;
            return (
              <div key={p.id} className="border border-[#E2DFD7] rounded-[8px] p-4 group">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="p-2 rounded-[6px] bg-[#E3EDE8] text-[#2F6B58]"><FolderKanban className="w-4 h-4" /></span>
                    <h3 className="font-semibold text-sm text-[#141514] truncate">{p.title}</h3>
                  </div>
                  <button
                    onClick={() => { sounds.playClick(); onDeleteProject(p.id); }}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 text-[#8A8C87] hover:text-[#B3541E] rounded transition-all"
                    aria-label={`Delete project ${p.title}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={done} max={Math.max(1, total)} tone="sage" />
                  <span className="font-mono-num text-xs text-[#5C5E5A] shrink-0">{done}/{total}</span>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {p.milestones.map((m) => (
                    <li key={m.id}>
                      <button
                        onClick={() => { sounds.playClick(); onToggleMilestone(p.id, m.id); }}
                        className={`w-full text-left flex items-center gap-2 text-[13px] px-2 py-1.5 rounded-[6px] transition-colors ${
                          m.done ? 'text-[#8A8C87] line-through bg-[#FAF9F6]' : 'text-[#141514] hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <span className={`h-3.5 w-3.5 rounded-[3px] border shrink-0 ${m.done ? 'bg-[#2F6B58] border-[#2F6B58]' : 'border-[#C9C5BB]'}`} />
                        <span className="truncate">{m.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </WidgetCard>
  );
};
