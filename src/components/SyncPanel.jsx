/* Auth & cloud sync panel for Settings. Handles three states:
   1. cloudEnabled=false  -> notice that Supabase env vars are missing
   2. signed out          -> email sign in / sign up forms
   3. signed in           -> sync now / pull / sign out, last sync time */

import React, { useState } from 'react';
import { Cloud, UploadCloud, DownloadCloud, LogOut, LogIn } from 'lucide-react';
import { WidgetCard, SectionHeader, Button, EmptyState } from './ui';
import { cloudEnabled, signIn, signUp, signOut } from '../utils/supabase';

export const SyncPanel = ({ user, lastSync, syncing, onSync }) => {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  if (!cloudEnabled) {
    return (
      <EmptyState
        badge="Cloud · Not configured"
        title="Cloud sync is not connected"
        description="Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable accounts and cross-device sync. Until then, everything lives safely in this browser."
      />
    );
  }

  if (!user) {
    const submit = async (e) => {
      e.preventDefault();
      setBusy(true);
      setMsg(null);
      try {
        if (mode === 'signup') {
          const { error } = await signUp(email.trim(), password);
          setMsg(
            error
              ? error.message
              : 'Account created. Check your inbox to confirm your email, then sign in.'
          );
        } else {
          const { error } = await signIn(email.trim(), password);
          if (error) setMsg(error.message);
        }
      } finally {
        setBusy(false);
      }
    };

    return (
      <WidgetCard padded={false} className="p-6 sm:p-8">
        <SectionHeader
          eyebrow="Cloud"
          title="Sync your workspace"
          subtitle="One account, every device. History, projects, goals and journal travel together."
        />
        <form onSubmit={submit} className="mt-6 max-w-sm space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
            className="w-full text-sm px-3 py-2.5 rounded-[6px] border border-[#E2DFD7] bg-[#F7F5F0] text-[#141514] placeholder:text-[#8A8C87] focus:outline-none focus:border-[#2F6B58]"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 characters)"
            className="w-full text-sm px-3 py-2.5 rounded-[6px] border border-[#E2DFD7] bg-[#F7F5F0] text-[#141514] placeholder:text-[#8A8C87] focus:outline-none focus:border-[#2F6B58]"
          />
          <Button type="submit" variant="primary" size="md" disabled={busy} className="w-full justify-center">
            {busy ? 'Working…' : mode === 'signup' ? 'Create account' : 'Sign in'}
          </Button>
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
            className="text-xs text-[#5C5E5A] hover:text-[#141514] underline underline-offset-4"
          >
            {mode === 'signin' ? 'New here? Create an account' : 'Have an account? Sign in'}
          </button>
          {msg && <p className="text-xs text-[#B3541E]">{msg}</p>}
        </form>
      </WidgetCard>
    );
  }

  return (
    <WidgetCard padded={false} className="p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <SectionHeader
          eyebrow="Cloud"
          title="Sync"
          subtitle={`Signed in as ${user.email}`}
        />
        <Button variant="ghost" size="sm" onClick={() => signOut()}>
          <LogOut className="h-3.5 w-3.5" /> Sign out
        </Button>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button variant="primary" size="sm" disabled={syncing} onClick={() => onSync('push')}>
          <UploadCloud className="h-3.5 w-3.5" /> {syncing ? 'Syncing…' : 'Sync now'}
        </Button>
        <Button variant="secondary" size="sm" disabled={syncing} onClick={() => onSync('pull')}>
          <DownloadCloud className="h-3.5 w-3.5" /> Pull from cloud
        </Button>
      </div>
      <p className="mt-4 font-mono-num text-[11px] text-[#8A8C87]">
        {lastSync ? `Last sync: ${new Date(lastSync).toLocaleString()}` : 'Not synced yet.'}{' '}
        <span className="inline-flex items-center gap-1 text-[#2F6B58]">
          <Cloud className="h-3 w-3" /> Auto-sync on sign-in
        </span>
      </p>
      <p className="mt-2 text-xs text-[#5C5E5A] leading-relaxed">
        This device always keeps a full local copy. Sync uploads the newer state; "Pull" replaces
        this device's state with the cloud copy.
      </p>
    </WidgetCard>
  );
};
