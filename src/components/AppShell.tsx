import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  CheckSquare,
  FolderKanban,
  Calendar,
  Repeat,
  Timer,
  HeartPulse,
  BarChart3,
  BookOpen,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Search,
  Bell,
  Volume2,
  VolumeX,
} from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  ready?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', to: '/overview', icon: LayoutGrid, ready: true },
  { label: 'Tasks', to: '/tasks', icon: CheckSquare },
  { label: 'Projects', to: '/projects', icon: FolderKanban, ready: true },
  { label: 'Calendar', to: '/calendar', icon: Calendar, ready: true },
  { label: 'Habits', to: '/habits', icon: Repeat },
  { label: 'Focus', to: '/focus', icon: Timer, ready: true },
  { label: 'Wellness', to: '/wellness', icon: HeartPulse, ready: true },
  { label: 'Insights', to: '/insights', icon: BarChart3, ready: true },
  { label: 'Journal & Goals', to: '/journal-goals', icon: BookOpen, ready: true },
  { label: 'Settings', to: '/settings', icon: Settings, ready: true },
];

interface AppShellProps {
  children: React.ReactNode;
  muted?: boolean;
  onToggleMute?: () => void;
  userName?: string;
  cloudEnabled?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  muted = false,
  onToggleMute,
  userName = 'Sarthak',
  cloudEnabled = false,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const currentItem =
    NAV_ITEMS.find((item) => location.pathname.startsWith(item.to)) ?? NAV_ITEMS[0];

  const renderLinks = (isMobile = false) => (
    <nav aria-label="Primary Navigation" className="flex-1 px-2.5 py-3 space-y-1 overflow-y-auto">
      {NAV_ITEMS.map(({ label, to, icon: Icon, ready }) => (
        <NavLink
          key={to}
          to={to}
          onClick={() => isMobile && setMobileOpen(false)}
          className={({ isActive }) =>
            `flex items-center justify-between gap-3 px-3 py-2 rounded-[6px] text-sm font-medium transition-colors ${
              isActive
                ? 'bg-[#141514] text-[#F7F5F0]'
                : 'text-[#5C5E5A] hover:bg-[#EFECE6] hover:text-[#141514]'
            } ${ready ? '' : 'opacity-60'}`
          }
        >
          <span className="flex items-center gap-3 min-w-0">
            <Icon className="h-4 w-4 shrink-0" />
            {(!collapsed || isMobile) && <span className="truncate">{label}</span>}
          </span>
          {!ready && (!collapsed || isMobile) && (
            <span className="font-mono-num text-[9px] uppercase tracking-widest text-[#8A8C87]">soon</span>
          )}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F5F0] text-[#141514]">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-[#E2DFD7] bg-[#FAF8F4] transition-all duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[236px]'
        }`}
      >
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#E2DFD7]">
          {!collapsed && (
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-editorial text-2xl tracking-tight text-[#141514]">
                Synopsis
              </span>
              <span className="font-mono-num text-[10px] uppercase tracking-widest text-[#2F6B58]">
                OS
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-[6px] text-[#5C5E5A] hover:bg-[#EFECE6] hover:text-[#141514]"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {renderLinks(false)}

        <div className="p-3 border-t border-[#E2DFD7] flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-[#2F6B58] text-[#F7F5F0] font-mono-num text-xs font-semibold flex items-center justify-center shrink-0">
            {userName.slice(0, 2).toUpperCase()}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#141514] truncate">{userName}</p>
              <p className="font-mono-num text-[11px] text-[#5C5E5A] truncate">
                {cloudEnabled ? 'Cloud workspace' : 'Local workspace'}
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#141514]/30"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[260px] max-w-[82vw] bg-[#FAF8F4] border-r border-[#E2DFD7] flex flex-col">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E2DFD7]">
              <span className="font-editorial text-2xl text-[#141514]">Synopsis</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="p-1.5 rounded-[6px] text-[#5C5E5A] hover:bg-[#EFECE6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderLinks(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-[#F7F5F0]/95 backdrop-blur-xs border-b border-[#E2DFD7] px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-1.5 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-[#141514]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-[#5C5E5A] min-w-0">
              <span className="hidden sm:inline font-mono-num uppercase tracking-wider text-[#8A8C87]">
                Synopsis
              </span>
              <span className="hidden sm:inline text-[#C9C5BB]">/</span>
              <span className="font-medium text-[#141514] truncate">{currentItem.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Search workspace"
              className="h-8 px-2.5 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-xs text-[#5C5E5A] hover:border-[#C9C5BB] flex items-center gap-2"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden md:inline font-mono-num text-[10px] px-1 py-0.5 bg-[#EFECE6] rounded">
                Ctrl K
              </kbd>
            </button>

            {onToggleMute && (
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Unmute interface audio' : 'Mute interface audio'}
                className="h-8 w-8 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-[#5C5E5A] hover:text-[#141514] flex items-center justify-center"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            )}

            <button
              type="button"
              aria-label="Notifications"
              className="h-8 w-8 rounded-[6px] border border-[#E2DFD7] bg-[#FFFFFF] text-[#5C5E5A] hover:text-[#141514] flex items-center justify-center"
            >
              <Bell className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 max-w-[1360px] w-full mx-auto animate-editorial-enter">
          {children}
        </main>
      </div>
    </div>
  );
};
