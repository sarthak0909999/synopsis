/* Supabase client + auth/session sync layer.
   Env vars (see .env.local): VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY.
   When both are present the app gains sign-in and cloud sync of workspace
   state; without them everything keeps working locally, unchanged. */

import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;
export const cloudEnabled = Boolean(supabase);

/* ---------- Auth helpers ---------- */

export const getSessionUser = async () => {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user ?? null;
};

export const signIn = (email, password) => supabase.auth.signInWithPassword({ email, password });

export const signUp = (email, password) =>
  supabase.auth.signUp({ email, password });

export const signOut = () => supabase.auth.signOut();

export const onAuthChange = (cb) => {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) =>
    cb(session?.user ?? null)
  );
  return () => data.subscription.unsubscribe();
};

/* ---------- Cloud sync (workspace_state, one row per user) ---------- */

export const pullCloudState = async (userId) => {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('workspace_state')
    .select('state, updated_at')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data ? { state: data.state, updatedAt: data.updated_at } : null;
};

export const pushCloudState = async (userId, state) => {
  if (!supabase) return false;
  const { error } = await supabase
    .from('workspace_state')
    .upsert({ user_id: userId, state, updated_at: new Date().toISOString() });
  if (error) throw error;
  return true;
};
