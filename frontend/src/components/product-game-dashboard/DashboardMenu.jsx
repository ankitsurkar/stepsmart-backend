import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Briefcase,
  ClipboardList,
  MessageSquare,
  Folder,
  Clock,
  Users,
  User,
  Shield,
  LogOut,
  Compass,
} from 'lucide-react';

const MENU_SECTIONS = [
  { id: 'home', label: 'Home', to: '/dashboard?view=dashboard', icon: Home },
  { id: 'courses', label: 'Courses', to: '/dashboard?view=courses', icon: BookOpen },
  { id: 'jobs', label: 'PM Jobs', to: '/dashboard?view=jobs', icon: Briefcase },
  { id: 'assignments', label: 'Assignments', to: '/dashboard?view=assignments', icon: ClipboardList },
  { id: 'interview', label: 'Interview', to: '/dashboard?view=interview', icon: MessageSquare },
  { id: 'resources', label: 'Resources', to: '/dashboard?view=resources', icon: Folder },
  { id: 'sessions', label: 'Sessions', to: '/dashboard?view=scheduling', icon: Clock },
  { id: 'cohort', label: 'Cohort', to: '/dashboard?view=cohort', icon: Users },
  { id: 'profile', label: 'Profile', to: '/dashboard?view=settings', icon: User },
];

export default function DashboardMenu({
  id,
  userName,
  userEmail,
  isAdmin,
  activeTab,
  onSelectTab,
  onClose,
  onSignOut,
}) {
  return (
    <div
      id={id}
      className="pgd-popover pgd-menu-popover"
      role="region"
      aria-label="StepSmart navigation menu"
    >
      <div className="pgd-menu-user-block">
        <div className="pgd-menu-user-name">{userName || 'Learner'}</div>
        {userEmail && <div className="pgd-menu-user-email">{userEmail}</div>}
      </div>

      {/* Mobile primary navigation */}
      <div className="pgd-menu-mobile-tabs">
        <div className="pgd-menu-section-label">Dashboard</div>
        <button
          type="button"
          className={`pgd-menu-item${activeTab === 'home' ? ' is-active' : ''}`}
          onClick={() => { onSelectTab('home'); onClose(); }}
        >
          <Home size={16} aria-hidden="true" />
          <span>Home</span>
        </button>
        <button
          type="button"
          className={`pgd-menu-item${activeTab === 'paths' ? ' is-active' : ''}`}
          onClick={() => { onSelectTab('paths'); onClose(); }}
        >
          <Compass size={16} aria-hidden="true" />
          <span>Paths</span>
        </button>
        <button
          type="button"
          className={`pgd-menu-item${activeTab === 'you' ? ' is-active' : ''}`}
          onClick={() => { onSelectTab('you'); onClose(); }}
        >
          <User size={16} aria-hidden="true" />
          <span>You</span>
        </button>
      </div>

      {/* All 9 requested StepSmart sections */}
      <div className="pgd-menu-section">
        <div className="pgd-menu-section-label">StepSmart</div>
        {MENU_SECTIONS.map(({ id: itemId, label, to, icon: Icon }) => (
          <Link
            key={itemId}
            to={to}
            className="pgd-menu-item"
            onClick={onClose}
          >
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <div className="pgd-menu-section">
        {isAdmin && (
          <Link
            to="/admin"
            className="pgd-menu-item"
            onClick={onClose}
          >
            <Shield size={16} aria-hidden="true" />
            <span>Open Admin</span>
          </Link>
        )}
        <button
          type="button"
          className="pgd-menu-item pgd-menu-item--muted pgd-menu-item--danger"
          onClick={() => { onClose(); onSignOut(); }}
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
