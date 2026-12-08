import React from 'react';
import { WidgetCard, SectionHeader, Button } from './ui';

// Minimal Settings page: profile summary, edit entry point and demo reset.
export const StudentProfileCard = ({ profile, overallProgress, onOpenProfile, onResetDemoData, cloudEnabled = false }) => (
  <div className="max-w-xl space-y-6">
    <WidgetCard padded={false} className="p-6 sm:p-8">
      <SectionHeader eyebrow="Workspace" title="Settings" />
      <div className="mt-6 flex items-center gap-4">
        {profile?.avatar ? (
          <img src={profile.avatar} alt="" className="h-14 w-14 rounded-full object-cover border border-[#E2DFD7]" />
        ) : (
          <div className="h-14 w-14 rounded-full bg-[#2F6B58] text-[#F7F5F0] flex items-center justify-center font-editorial text-xl">
            {(profile?.name || 'S').slice(0, 1)}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-editorial text-2xl text-[#141514] truncate">{profile?.name || 'Student'}</p>
          <p className="text-xs text-[#5C5E5A] truncate">
            {profile?.major || '—'} {profile?.university ? `• ${profile.university}` : ''}
          </p>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 font-mono-num text-xs">
        <div className="flex justify-between border-b border-[#E2DFD7] pb-2">
          <dt className="text-[#5C5E5A]">Term progress</dt>
          <dd className="text-[#141514]">{overallProgress}%</dd>
        </div>
        <div className="flex justify-between border-b border-[#E2DFD7] pb-2">
          <dt className="text-[#5C5E5A]">GPA</dt>
          <dd className="text-[#141514]">{profile?.gpa ?? '—'}</dd>
        </div>
        <div className="flex justify-between border-b border-[#E2DFD7] pb-2">
          <dt className="text-[#5C5E5A]">Storage</dt>
          <dd className="text-[#141514]">Local (browser)</dd>
        </div>
        <div className="flex justify-between border-b border-[#E2DFD7] pb-2">
          <dt className="text-[#5C5E5A]">Sync</dt>
          <dd className="text-[#8A8C87]">{cloudEnabled ? 'Supabase' : 'Coming soon'}</dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="primary" onClick={onOpenProfile}>Edit profile</Button>
        <Button variant="ghost" onClick={onResetDemoData}>Reload demo data</Button>
      </div>
    </WidgetCard>
  </div>
);
