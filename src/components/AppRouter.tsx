import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AppShell } from './AppShell';
import { EmptyState, Button, SectionHeader } from './ui';

interface PlaceholderModuleProps {
  title: string;
  phase: string;
  description: string;
}

const PlaceholderModule: React.FC<PlaceholderModuleProps> = ({ title, phase, description }) => (
  <div className="space-y-6">
    <SectionHeader eyebrow={phase} title={title} subtitle={description} />
    <EmptyState
      badge={`Scheduled · ${phase}`}
      title={`${title} module is queued`}
      description="This view is part of the Synopsis Life OS architecture and will be activated once its data engine is complete."
      action={
        <Link to="/overview">
          <Button variant="primary" size="sm">
            Return to Overview
          </Button>
        </Link>
      }
    />
  </div>
);

interface AppRouterProps {
  /** Live page elements keyed by route, e.g. { overview: <.../>, tasks: <.../> } */
  pages: Record<string, React.ReactNode>;
  muted?: boolean;
  onToggleMute?: () => void;
  userName?: string;
  cloudEnabled?: boolean;
}

/** Routes that have a real module wired in App.jsx. The rest render placeholders. */
const LIVE_ROUTES = [
  'overview',
  'tasks',
  'projects',
  'calendar',
  'focus',
  'wellness',
  'insights',
  'journal-goals',
  'settings',
];

/** Resets scroll on every route change. Must live inside the Router. */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const AppRouter: React.FC<AppRouterProps> = ({
  pages,
  muted,
  onToggleMute,
  userName,
  cloudEnabled,
}) => (
  <BrowserRouter>
    <ScrollToTop />
    <AppShell muted={muted} onToggleMute={onToggleMute} userName={userName} cloudEnabled={cloudEnabled}>
      <Routes>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        {LIVE_ROUTES.map((key) => (
          <Route key={key} path={`/${key}`} element={pages[key] ?? null} />
        ))}
        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Routes>
    </AppShell>
  </BrowserRouter>
);
