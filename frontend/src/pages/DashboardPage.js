import { PRODUCT_GAME_API, sendGameRequest } from '../components/gameRequest';
import GameStandings from '../components/GameStandings';
import { invalidateProgress, progressPending, clearStandings, readStandings, saveStandings, validStandings } from '../utils/standingsCache';
import { hasRecentEnrollment, rememberEnrollment, clearEnrollment } from '../utils/enrollmentCache';
import { createDashboardReads } from '../utils/dashboardReads';
import { fetchDashboardCourses } from '../utils/courseAccess';
import ProductGame, { GAME_BATCH } from '../components/ProductGame';
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useAuth } from '../context/AuthContext';
import { getMyCourses, getCourseWeeks, getProgress, submitGymAnswer, adminSaveGymQuestion, adminGetStudents, adminGetAllProgress } from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Book, Briefcase, Clock, ClipboardList, Calendar, Folder, Users, Settings, Bell, Trophy, HelpCircle, Bookmark, CheckCircle2, Copy, Filter, Flame, Zap, Play, ChevronLeft, ChevronRight, Check, ExternalLink, Crown } from 'lucide-react';
import { addDays, subDays, startOfMonth as startOfMonthFn, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, getDaysInMonth, getDate, isSameMonth, isSameDay, getDay, addMonths } from 'date-fns';
import { formatInTimeZone, toZonedTime } from 'date-fns-tz';
import { toast } from 'sonner';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { BATCH_2_PRODUCT_DESIGN_CASE_STUDY } from '../utils/batch2GymQuestions';
import {
  TODAY_GYM_DAY,
  INITIAL_GYM_CHALLENGES,
  WEEKLY_REMINDERS,
  getCurrentWeekGymDaysIST,
} from '../utils/aiGymData';
import {
  computeGameStreakStats,
  getCurrentWeekGameDaysIST,
} from '../utils/productGameStreak';

const AssignmentUpload = React.lazy(() => import('../components/AssignmentUpload'));
const PeerSessionsTab = React.lazy(() => import('../components/PeerSessionsTab'));

// Keep large reference datasets out of the dashboard and game launch bundle.
function lazyData(load) {
  return React.lazy(async () => {
    const data = await load();
    return { default: ({ children }) => children(data) };
  });
}
const AiMaterials = lazyData(() => import('../utils/aiCohortData'));
const InterviewQuestions = lazyData(() => import('../utils/interviewQuestions'));

const TIMEZONE_IST = 'Asia/Kolkata';

const COURSE_NAME_OVERRIDES = {
  'course-001': 'PM -X Accelerator',
  'course-002': 'PM -X Accelerator (Batch 2)',
  'course-ai-001': 'AI Seekho, AI Apnao',
};

function extractAiAnswerText(rawAns) {
  if (rawAns == null) return '';
  if (typeof rawAns === 'string') return rawAns;
  if (typeof rawAns === 'object') return rawAns.answer || rawAns.text || JSON.stringify(rawAns);
  return String(rawAns);
}

function getAiGymWeekday(challengeOrDay, lang = 'english') {
  if (challengeOrDay && typeof challengeOrDay === 'object') {
    const dayObj = INITIAL_GYM_CHALLENGES.find(c => c.day === challengeOrDay.day) || challengeOrDay;
    return lang === 'hindi' ? (dayObj.weekdayHi || dayObj.weekday || '') : (dayObj.weekday || '');
  }
  const dayNum = Number(challengeOrDay);
  const found = INITIAL_GYM_CHALLENGES.find(c => c.day === dayNum);
  if (found) return lang === 'hindi' ? (found.weekdayHi || found.weekday) : found.weekday;
  const fallbackEn = ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const fallbackHi = ['बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार'];
  const idx = Math.max(0, Math.min(fallbackEn.length - 1, dayNum - 1));
  return lang === 'hindi' ? fallbackHi[idx] : fallbackEn[idx];
}

export async function ensureAiGymQuestionsSeeded(courses) {
  const targetCourses = courses && courses.length > 0 ? courses : [{ courseId: 'course-001' }];
  for (const c of targetCourses) {
    if (!c?.courseId) continue;
    for (const ch of INITIAL_GYM_CHALLENGES) {
      try {
        await adminSaveGymQuestion(c.courseId, {
          date: ch.date,
          day: ch.day,
          type: ch.type || 'text',
          text: ch.questionPromptHi || ch.questionPrompt,
          title: ch.caseStudyTitleHi || ch.caseStudyTitle,
          options: ch.options || null,
          optionsHi: ch.optionsHi || null,
          correctIndex: typeof ch.correctIndex === 'number' ? ch.correctIndex : null,
          explanation: ch.feedback || ch.challenge || '',
          explanationHi: ch.feedbackHi || ch.challengeHi || '',
          isAiGym: true,
          score: 20,
        });
      } catch (e) {
        console.warn(`Seeding question error for ${c.courseId} ${ch.date}:`, e);
      }
    }
  }
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: 'home' },
  { id: 'courses', label: 'Courses', icon: 'book' },
  { id: 'jobs', label: 'PM Jobs', icon: 'jobs' },
  { id: 'assignments', label: 'Assignments', icon: 'clipboard' },
  { id: 'interview', label: 'Interview', icon: 'interview' },
  { id: 'resources', label: 'Resources', icon: 'folder' },
  { id: 'scheduling', label: 'Sessions', icon: 'clock' },
  { id: 'cohort', label: 'Cohort', icon: 'users' },
  { id: 'settings', label: 'Profile', icon: 'settings' },
];

const AI_NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', labelHi: 'होम', icon: 'home' },
  { id: 'courses', label: 'Courses', labelHi: 'कोर्स', icon: 'book' },
  { id: 'gym', label: 'AI Gym', labelHi: 'AI जिम', icon: 'flame' },
  { id: 'prompts', label: 'Prompt Library', labelHi: 'प्रॉम्प्ट लाइब्रेरी', icon: 'folder' },
  { id: 'assignments', label: 'Assignments', labelHi: 'असाइनमेंट', icon: 'clipboard' },
  { id: 'resources', label: 'Resources', labelHi: 'रिसोर्सेज', icon: 'folder' },
  { id: 'scheduling', label: 'Sessions', labelHi: 'सेशन्स', icon: 'clock' },
  { id: 'cohort', label: 'Cohort', labelHi: 'कोहॉर्ट', icon: 'users' },
  { id: 'settings', label: 'Profile', labelHi: 'प्रोफाइल', icon: 'settings' },
];

function getInitialDashboardView(searchParams) {
  const requestedView = searchParams.get('view');
  return [...NAV_ITEMS, ...AI_NAV_ITEMS].some((item) => item.id === requestedView) ? requestedView : 'dashboard';
}

const BADGE = {
  complete:     { label: 'Complete',    bg: 'var(--success-light)', color: 'var(--success-fg)' },
  'quiz-ready': { label: 'Take Quiz',   bg: 'hsl(38, 92%, 90%)',    color: 'hsl(32, 81%, 29%)' },
  'in-progress':{ label: 'In Progress', bg: 'var(--accent)',        color: 'var(--accent-foreground)' },
  'not-started':{ label: 'Not Started', bg: 'var(--muted)',         color: 'var(--muted-foreground)' },
};

const DEFAULT_CALENDAR_EVENTS = [
  {
    id: 'week-5-recorded-videos',
    weekNumber: 5,
    startDate: '2026-04-13',
    endDate: '2026-04-17',
    kind: 'Recorded Video Upload',
    title: 'Week 5 recordings',
    description: 'Recorded lessons will be uploaded inside Course Videos.',
  },
  {
    id: 'week-5-course-module',
    weekNumber: 5,
    startDate: '2026-04-18',
    kind: 'Course Module',
    title: 'Solution Space, Ideation, Prioritization',
    description: 'Saturday is reserved for the Week 5 course module from the roadmap.',
  },
  {
    id: 'week-5-interview-module',
    weekNumber: 5,
    startDate: '2026-04-19',
    kind: 'Interview Module',
    title: 'Product Strategy',
    description: 'Sunday is reserved for the Week 5 interview module from the roadmap.',
  },
];

const CALENDAR_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const DEFAULT_RESOURCES = [];

const s = {
  pillActive: {
    background: '#188ab2',
    color: '#ffffff',
    border: 'none',
    borderRadius: '9999px',
    padding: '0.45rem 1.25rem',
    fontWeight: 700,
    fontSize: '0.825rem',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  pillInactive: {
    background: '#ffffff',
    color: '#475569',
    border: '1px solid #cbd5e1',
    borderRadius: '9999px',
    padding: '0.45rem 1.25rem',
    fontWeight: 700,
    fontSize: '0.825rem',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, hsl(214, 100%, 98%) 0%, hsl(205, 78%, 97%) 100%)',
  },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--muted-foreground)',
    fontSize: '0.95rem',
  },
  error: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--destructive)',
    fontSize: '0.95rem',
  },
  shell: {
    minHeight: '100vh',
    display: 'grid',
    gap: '0',
  },
  sidebar: {
    background: 'linear-gradient(180deg, var(--primary-dark) 0%, var(--primary) 100%)',
    color: '#fff',
    padding: '1.5rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 18px 42px rgba(15, 40, 80, 0.18)',
    position: 'relative',
    overflow: 'hidden',
  },
  sidebarGlow: {
    position: 'absolute',
    inset: '-10% auto auto -20%',
    width: '220px',
    height: '220px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 68%)',
    pointerEvents: 'none',
  },
  brand: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontSize: '1.125rem',
    fontWeight: 700,
    letterSpacing: '-0.03em',
    marginBottom: '2rem',
  },
  brandMark: {
    width: '34px',
    height: '34px',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.16)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.1rem',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
  },
  navStack: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    marginBottom: '1.25rem',
  },
  navButton: {
    position: 'relative',
    border: 'none',
    textAlign: 'left',
    borderRadius: '14px',
    padding: '0.84rem 1rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'rgba(255,255,255,0.78)',
    background: 'transparent',
    cursor: 'pointer',
    transition: 'background 0.2s, color 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
  },
  navButtonActive: {
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
  },
  navButtonIcon: {
    width: '24px',
    height: '24px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'currentColor',
    opacity: 0.95,
    flexShrink: 0,
  },
  navActiveRail: {
    position: 'absolute',
    left: '-1rem',
    top: '10px',
    bottom: '10px',
    width: '4px',
    borderRadius: '0 6px 6px 0',
    background: '#fff',
  },
  sidebarSection: { position: 'relative', marginTop: 'auto' },
  sidebarDivider: {
    borderTop: '1px solid rgba(255,255,255,0.22)',
    marginTop: '0.9rem',
    marginBottom: '1.1rem',
  },
  sidebarLabel: {
    fontSize: '0.75rem',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.62)',
    marginBottom: '0.75rem',
    fontWeight: 600,
  },
  sidebarCard: {
    padding: '1rem',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.16)',
    color: '#fff',
    marginBottom: '0.9rem',
  },
  sidebarCardTitle: { fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.3rem' },
  sidebarCardMeta: { color: 'rgba(255,255,255,0.72)', fontSize: '0.8125rem', lineHeight: 1.5 },
  adminLink: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    padding: '0.8rem 1rem',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.16)',
    color: '#fff',
    fontWeight: 700,
    marginBottom: '0.75rem',
  },
  signOutBtn: {
    width: '100%',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '12px',
    background: 'rgba(255,255,255,0.08)',
    color: '#fff',
    fontWeight: 700,
    padding: '0.85rem 1rem',
    cursor: 'pointer',
  },
  main: {
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  headerEyebrow: {
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--primary)',
    marginBottom: '0.55rem',
  },
  headerTitle: {
    fontSize: 'clamp(1.5rem, 2.5vw, 1.875rem)',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: 'var(--foreground)',
    marginBottom: '0.35rem',
  },
  headerSub: {
    color: 'var(--muted-foreground)',
    fontSize: '1rem',
    lineHeight: 1.5,
    maxWidth: '780px',
  },
  profileWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
  },
  profileAvatar: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    border: '3px solid #2a9abf',
    background: '#e9f6fb',
    color: '#2f4657',
    fontSize: '2rem',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textTransform: 'uppercase',
  },
  profileName: {
    fontSize: '1.875rem',
    fontWeight: 700,
    color: '#111827',
    lineHeight: 1.1,
    marginBottom: '0.2rem',
  },
  profileDate: {
    color: '#475569',
    fontSize: '1rem',
    fontWeight: 400,
  },
  bellWrap: {
    marginLeft: '0.35rem',
    width: '28px',
    height: '28px',
    position: 'relative',
    color: '#334155',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    right: '3px',
    top: '3px',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#dc2626',
    border: '2px solid #f8fafc',
  },
  courseTabs: { display: 'flex', flexWrap: 'wrap', gap: '0.6rem' },
  courseTab: {
    border: '1px solid var(--border)',
    background: 'rgba(255,255,255,0.76)',
    color: 'var(--muted-foreground)',
    borderRadius: '999px',
    padding: '0.65rem 1rem',
    fontWeight: 600,
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
  },
  courseTabActive: {
    background: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: '#fff',
    boxShadow: 'var(--shadow-sm)',
  },
  overviewGrid: {
    display: 'grid',
    gap: '1.25rem',
    alignItems: 'start',
  },
  dashboardLayout: {
    display: 'grid',
    gap: '1.25rem',
    alignItems: 'start',
  },
  dashboardMain: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  dashboardHero: {
    display: 'grid',
    gap: '1.25rem',
    gridTemplateColumns: 'minmax(0, 1fr) 360px',
    alignItems: 'start',
  },
  dashboardLeft: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  dashboardRight: {
    background: '#ffffff',
    border: '1px solid rgba(20, 49, 86, 0.08)',
    borderRadius: '22px',
    padding: '1.1rem',
    boxShadow: '0 10px 26px rgba(15, 40, 80, 0.09)',
    position: 'sticky',
    top: '1.25rem',
    boxSizing: 'border-box',
  },
  metricCards: {
    display: 'grid',
    gap: '1rem',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
  ringCard: {
    background: '#fff',
    border: '1px solid rgba(20, 49, 86, 0.08)',
    borderRadius: '20px',
    padding: '1.2rem',
    minHeight: '172px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '0 8px 20px rgba(15, 40, 80, 0.06)',
  },
  ringCardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.9rem',
  },
  ringWrap: {
    width: '112px',
    height: '112px',
    position: 'relative',
    flexShrink: 0,
  },
  ringSvg: {
    width: '112px',
    height: '112px',
    transform: 'rotate(-90deg)',
  },
  ringValue: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.75rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: '#0f172a',
  },
  ringText: {
    fontSize: '1.75rem',
    lineHeight: 1.1,
    fontWeight: 700,
    color: '#0f172a',
  },
  ringLabel: {
    fontSize: '1.75rem',
    lineHeight: 1.1,
    fontWeight: 700,
    color: '#0f172a',
  },
  ringSub: {
    color: '#334155',
    fontSize: '0.875rem',
    fontWeight: 400,
  },
  scoreCard: {
    background: '#fff',
    border: '1px solid rgba(20, 49, 86, 0.08)',
    borderRadius: '20px',
    padding: '1.2rem',
    minHeight: '172px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(15, 40, 80, 0.06)',
  },
  scoreRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.65rem',
    marginBottom: '0.3rem',
  },
  scoreValue: {
    fontSize: '1.75rem',
    fontWeight: 700,
    lineHeight: 1,
    color: '#0f172a',
  },
  scoreLabel: {
    textAlign: 'center',
    color: '#111827',
    fontSize: '0.875rem',
    fontWeight: 400,
  },
  continueCard: {
    background: '#ffffff',
    border: '1px solid rgba(20, 49, 86, 0.08)',
    borderRadius: '20px',
    padding: '1.25rem',
    boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
  },
  activeCourse: {
    color: '#1f2937',
    fontSize: '0.875rem',
    fontWeight: 500,
    letterSpacing: '0.01em',
    marginBottom: '0.9rem',
  },
  continueTitle: {
    color: '#0f172a',
    fontSize: '1.25rem',
    fontWeight: 600,
    letterSpacing: '-0.02em',
    marginBottom: '1rem',
  },
  segmentedTrack: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    gap: '0.32rem',
    marginBottom: '1.1rem',
  },
  segmentedBar: {
    height: '10px',
    borderRadius: '999px',
    background: '#d3e2ea',
    overflow: 'hidden',
  },
  segmentedFill: {
    height: '100%',
    borderRadius: '999px',
    background: '#1786ad',
  },
  resumeButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.55rem',
    border: 'none',
    borderRadius: '14px',
    padding: '0.88rem 1.3rem',
    background: 'linear-gradient(180deg, #1388b0 0%, #0f789e 100%)',
    color: '#fff',
    fontSize: '0.875rem',
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    letterSpacing: '0.01em',
  },
  upNext: {
    marginTop: '0.9rem',
    color: '#334155',
    fontSize: '0.875rem',
    fontWeight: 500,
  },
  railHeaderTitle: {
    color: '#111827',
    fontSize: '1rem',
    fontWeight: 600,
    letterSpacing: '-0.01em',
    lineHeight: 1,
    marginBottom: '0.5rem',
  },
  railHeaderSub: {
    color: '#334155',
    fontSize: '0.8125rem',
    lineHeight: 1.4,
    marginBottom: '1rem',
  },
  rankCard: {
    background: '#ecf9ff',
    border: '1px solid rgba(20, 49, 86, 0.1)',
    borderRadius: '14px',
    padding: '0.8rem',
    marginBottom: '0.9rem',
  },
  rankLabel: {
    color: '#2f4455',
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.04em',
    marginBottom: '0.35rem',
  },
  rankRow: {
    display: 'grid',
    gridTemplateColumns: '52px minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '0.55rem',
  },
  rankAvatar: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '2px solid #d4ecf6',
    background: '#f8fafc',
    color: '#1f2937',
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.05rem',
  },
  rankName: {
    color: '#111827',
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.3,
  },
  rankNoLabel: {
    color: '#1f2937',
    fontSize: '0.8125rem',
    fontWeight: 400,
    letterSpacing: '0.02em',
    textAlign: 'right',
  },
  rankNo: {
    color: '#0f172a',
    fontWeight: 700,
    fontSize: '1.75rem',
    lineHeight: 1,
    textAlign: 'right',
  },
  railList: {
    display: 'flex',
    flexDirection: 'column',
  },
  railRow: {
    display: 'grid',
    gridTemplateColumns: '52px minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '0.55rem',
    padding: '0.8rem 0',
    borderBottom: '1px solid rgba(20, 49, 86, 0.09)',
  },
  railAvatar: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#e7edf1',
    border: '3px solid #dbe6ec',
    color: '#335166',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.15rem',
    fontWeight: 800,
  },
  railName: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: '#0f172a',
    marginBottom: '0.08rem',
    lineHeight: 1.2,
  },
  railMeta: {
    fontSize: '0.8125rem',
    color: '#334155',
    fontWeight: 400,
  },
  railScoreValue: {
    fontSize: '1.75rem',
    fontWeight: 700,
    lineHeight: 1,
    color: '#0f172a',
    textAlign: 'right',
  },
  railScoreLabel: {
    fontSize: '0.8125rem',
    fontWeight: 400,
    color: '#334155',
    textAlign: 'right',
    letterSpacing: '0.04em',
  },
  statsGrid: {
    display: 'grid',
    gap: '1rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  },
  card: {
    background: 'rgba(255,255,255,0.88)',
    border: '1px solid rgba(15, 40, 80, 0.08)',
    borderRadius: '22px',
    padding: '1.25rem',
    boxShadow: '0 10px 28px rgba(15, 40, 80, 0.08)',
    backdropFilter: 'blur(10px)',
  },
  statCard: {
    minHeight: '150px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  statTop: { display: 'flex', alignItems: 'center', gap: '0.8rem' },
  statIcon: {
    width: '44px',
    height: '44px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: '1rem',
  },
  statLabel: {
    color: 'var(--muted-foreground)',
    fontSize: '0.875rem',
    fontWeight: 400,
    textTransform: 'none',
    letterSpacing: 'normal',
  },
  statValue: {
    fontSize: '1.75rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    color: 'var(--foreground)',
    marginTop: '0.55rem',
  },
  statFoot: { color: 'var(--muted-foreground)', fontSize: '0.875rem' },
  progressRail: {
    width: '100%',
    height: '4px',
    background: 'var(--muted)',
    borderRadius: '999px',
    overflow: 'hidden',
    marginTop: '1rem',
  },
  sectionGrid: {
    display: 'grid',
    gap: '1.25rem',
    alignItems: 'start',
  },
  sectionTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    color: 'var(--foreground)',
    letterSpacing: 'normal',
  },
  sectionMeta: { color: 'var(--muted-foreground)', fontSize: '0.8125rem' },
  panelHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '1rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  },
  leaderboardList: { display: 'flex', flexDirection: 'column', gap: '0.85rem' },
  leaderboardRow: {
    display: 'grid',
    gridTemplateColumns: '52px minmax(0, 1fr) auto',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.95rem 1rem',
    borderRadius: '18px',
    background: 'var(--background)',
    border: '1px solid rgba(15, 40, 80, 0.06)',
  },
  leaderboardCurrent: {
    background: 'linear-gradient(135deg, rgba(72, 153, 194, 0.12) 0%, rgba(72, 153, 194, 0.04) 100%)',
    borderColor: 'rgba(72, 153, 194, 0.24)',
  },
  leaderboardRank: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    background: 'var(--accent)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
  },
  leaderboardName: {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'var(--foreground)',
    marginBottom: '0.2rem',
  },
  leaderboardMeta: { color: 'var(--muted-foreground)', fontSize: '0.8125rem' },
  leaderboardPoints: { textAlign: 'right' },
  leaderboardPointsValue: { fontSize: '0.875rem', fontWeight: 600, color: 'var(--foreground)' },
  leaderboardPointsLabel: {
    fontSize: '0.8125rem',
    textTransform: 'none',
    letterSpacing: 'normal',
    color: 'var(--muted-foreground)',
    fontWeight: 400,
  },
  focusList: { display: 'flex', flexDirection: 'column', gap: '0.85rem' },
  focusItem: {
    display: 'block',
    textDecoration: 'none',
    color: 'inherit',
    padding: '1rem',
    borderRadius: '18px',
    background: 'var(--background)',
    border: '1px solid rgba(15, 40, 80, 0.06)',
  },
  focusTitle: { fontSize: '0.875rem', fontWeight: 500, color: 'var(--foreground)', marginBottom: '0.28rem' },
  focusMeta: { color: 'var(--muted-foreground)', fontSize: '0.8125rem', lineHeight: 1.5 },
  focusCta: {
    display: 'inline-flex',
    marginTop: '0.7rem',
    color: 'var(--primary)',
    fontWeight: 500,
    fontSize: '0.875rem',
  },
  calendarShell: {
    display: 'grid',
    gap: '1.25rem',
    alignItems: 'start',
  },
  calendarScroller: {
    overflowX: 'auto',
    paddingBottom: '0.35rem',
  },
  calendarBoard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  calendarToolbar: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '1rem',
  },
  calendarControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    flexWrap: 'wrap',
  },
  calendarNavButton: {
    width: '42px',
    height: '42px',
    borderRadius: '12px',
    border: '1px solid rgba(15, 40, 80, 0.08)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    fontSize: '1.15rem',
    fontWeight: 800,
    cursor: 'pointer',
  },
  calendarTodayButton: {
    border: '1px solid rgba(15, 40, 80, 0.08)',
    borderRadius: '12px',
    background: 'var(--background)',
    color: 'var(--foreground)',
    padding: '0.75rem 1rem',
    fontSize: '0.84rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
  calendarMonthLabel: {
    minWidth: '180px',
    textAlign: 'center',
    fontSize: '1.02rem',
    fontWeight: 800,
    color: 'var(--foreground)',
  },
  calendarWeekdayRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    gap: '0.6rem',
    marginBottom: '0.75rem',
  },
  calendarWeekday: {
    textAlign: 'center',
    fontSize: '0.78rem',
    fontWeight: 800,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  },
  calendarMonthGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
    gap: '0.5rem',
  },
  calendarCell: {
    minHeight: '116px',
    borderRadius: '18px',
    border: '1px solid rgba(15, 40, 80, 0.08)',
    background: 'var(--background)',
    padding: '0.65rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.42rem',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease',
  },
  calendarCellMuted: {
    opacity: 0.46,
  },
  calendarCellSelected: {
    borderColor: 'rgba(72, 153, 194, 0.32)',
    boxShadow: '0 12px 24px rgba(72, 153, 194, 0.14)',
  },
  calendarCellToday: {
    background: 'linear-gradient(180deg, rgba(72, 153, 194, 0.08) 0%, rgba(255,255,255,0.98) 100%)',
  },
  calendarCellTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
  },
  calendarDayNumber: {
    width: '34px',
    height: '34px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--foreground)',
    fontSize: '0.94rem',
    fontWeight: 800,
  },
  calendarDayNumberSelected: {
    background: 'var(--primary)',
    color: '#fff',
  },
  calendarDayNumberToday: {
    background: 'var(--accent)',
    color: 'var(--accent-foreground)',
  },
  calendarCellCount: {
    color: 'var(--muted-foreground)',
    fontSize: '0.72rem',
    fontWeight: 700,
  },
  calendarCellEvents: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.28rem',
  },
  calendarChip: {
    padding: '0.28rem 0.42rem',
    borderRadius: '10px',
    fontSize: '0.66rem',
    fontWeight: 700,
    lineHeight: 1.25,
    whiteSpace: 'normal',
    overflow: 'hidden',
    textOverflow: 'clip',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  },
  calendarChipMore: {
    color: 'var(--muted-foreground)',
    fontSize: '0.72rem',
    fontWeight: 700,
  },
  calendarDetailsHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.32rem',
    marginBottom: '1rem',
  },
  calendarDetailsDate: {
    fontSize: '1.2rem',
    fontWeight: 800,
    color: 'var(--foreground)',
    letterSpacing: '-0.02em',
  },
  calendarDetailsMeta: {
    color: 'var(--muted-foreground)',
    fontSize: '0.9rem',
    lineHeight: 1.55,
  },
  calendarAgendaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  calendarAgendaItem: {
    padding: '1rem',
    borderRadius: '18px',
    background: 'var(--background)',
    border: '1px solid rgba(15, 40, 80, 0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  calendarAgendaTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  calendarAgendaBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.34rem 0.75rem',
    borderRadius: '999px',
    fontSize: '0.76rem',
    fontWeight: 700,
  },
  calendarAgendaWeek: {
    color: 'var(--muted-foreground)',
    fontSize: '0.8rem',
    fontWeight: 700,
  },
  calendarAgendaTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--foreground)',
  },
  calendarAgendaText: {
    color: 'var(--muted-foreground)',
    fontSize: '0.88rem',
    lineHeight: 1.6,
  },
  calendarAgendaRange: {
    color: 'var(--muted-foreground)',
    fontSize: '0.8rem',
    fontWeight: 700,
  },
  snapshotRows: { display: 'flex', flexDirection: 'column', gap: '0.85rem' },
  snapshotRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    paddingBottom: '0.85rem',
    borderBottom: '1px solid rgba(15, 40, 80, 0.08)',
  },
  snapshotLabel: { color: 'var(--muted-foreground)', fontSize: '0.86rem', fontWeight: 700 },
  snapshotValue: { color: 'var(--foreground)', fontSize: '0.95rem', fontWeight: 700, textAlign: 'right' },
  primaryAction: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    borderRadius: '12px',
    background: 'var(--primary)',
    color: '#fff',
    padding: '0.85rem 1.05rem',
    fontWeight: 700,
    cursor: 'pointer',
    textDecoration: 'none',
    marginTop: '1rem',
  },
  accordionList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  weekGroupCard: {
    background: 'rgba(255,255,255,0.9)',
    border: '1px solid rgba(15, 40, 80, 0.08)',
    borderRadius: '22px',
    boxShadow: '0 10px 28px rgba(15, 40, 80, 0.07)',
    overflow: 'hidden',
  },
  weekGroupHeader: {
    width: '100%',
    border: 'none',
    background: 'transparent',
    padding: '1.15rem 1.25rem',
    cursor: 'pointer',
    textAlign: 'left',
  },
  weekGroupTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '0.85rem',
  },
  weekGroupLabel: { fontSize: '1rem', fontWeight: 600, color: 'var(--foreground)' },
  weekGroupMeta: { color: 'var(--muted-foreground)', fontSize: '0.87rem' },
  weekGroupRight: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  weekGroupCount: {
    padding: '0.35rem 0.7rem',
    borderRadius: '999px',
    background: 'var(--accent)',
    color: 'var(--accent-foreground)',
    fontWeight: 700,
    fontSize: '0.8rem',
  },
  weekGroupToggle: {
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    background: 'var(--background)',
    border: '1px solid rgba(15, 40, 80, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--primary)',
    fontWeight: 800,
  },
  weekGroupBody: {
    padding: '0.5rem 1.25rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
  },
  lessonCard: {
    display: 'grid',
    gridTemplateColumns: '24px minmax(0, 1fr) auto',
    gap: '1rem',
    alignItems: 'center',
    textDecoration: 'none',
    color: 'inherit',
    padding: '0.75rem 0.75rem',
    borderRadius: '12px',
    background: 'transparent',
    border: 'none',
  },
  lessonNumber: {
    width: '78px',
    height: '54px',
    borderRadius: '16px',
    background: 'var(--accent)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: '1rem',
  },
  lessonInfo: { minWidth: 0 },
  lessonTitle: { fontSize: '0.875rem', fontWeight: 500, color: 'var(--foreground)', marginBottom: '0.2rem' },
  lessonDesc: { fontSize: '0.8125rem', color: 'var(--muted-foreground)', lineHeight: 1.55, whiteSpace: 'pre-wrap', wordBreak: 'break-word' },
  lessonProgressRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginTop: '0.8rem',
  },
  lessonProgressValue: { fontSize: '0.8125rem', color: 'var(--muted-foreground)', fontWeight: 400 },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.35rem 0.8rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: 500,
    letterSpacing: 'normal',
    whiteSpace: 'nowrap',
  },
  empty: {
    color: 'var(--muted-foreground)',
    fontSize: '0.94rem',
    lineHeight: 1.6,
  },
  mutedAction: {
    border: '1px solid var(--border)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    borderRadius: '12px',
    padding: '0.8rem 1rem',
    fontWeight: 700,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  settingsField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  settingsLabel: {
    color: 'var(--muted-foreground)',
    fontSize: '0.8125rem',
    fontWeight: 400,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  settingsInput: {
    width: '100%',
    borderRadius: '14px',
    border: '1px solid rgba(15, 40, 80, 0.12)',
    background: 'var(--background)',
    color: 'var(--foreground)',
    padding: '0.9rem 1rem',
    fontSize: '0.98rem',
    outline: 'none',
    boxSizing: 'border-box',
  },
  settingsHelp: {
    color: 'var(--muted-foreground)',
    fontSize: '0.86rem',
    lineHeight: 1.55,
  },
  settingsActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  settingsMessage: {
    color: 'var(--muted-foreground)',
    fontSize: '0.88rem',
    lineHeight: 1.5,
  },
  label: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: 700,
    color: 'var(--foreground)',
    marginBottom: '0.5rem',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  textarea: {
    width: '100%',
    padding: '0.75rem 1rem',
    fontSize: '0.925rem',
    border: '1.5px solid var(--border)',
    borderRadius: '12px',
    background: 'var(--background)',
    color: 'var(--foreground)',
    boxSizing: 'border-box',
    marginBottom: '0.75rem',
    minHeight: '76px',
    resize: 'vertical',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.15s ease',
  },
};

function hasQuiz(week) {
  return (week?.quiz?.questions || []).length > 0;
}

function weekStatus(week, progress) {
  if (!progress) return 'not-started';
  if (progress.quizPassed) return 'complete';
  if (progress.videoComplete) return hasQuiz(week) ? 'quiz-ready' : 'complete';
  if (progress.watchedSegments?.length > 0) return 'in-progress';
  return 'not-started';
}

function getLessonProgressPercent(week, progress) {
  if (!progress) return 0;
  if (progress.quizPassed || progress.videoComplete) return 100;
  const watched = progress.watchedSegments?.length || 0;
  const total = progress.duration ? Math.ceil(progress.duration / 10) : 0;
  if (!total) return watched > 0 ? 10 : 0;
  return Math.min(Math.round((watched / total) * 100), 100);
}

function calculateActiveStreak(progressMap) {
  const progressItems = Object.values(progressMap || {});
  if (progressItems.length === 0) return { streak: 1, history: [true, false, false, false, false, false, true] };

  // Extract unique active dates in local timezone
  const activeDates = new Set();
  progressItems.forEach((item) => {
    if (item.lastSeen) {
      const dateStr = item.lastSeen.split('T')[0];
      activeDates.add(dateStr);
    }
    if (item.videoCompletedAt) {
      const dateStr = item.videoCompletedAt.split('T')[0];
      activeDates.add(dateStr);
    }
  });

  // Always include today since they are logged in right now!
  const todayStr = toDateKey(new Date());
  activeDates.add(todayStr);

  let currentStreak = 0;
  let checkDate = new Date();

  for (let i = 0; i < 30; i++) {
    const checkDateStr = toDateKey(checkDate);
    if (activeDates.has(checkDateStr)) {
      currentStreak++;
      checkDate = subDays(checkDate, 1);
    } else {
      if (i === 0) {
        const yesterday = subDays(new Date(), 1);
        const yesterdayStr = toDateKey(yesterday);
        if (activeDates.has(yesterdayStr)) {
          checkDate = yesterday;
          continue;
        }
      }
      break;
    }
  }

  const finalStreak = Math.max(1, currentStreak);
  
  const history = [];
  for (let i = 6; i >= 0; i--) {
    const d = subDays(new Date(), i);
    const dStr = toDateKey(d);
    history.push(activeDates.has(dStr));
  }

  return { streak: finalStreak, history };
}

function buildWeekGroups(weeks) {
  const groups = new Map();

  weeks
    .filter((week) => week.weekId !== '__supplemental__' && week.category !== 'live')
    .forEach((week) => {
      const numericWeek = Number(week.weekNumber);
      const groupNumber = Number.isFinite(numericWeek) && numericWeek > 0
        ? Math.floor(numericWeek)
        : groups.size + 1;

      if (!groups.has(groupNumber)) {
        groups.set(groupNumber, {
          groupNumber,
          lessons: [],
          weekTitle: '',
        });
      }

      const group = groups.get(groupNumber);
      const lessonNumber = `${groupNumber}.${group.lessons.length + 1}`;
      group.lessons.push({ ...week, displayWeekNumber: lessonNumber });

      if (week.weekTitle && !group.weekTitle) {
        group.weekTitle = week.weekTitle;
      }
    });

  return [...groups.values()].sort((a, b) => a.groupNumber - b.groupNumber);
}

function buildRecordedSessionGroups(weeks) {
  const groups = new Map();
  const sortedWeeks = [...weeks].sort((a, b) => {
    if (a.weekId === '__supplemental__') return 1;
    if (b.weekId === '__supplemental__') return -1;
    return (a.weekNumber || 0) - (b.weekNumber || 0);
  });

  sortedWeeks.forEach((week) => {
    const isSupp = week.weekId === '__supplemental__';
    const groupNumber = isSupp ? 'Supplemental' : (
      Number.isFinite(Number(week.weekNumber)) && Number(week.weekNumber) > 0
        ? Math.floor(Number(week.weekNumber))
        : groups.size + 1
    );

    if (!groups.has(groupNumber)) {
      groups.set(groupNumber, {
        groupNumber,
        sessions: [],
      });
    }

    const group = groups.get(groupNumber);

    if (week.category === 'live') {
      const sessionNumber = `L.${group.sessions.length + 1}`;
      const sessionUrl = week.url || week.youtubeUrl || week.videoUrl || week.docUrl || week.documentUrl || week.driveUrl || week.pdfUrl || week.link || week.fileUrl || (week.textContent && week.textContent.trim().length > 0 ? week.textContent.trim() : null);
      group.sessions.push({
        ...week,
        id: week.weekId,
        title: week.title,
        description: week.description,
        textContent: week.textContent,
        url: sessionUrl,
        storagePath: week.storagePath,
        storageProvider: week.storageProvider,
        courseId: week.courseId,
        sourceWeekId: week.weekId,
        sourceTitle: week.title,
        displaySessionNumber: sessionNumber,
      });
    }

    (week.liveRecordedSessions || []).forEach((session) => {
      const sessionNumber = isSupp 
        ? `S.${group.sessions.length + 1}` 
        : `${groupNumber}.${group.sessions.length + 1}`;
      const sessionUrl = session.url || session.youtubeUrl || session.videoUrl || session.docUrl || session.documentUrl || session.driveUrl || session.pdfUrl || session.link || session.fileUrl || (session.textContent && session.textContent.trim().length > 0 ? session.textContent.trim() : null);
      group.sessions.push({
        ...session,
        url: sessionUrl,
        courseId: week.courseId,
        sourceWeekId: week.weekId,
        sourceTitle: week.title,
        displaySessionNumber: sessionNumber,
      });
    });
  });

  return [...groups.values()].filter((g) => g.sessions.length > 0);
}

function buildAssignments(weeks) {
  const sortedWeeks = [...weeks].sort((a, b) => {
    if (a.weekId === '__supplemental__') return 1;
    if (b.weekId === '__supplemental__') return -1;
    return (a.weekNumber || 0) - (b.weekNumber || 0);
  });
  let assignmentNumber = 0;

  return sortedWeeks.flatMap((week) =>
    (week.assignments || []).map((assignment, index) => {
      assignmentNumber += 1;
      return {
        id: assignment.id || `assignment-${week.weekId}-${index + 1}`,
        courseId: week.courseId,
        weekId: week.weekId,
        weekNumber: week.weekNumber,
        weekTitle: week.title,
        assignmentNumber,
        title: (assignment.title || '').trim(),
        description: (assignment.description || '').trim(),
        solution: (assignment.solution || '').trim(),
        solutionUrl: (assignment.solutionUrl || '').trim(),
      };
    }),
  );
}

function getDisplayName(user) {
  const profileName = user?.profileName?.trim();
  if (profileName && profileName.toLowerCase() !== 'user') return profileName;
  const name = user?.name?.trim();
  if (name && name.toLowerCase() !== 'user') return name;
  const loginId = user?.signInDetails?.loginId || '';
  if (loginId.includes('@')) return loginId.split('@')[0];
  if (loginId) return loginId;
  if (user?.username?.includes('@')) return user.username.split('@')[0];
  return user?.username || 'Student';
}

function formatDateLabel() {
  try {
    return formatInTimeZone(new Date(), TIMEZONE_IST, 'EEEE, d MMM');
  } catch {
    return 'Today';
  }
}

function getInitials(name) {
  const value = (name || '').trim();
  if (!value) return 'S';
  const tokens = value.split(/\s+/).filter(Boolean);
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return `${tokens[0][0] || ''}${tokens[tokens.length - 1][0] || ''}`.toUpperCase();
}

function toDateKey(date) {
  try {
    return formatInTimeZone(date, TIMEZONE_IST, 'yyyy-MM-dd');
  } catch {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

function parseDateKey(value) {
  if (!value) return null;
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return null;
  // Use noon to avoid timezone shift boundaries
  const localDate = new Date(year, month - 1, day, 12, 0, 0);
  return toZonedTime(localDate, TIMEZONE_IST);
}

function addDaysToDate(date, amount) {
  return addDays(date, amount);
}

function startOfMonth(date) {
  return startOfMonthFn(date);
}

function isSameDate(left, right) {
  return isSameDay(left, right);
}

function formatMonthLabel(date) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

function renderTextWithLinks(text) {
  if (!text) return '';
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, i) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#38bdf8', textDecoration: 'underline', pointerEvents: 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

function renderFormattedInstructions(text) {
  if (!text || typeof text !== 'string') return null;

  // 1. Normalize line endings (\r\n -> \n, \r -> \n)
  let normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // 2. Unconditionally split inline numbered or bullet list items (e.g. "format 2. Identify" -> "format\n2. Identify")
  normalized = normalized
    .replace(/([^\n])\s+(\d+[.)]\s*)/g, '$1\n$2')
    .replace(/([^\n])\s+([-•*]\s+)/g, '$1\n$2');

  const rawLines = normalized.split('\n');
  const blocks = [];
  let currentList = null;

  const urlRegex = /(https?:\/\/[^\s]+)/g;

  const renderInlineFormatted = (str) => {
    const parts = str.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#188ab2', textDecoration: 'underline', wordBreak: 'break-all' }}
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </a>
        );
      }
      const tokens = part.split(/(\*\*.*?\*\*|\*.*?\*)/g);
      return tokens.map((token, ti) => {
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          return <strong key={`${i}-${ti}`}>{token.slice(2, -2)}</strong>;
        }
        if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
          return <em key={`${i}-${ti}`}>{token.slice(1, -1)}</em>;
        }
        return token;
      });
    });
  };

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      if (currentList) {
        blocks.push(currentList);
        currentList = null;
      }
      continue;
    }

    const olMatch = trimmed.match(/^(\d+)[.)]\s*(.*)/);
    const ulMatch = trimmed.match(/^[-•*]\s*(.*)/);

    if (olMatch) {
      const num = parseInt(olMatch[1], 10);
      const content = olMatch[2];
      if (!currentList || currentList.type !== 'ol') {
        if (currentList) blocks.push(currentList);
        currentList = { type: 'ol', items: [] };
      }
      currentList.items.push({ num, content });
    } else if (ulMatch) {
      const content = ulMatch[1];
      if (!currentList || currentList.type !== 'ul') {
        if (currentList) blocks.push(currentList);
        currentList = { type: 'ul', items: [] };
      }
      currentList.items.push({ content });
    } else {
      if (currentList) {
        blocks.push(currentList);
        currentList = null;
      }
      blocks.push({ type: 'p', content: line });
    }
  }

  if (currentList) {
    blocks.push(currentList);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--foreground)' }}>
      {blocks.map((block, idx) => {
        if (block.type === 'ol') {
          return (
            <ol
              key={idx}
              style={{
                margin: 0,
                paddingLeft: '1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                listStyleType: 'decimal',
              }}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} value={item.num} style={{ paddingLeft: '0.25rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'var(--foreground)' }}>
                  {renderInlineFormatted(item.content)}
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul
              key={idx}
              style={{
                margin: 0,
                paddingLeft: '1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                listStyleType: 'disc',
              }}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} style={{ paddingLeft: '0.25rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'var(--foreground)' }}>
                  {renderInlineFormatted(item.content)}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div key={idx} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: 'var(--muted-foreground)' }}>
            {renderInlineFormatted(block.content)}
          </div>
        );
      })}
    </div>
  );
}

function parseSolutionText(text) {
  if (!text) return '';
  return renderFormattedInstructions(text);
}

function formatCalendarLongDate(date) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '';
  }
}

function formatCalendarShortDate(date) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
    }).format(date);
  } catch {
    return '';
  }
}

function formatCalendarRange(startDate, endDate) {
  if (!startDate) return '';
  if (!endDate || isSameDate(startDate, endDate)) return formatCalendarLongDate(startDate);
  return `${formatCalendarShortDate(startDate)} - ${formatCalendarShortDate(endDate)}`;
}

function getCalendarKindPalette(kind) {
  const normalized = (kind || '').toLowerCase();

  if (normalized.includes('interview')) {
    return {
      bg: 'hsl(38, 92%, 90%)',
      color: 'hsl(32, 81%, 29%)',
    };
  }

  if (normalized.includes('course')) {
    return {
      bg: 'hsl(195, 83%, 92%)',
      color: 'var(--primary)',
    };
  }

  return {
    bg: 'var(--accent)',
    color: 'var(--accent-foreground)',
  };
}

function buildCalendarEventDefinitions(weeks) {
  const weekEvents = [...weeks]
    .sort((a, b) => {
      if (a.weekId === '__supplemental__') return 1;
      if (b.weekId === '__supplemental__') return -1;
      return (a.weekNumber || 0) - (b.weekNumber || 0);
    })
    .flatMap((week) => {
      const numericWeek = Number(week.weekNumber);
      const weekLabel = Number.isFinite(numericWeek) && numericWeek > 0
        ? `Week ${Math.floor(numericWeek)}`
        : null;

      return (week.calendarEvents || []).map((event, index) => ({
        ...event,
        id: event.id || `calendar-${week.weekId}-${index + 1}`,
        kind: event.kind || 'Course Event',
        title: event.title || week.title || 'Course Event',
        description: event.description || '',
        startDate: event.startDate || '',
        endDate: event.endDate || event.startDate || '',
        weekLabel,
        sourceWeekId: week.weekId,
      }));
    })
    .filter((event) => event.startDate);

  const events = weekEvents.length > 0
    ? weekEvents
    : DEFAULT_CALENDAR_EVENTS.map((event) => ({
      ...event,
      endDate: event.endDate || event.startDate,
      weekLabel: event.weekNumber ? `Week ${Math.floor(Number(event.weekNumber))}` : null,
      isFallback: true,
    }));

  return events.sort((a, b) => (
    (a.startDate || '').localeCompare(b.startDate || '')
    || (a.endDate || '').localeCompare(b.endDate || '')
    || (a.title || '').localeCompare(b.title || '')
  ));
}

function expandCalendarEntries(eventDefinitions) {
  const entries = [];

  eventDefinitions.forEach((event) => {
    const startDate = parseDateKey(event.startDate);
    if (!startDate) return;

    const requestedEndDate = parseDateKey(event.endDate || event.startDate) || startDate;
    const endDate = requestedEndDate.getTime() >= startDate.getTime()
      ? requestedEndDate
      : startDate;
    const rangeLabel = formatCalendarRange(startDate, endDate);

    for (
      let cursor = startDate;
      cursor.getTime() <= endDate.getTime();
      cursor = addDaysToDate(cursor, 1)
    ) {
      entries.push({
        ...event,
        dateKey: toDateKey(cursor),
        fullDate: formatCalendarLongDate(cursor),
        rangeLabel,
        palette: getCalendarKindPalette(event.kind),
      });
    }
  });

  return entries.sort((a, b) => (
    a.dateKey.localeCompare(b.dateKey)
    || (a.title || '').localeCompare(b.title || '')
  ));
}

function buildCalendarEntriesByDate(entries) {
  return entries.reduce((map, entry) => {
    if (!map[entry.dateKey]) map[entry.dateKey] = [];
    map[entry.dateKey].push(entry);
    return map;
  }, {});
}

function buildCalendarGridDays(monthDate) {
  const monthStart = startOfMonthFn(monthDate);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = addDays(gridStart, 41);
  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

function LessonStatusBadge({ status, percent }) {
  if (status === 'complete') {
    return (
      <span
        style={{
          ...s.badge,
          background: 'var(--success-light)',
          color: 'var(--success-fg)',
          border: '1px solid rgba(25, 135, 84, 0.12)',
        }}
      >
        Complete
      </span>
    );
  }
  if (status === 'quiz-ready') {
    return (
      <span
        style={{
          ...s.badge,
          background: 'hsl(38, 92%, 94%)',
          color: 'hsl(32, 81%, 29%)',
          border: '1px solid rgba(220, 150, 30, 0.12)',
        }}
      >
        Take Quiz
      </span>
    );
  }
  if (status === 'in-progress' || percent > 0) {
    return (
      <span
        style={{
          ...s.badge,
          background: 'var(--accent)',
          color: 'var(--accent-foreground)',
          border: '1px solid rgba(0, 111, 143, 0.12)',
        }}
      >
        {percent}% complete
      </span>
    );
  }
  return (
    <span
      style={{
        ...s.badge,
        background: 'var(--muted)',
        color: 'var(--muted-foreground)',
        border: '1px solid rgba(15, 40, 80, 0.05)',
      }}
    >
      Not Started
    </span>
  );
}

function LessonIcon({ status }) {
  if (status === 'complete') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="12" cy="12" r="10" stroke="var(--success)" strokeWidth="2" fill="var(--success-light)" />
        <path
          d="M9 12L11 14L15 10"
          stroke="var(--success)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (status === 'in-progress' || status === 'quiz-ready') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="12" cy="12" r="10" stroke="var(--primary)" strokeWidth="2" fill="transparent" />
        <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="var(--primary)" />
      </svg>
    );
  }
  // Not started
  return (
    <div
      style={{
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        border: '2px solid rgba(15, 40, 80, 0.25)',
        background: 'transparent',
        flexShrink: 0,
      }}
    />
  );
}

function StatusBadge({ status }) {
  const { label, bg, color } = BADGE[status] || BADGE['not-started'];
  return <span style={{ ...s.badge, background: bg, color }}>{label}</span>;
}

function SidebarIcon({ kind }) {
  if (kind === 'home') return <Home size={21} strokeWidth={2} />;
  if (kind === 'book') return <Book size={21} strokeWidth={2} />;
  if (kind === 'flame') return <Flame size={21} strokeWidth={2} />;
  if (kind === 'jobs') return <Briefcase size={21} strokeWidth={2} />;
  if (kind === 'clock') return <Clock size={21} strokeWidth={2} />;
  if (kind === 'clipboard') return <ClipboardList size={21} strokeWidth={2} />;
  if (kind === 'interview') return <HelpCircle size={21} strokeWidth={2} />;
  if (kind === 'folder') return <Folder size={21} strokeWidth={2} />;
  if (kind === 'users') return <Users size={21} strokeWidth={2} />;
  return <Settings size={21} strokeWidth={2} />;
}

function BellIcon() {
  return <Bell size={24} strokeWidth={2} />;
}

function TrophyIcon() {
  return <Trophy size={42} color="#334155" strokeWidth={1.9} />;
}

function ProgressTrack({ percent, color, compact }) {
  return (
    <div style={{ ...s.progressRail, marginTop: compact ? 0 : s.progressRail.marginTop }}>
      <div
        style={{
          width: `${percent}%`,
          height: '100%',
          borderRadius: '999px',
          background: color || 'var(--primary)',
          transition: 'width 0.35s ease',
        }}
      />
    </div>
  );
}

function RingMetricCard({ value, label, sublabel, percent, ringColor, trackColor }) {
  const safePercent = Math.max(0, Math.min(percent || 0, 100));
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - safePercent / 100);

  return (
    <div style={s.ringCard}>
      <div style={s.ringCardTop}>
        <div style={s.ringWrap}>
          <svg style={s.ringSvg} viewBox="0 0 112 112">
            <circle cx="56" cy="56" r={radius} stroke={trackColor} strokeWidth="11" fill="none" />
            <circle
              cx="56"
              cy="56"
              r={radius}
              stroke={ringColor}
              strokeWidth="11"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.35s ease' }}
            />
          </svg>
          <div style={s.ringValue}>{value}</div>
        </div>
        <div style={s.ringSub}>{label}</div>
      </div>
      <div style={s.ringSub}>{sublabel}</div>
    </div>
  );
}

const PM_GYM_QUESTIONS = [
  {
    id: 1,
    text: "What does MVP stand for in product development?",
    options: [
      "Most Valued Product",
      "Minimum Viable Product",
      "Maximum Velocity Project",
      "Market Valuation Process"
    ],
    correctIndex: 1,
    explanation: "A Minimum Viable Product (MVP) is the version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort."
  },
  {
    id: 2,
    text: "Which prioritization framework is calculated as (Reach * Impact * Confidence) / Effort?",
    options: [
      "MoSCoW",
      "Kano Model",
      "RICE",
      "Value vs. Complexity"
    ],
    correctIndex: 2,
    explanation: "RICE stands for Reach, Impact, Confidence, and Effort, and is a popular scoring system for prioritizing product backlog items."
  },
  {
    id: 3,
    text: "What measures the percentage of users who continue using your product over a given timeframe?",
    options: [
      "Conversion Rate",
      "Retention Rate",
      "Net Promoter Score",
      "Churn Rate"
    ],
    correctIndex: 1,
    explanation: "Retention Rate measures user engagement and product-market fit by tracking how many users return to the product over time."
  },
  {
    id: 4,
    text: "In the Hook Model (by Nir Eyal), what is the correct order of the user loop?",
    options: [
      "Trigger -> Action -> Variable Reward -> Investment",
      "Action -> Trigger -> Variable Reward -> Investment",
      "Trigger -> Action -> Investment -> Variable Reward",
      "Investment -> Trigger -> Action -> Variable Reward"
    ],
    correctIndex: 0,
    explanation: "The Hook Model consists of four phases: Trigger, Action, Variable Reward, and Investment."
  },
  {
    id: 5,
    text: "What is the term for a major strategic change in a product's direction without changing the overall vision?",
    options: [
      "Iteration",
      "Pivot",
      "Rollback",
      "A/B Test"
    ],
    correctIndex: 1,
    explanation: "A Pivot is a structured course correction designed to test a new basic hypothesis about the product, strategy, and engine of growth."
  }
];

function calculateGymStreak(username) {
  if (!username) return 0;
  let streak = 0;
  let checkDate = new Date();
  
  const toDateKeyHelper = (d) => {
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const dy = String(d.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${dy}`;
  };

  let todayStr = toDateKeyHelper(checkDate);
  let completedToday = localStorage.getItem(`pm_gym_completed_${username}_${todayStr}`) === 'true';
  
  if (!completedToday) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = toDateKeyHelper(yesterday);
    const completedYesterday = localStorage.getItem(`pm_gym_completed_${username}_${yesterdayStr}`) === 'true';
    if (completedYesterday) {
      checkDate = yesterday;
    } else {
      return 0;
    }
  }
  
  for (let i = 0; i < 365; i++) {
    const dStr = toDateKeyHelper(checkDate);
    if (localStorage.getItem(`pm_gym_completed_${username}_${dStr}`) === 'true') {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function calculateGymProgressStreak(progress, todayDate) {
  const solvedDates = new Set((progress || []).map((item) => item.date));
  const toDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const check = new Date(`${todayDate}T12:00:00`);
  if (!solvedDates.has(todayDate)) {
    check.setDate(check.getDate() - 1);
    if (!solvedDates.has(toDateKey(check))) return 0;
  }

  let streak = 0;
  while (solvedDates.has(toDateKey(check))) {
    streak++;
    check.setDate(check.getDate() - 1);
  }
  return streak;
}

function calculateLongestGymStreak(progress) {
  const dates = [...new Set((progress || []).map((item) => item.date).filter(Boolean))].sort();
  let longest = 0;
  let current = 0;
  let previousDate = null;
  dates.forEach((dateKey) => {
    const date = new Date(`${dateKey}T00:00:00Z`);
    const previous = previousDate ? new Date(`${previousDate}T00:00:00Z`) : null;
    if (previous && (date - previous) / 86400000 === 1) current++;
    else current = 1;
    longest = Math.max(longest, current);
    previousDate = dateKey;
  });
  return longest;
}

function getProductGameProgress(progress) {
  const currentDay = Number(progress?.currentDay) || null;
  const status = ['start', 'resume', 'completed'].includes(progress?.status) ? progress.status : 'loading';
  const roomsCompleted = Math.max(0, Number(progress?.roomsCompleted) || 0);
  const totalRooms = Math.max(1, Number(progress?.totalRooms) || (status === 'completed' && roomsCompleted > 0 ? roomsCompleted : 8));
  const missionProgress = Number.isFinite(Number(progress?.missionProgress))
    ? Math.max(0, Math.min(100, Number(progress.missionProgress)))
    : (status === 'completed' ? 100 : Math.min(100, Math.round((roomsCompleted / totalRooms) * 100)));
  return {
    completedDays: Math.max(0, Number(progress?.completedDays) || 0),
    currentDay,
    roomsCompleted,
    totalRooms,
    missionProgress,
    resumeRoom: status === 'resume'
      ? Math.max(roomsCompleted + 1, Number(progress?.resumeRoom) || 0)
      : null,
    streak: Math.max(0, Number(progress?.streak) || 0),
    longestStreak: Math.max(0, Number(progress?.longestStreak) || 0),
    completedDates: Array.isArray(progress?.completedDates) ? progress.completedDates : [],
    status,
    gamePoints: typeof progress?.gamePoints === 'number' && Number.isFinite(progress.gamePoints)
      ? progress.gamePoints
      : null,
  };
}

function ScoreBadge({ score, isLoading, isError }) {
  const [open, setOpen] = useState(false);
  const badgeRef = useRef(null);
  const tooltipId = 'your-points-tooltip';

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(event) {
      if (badgeRef.current && !badgeRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [open]);

  const value = Number.isFinite(score) ? score : isError ? '—' : isLoading ? '…' : '—';

  return (
    <div
      ref={badgeRef}
      className="lms-score-badge-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="lms-score-badge"
        aria-label={Number.isFinite(score) ? `Your Points: ${score}` : 'Your Points'}
        aria-describedby={tooltipId}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ color: '#026981', flexShrink: 0 }}
        >
          <path
            d="M2.5 17.5L8.5 11.5L12.5 15.5L20 8M20 8H13.5M20 8V14.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
        <span className="lms-score-badge-value">{value}</span>
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className={`lms-score-tooltip${open ? ' lms-score-tooltip-open' : ''}`}
      >
        Your Points
      </span>
    </div>
  );
}

function GameScoringRulesCard() {
  return (
    <div
      aria-label="Daily scoring system"
      style={{
        marginTop: '16px',
        padding: '14px',
        borderRadius: '16px',
        background: '#f2f9fb',
        border: '1px solid #d5eaf0',
      }}
    >
      <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.02em', color: '#026981', marginBottom: '10px' }}>
        How Scoring Works (IST)
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.78rem', color: '#183849' }}>
        <div style={{ background: '#ffffff', borderRadius: '10px', padding: '8px 10px', border: '1px solid #e1eff3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
          <span>On time</span>
          <strong style={{ color: '#026981', whiteSpace: 'nowrap' }}>100 pts</strong>
        </div>
        <div style={{ background: '#ffffff', borderRadius: '10px', padding: '8px 10px', border: '1px solid #e1eff3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
          <span>1 day late</span>
          <strong style={{ color: '#30536a', whiteSpace: 'nowrap' }}>90 pts</strong>
        </div>
        <div style={{ background: '#ffffff', borderRadius: '10px', padding: '8px 10px', border: '1px solid #e1eff3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
          <span>2 days late</span>
          <strong style={{ color: '#30536a', whiteSpace: 'nowrap' }}>80 pts</strong>
        </div>
        <div style={{ background: '#ffffff', borderRadius: '10px', padding: '8px 10px', border: '1px solid #e1eff3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
          <span>3+ days late</span>
          <strong style={{ color: '#4c6b7f', whiteSpace: 'nowrap' }}>70 pts</strong>
        </div>
      </div>
    </div>
  );
}

function DashboardLeaderboard({ gameBatch, me, rows, displayName, isCompact, isAiCohort, aiLang }) {
  if (gameBatch) {
    return (
      <section className="lms-standings-card" style={{ ...s.dashboardRight, width: isCompact ? '100%' : '360px', padding: '1.35rem', minWidth: 0, flexShrink: 0 }}>
        <div style={{ ...s.railHeaderTitle, fontSize: '1.08rem', marginBottom: '0.5rem' }}>Game standings</div>
        <p style={{ ...s.railHeaderSub, textAlign: 'left', lineHeight: 1.5, marginBottom: '0.5rem' }}>
          Top 5 players on the board. Finish today before midnight IST to earn up to <strong>100 pts</strong>.
        </p>
        <GameStandings rows={rows} />
        <GameScoringRulesCard />
      </section>
    );
  }
  const AVATAR_GRADIENTS = [
    'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
    'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
  ];

  return (
    <div style={{
      ...s.dashboardRight,
      position: isCompact ? 'static' : s.dashboardRight.position,
      width: isCompact ? '100%' : '320px',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <div style={s.railHeaderTitle}>{aiLang === 'hindi' && isAiCohort ? 'शीर्ष साथी (Top Peers)' : 'Top Peers'}</div>
        <span style={{
          fontSize: '0.72rem',
          fontWeight: 700,
          color: '#027A9B',
          background: 'rgba(2, 122, 155, 0.1)',
          padding: '0.2rem 0.55rem',
          borderRadius: '999px',
        }}>
          {rows.length} {aiLang === 'hindi' && isAiCohort ? 'सदस्य' : (rows.length === 1 ? 'Peer' : 'Peers')}
        </span>
      </div>
      <div style={s.railHeaderSub}>{aiLang === 'hindi' && isAiCohort ? 'सहपाठियों के मुकाबले अपनी प्रगति और AI XP पॉइंट्स ट्रैक करें।' : 'Track your performance and AI XP against the cohort.'}</div>

      <div
        className="no-scrollbar"
        style={{
          ...s.railList,
          maxHeight: '580px',
          overflowY: 'auto',
        }}
      >
        {rows.map((entry, idx) => {
          const gradient = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length];
          const isMe = entry.isCurrentUser;
          const rankBadge = entry.rank === 1 ? '🥇 #1' : entry.rank === 2 ? '🥈 #2' : entry.rank === 3 ? '🥉 #3' : `#${entry.rank}`;
          
          return (
            <motion.div
              key={entry.userId}
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                ...s.railRow,
                background: isMe ? 'linear-gradient(135deg, rgba(2, 122, 155, 0.08) 0%, rgba(2, 122, 155, 0.02) 100%)' : 'transparent',
              }}
            >
              <div style={{ ...s.railAvatar, background: gradient, border: 'none', color: '#1e293b' }}>
                {getInitials(entry.displayName)}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <span style={{ ...s.railName, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: isMe ? '110px' : '150px' }}>
                    {entry.displayName}
                  </span>
                  {isMe && (
                    <span style={{
                      fontSize: '0.7rem',
                      color: '#027A9B',
                      fontWeight: 'bold',
                      background: 'rgba(2, 122, 155, 0.12)',
                      padding: '1px 6px',
                      borderRadius: '999px',
                      display: 'inline-block',
                      lineHeight: '1.2',
                    }}>
                      You
                    </span>
                  )}
                </div>
                <div style={{ ...s.railMeta, color: isAiCohort ? '#027a9b' : s.railMeta.color, fontWeight: isAiCohort ? 700 : 500 }}>
                  {isAiCohort ? `+${entry.totalPoints || entry.score || 0} XP` : `${entry.totalPoints} pts`}
                </div>
              </div>
              <div style={{ fontSize: entry.rank <= 3 ? '1.1rem' : '1rem', fontWeight: 700, color: '#0f172a', minWidth: '36px', textAlign: 'right' }}>
                {rankBadge}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function StatCard({ label, value, detail, accent, progress, progressColor }) {
  return (
    <div style={{ ...s.card, ...s.statCard }}>
      <div>
        <div style={s.statTop}>
          <div style={{ ...s.statIcon, background: `${accent}18`, color: accent }}>●</div>
          <div style={s.statLabel}>{label}</div>
        </div>
        <div style={s.statValue}>{value}</div>
      </div>

      <div>
        <div style={s.statFoot}>{detail}</div>
        {typeof progress === 'number' && (
          <ProgressTrack percent={progress} color={progressColor || accent} />
        )}
      </div>
    </div>
  );
}

function LeaderboardRow({ entry }) {
  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{ ...s.leaderboardRow, ...(entry.isCurrentUser ? s.leaderboardCurrent : {}) }}
    >
      <div style={s.leaderboardRank}>#{entry.rank}</div>

      <div style={{ minWidth: 0 }}>
        <div style={s.leaderboardName}>{entry.displayName}</div>
        <div style={s.leaderboardMeta}>
          {entry.completedLectures} lesson{entry.completedLectures === 1 ? '' : 's'} complete
          {' • '}
          {entry.assignmentsSubmitted} assignment{entry.assignmentsSubmitted === 1 ? '' : 's'} submitted
        </div>
      </div>

      <div style={s.leaderboardPoints}>
        <div style={s.leaderboardPointsValue}>{entry.totalPoints}</div>
        <div style={s.leaderboardPointsLabel}>Points</div>
      </div>
    </motion.div>
  );
}

function FocusItem({ item }) {
  const content = (
    <>
      <div style={s.focusTitle}>{item.title}</div>
      <div style={s.focusMeta}>{item.subtitle}</div>
      <span style={s.focusCta}>{item.cta}</span>
    </>
  );

  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" style={s.focusItem}>
        {content}
      </a>
    );
  }

  return (
    <Link to={item.to} style={s.focusItem}>
      {content}
    </Link>
  );
}

function RecordedSessionCard({ session, isCompact, progressMap }) {
  const sessionUrl = session.url || session.youtubeUrl || session.videoUrl || session.docUrl || session.documentUrl || session.driveUrl || session.pdfUrl || session.link || session.fileUrl || (session.textContent && session.textContent.trim().length > 0 ? session.textContent.trim() : null) || (session.storagePath ? 'storage' : null);
  const isPlayable = !!sessionUrl;

  let status = 'not-started';
  if (isPlayable) {
    const progress = progressMap ? progressMap[session.id] : null;
    status = progress?.videoComplete ? 'complete' : 'in-progress';
  }

  const content = (
    <>
      <LessonIcon status={status} />

      <div style={s.lessonInfo}>
        <div style={s.lessonTitle}>
          {session.displaySessionNumber} {session.title || `${session.sourceTitle} Session`}
        </div>
        <div style={s.lessonDesc}>
          {session.description || `Live session for ${session.sourceTitle}`}
        </div>
      </div>

      <div style={{ justifySelf: 'end' }}>
        <span
          style={{
            ...s.badge,
            background: status === 'complete'
              ? 'var(--success-light)'
              : isPlayable ? 'var(--accent)' : 'var(--muted)',
            color: status === 'complete'
              ? 'var(--success)'
              : isPlayable ? 'var(--accent-foreground)' : 'var(--muted-foreground)',
            border: status === 'complete'
              ? '1px solid var(--success)'
              : isPlayable ? '1px solid rgba(0, 111, 143, 0.12)' : '1px solid rgba(15, 40, 80, 0.05)',
          }}
        >
          {status === 'complete' ? 'Completed ✓' : isPlayable ? (session.textContent || (session.url && !session.youtubeUrl && !session.videoUrl) ? 'View Document' : 'Watch Video') : 'Coming Soon'}
        </span>
      </div>
    </>
  );

  if (!isPlayable) {
    return (
      <div
        style={{
          ...s.lessonCard,
          gridTemplateColumns: isCompact ? '24px 1fr auto' : s.lessonCard.gridTemplateColumns,
        }}
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      to={`/learn/${session.courseId}/${session.id}`}
      className="lesson-row-hover"
      style={{
        ...s.lessonCard,
        gridTemplateColumns: isCompact ? '24px 1fr auto' : s.lessonCard.gridTemplateColumns,
      }}
    >
      {content}
    </Link>
  );
}

function PlaceholderPanel({ title, body, actionLabel, onAction }) {
  return (
    <div style={s.card}>
      <div style={s.panelHeader}>
        <div>
          <div style={s.sectionTitle}>{title}</div>
          <div style={s.sectionMeta}>{body}</div>
        </div>
      </div>
      {actionLabel && (
        <button type="button" style={s.primaryAction} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

function getPersistedDashboardCache(username) {
  if (typeof window === 'undefined' || !username) return null;
  try {
    const raw = localStorage.getItem(`dashboard_cache_${username}`);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("Failed to parse dashboard cache", e);
    return null;
  }
}

function savePersistedDashboardCache(username, cache) {
  if (typeof window === 'undefined' || !username || !cache) return;
  try {
    localStorage.setItem(`dashboard_cache_${username}`, JSON.stringify(cache));
  } catch (e) {
    console.error("Failed to save dashboard cache", e);
  }
}

// Module-level cache to persist data across client-side SPA navigation
let clientDashboardCache = null;

export default function DashboardPage() {
  const { isAdmin, logout, updateDisplayName, updateProfile, user, loading: authLoading } = useAuth();

  // Populate cache from localStorage synchronously on render start
  if (user?.username && (!clientDashboardCache || clientDashboardCache.username !== user.username)) {
    const persisted = getPersistedDashboardCache(user.username);
    if (persisted) {
      clientDashboardCache = persisted;
    }
  }

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [courses, setCourses] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.courses;
    }
    return [];
  });
  const [weeks, setWeeks] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.weeks;
    }
    return [];
  });
  const [progressMap, setProgressMap] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.progressMap;
    }
    return {};
  });
  const [leaderboard, setLeaderboard] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.leaderboard;
    }
    return [];
  });
  // Never authorize the game from the dashboard's URL or synthetic fallback course.
  const [warmGame] = useState(() => {
    if (!hasRecentEnrollment(user?.enrollmentKey, GAME_BATCH)) return false;
    let selected = searchParams.get('course') || searchParams.get('cohort');
    try { selected ||= localStorage.getItem('stepsmart_selected_course_id'); } catch { /* optional */ }
    return (selected || clientDashboardCache?.activeCourse?.courseId) === GAME_BATCH;
  });
  const [enrollment, setEnrollment] = useState(() => warmGame
    ? { userId: user.userId, status: 'cached' } : null);
  const gameAccess = user?.userId && enrollment?.userId === user.userId
    ? enrollment.status : 'checking';
  const [activeCourse, setActiveCourse] = useState(() => {
    if (warmGame) return { courseId: GAME_BATCH, name: 'The Product Game' };
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.activeCourse;
    }
    return null;
  });
  
  const gameBatch = activeCourse?.courseId === GAME_BATCH;
  const [supplementalContent, setSupplementalContent] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.supplementalContent;
    }
    return null;
  });

  // PM Gym Modal States
  const [showPmGymModal, setShowPmGymModal] = useState(false);
  const [pmGymAnswers, setPmGymAnswers] = useState({});
  const [pmGymSubmitted, setPmGymSubmitted] = useState(false);
  const [pmGymScore, setPmGymScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // DB Gym States
  const [gymProgress, setGymProgress] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.gymProgress || [];
    }
    return [];
  });
  const [gymQuestions, setGymQuestions] = useState(() => {
    let list = [];
    if (clientDashboardCache && clientDashboardCache.username === user?.username && clientDashboardCache.gymQuestions?.length > 0) {
      list = clientDashboardCache.gymQuestions;
    }
    const todayStr = toDateKey(new Date());
    const existingDates = new Set(list.map(q => q.date));
    if (!existingDates.has(todayStr)) {
      list = [...list, ...BATCH_2_PRODUCT_DESIGN_CASE_STUDY.filter(q => !existingDates.has(q.date))];
      list.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    }
    return list;
  });
  const [gymStreak, setGymStreak] = useState(() => {
    if (clientDashboardCache && clientDashboardCache.username === user?.username) {
      return clientDashboardCache.gymStreak || 0;
    }
    return 0;
  });
  const [tempSelectedOption, setTempSelectedOption] = useState(undefined);
  const [tempTextAnswer, setTempTextAnswer] = useState('');
  const [showYesterdayModal, setShowYesterdayModal] = useState(false);
  const [activeTooltipDay, setActiveTooltipDay] = useState(null);
  const [selectedGymDetailDay, setSelectedGymDetailDay] = useState(null);

  // Interview Prep States
  const [interviewCategory, setInterviewCategory] = useState('All Categories');
  const [interviewCompany, setInterviewCompany] = useState('All Companies');
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem('stepsmart_bookmarked_questions');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });
  const [practicedQuestions, setPracticedQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem('stepsmart_practiced_questions');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [activeView, setActiveView] = useState(() => getInitialDashboardView(searchParams));
  const [autoLaunchProductGame, setAutoLaunchProductGame] = useState(false);
  const [gameProgressVersion, refreshGameProgress] = React.useReducer(count => count + 1, 0);

  // This cache lives only for the active account. Keep enrollment and game saves live.
  const reads = React.useMemo(() => createDashboardReads(), [user?.userId, user?.enrollmentKey]);
  const selectionVersion = useRef(0);
  const rewardPending = useRef(false);
  const onGameReward = React.useCallback(() => {
    invalidateProgress(user?.enrollmentKey);
    rewardPending.current = true;
    setGameBoard(previous => previous && { ...previous, gameProgress: null });
    reads.clear();
    refreshGameProgress();
  }, [reads, user?.enrollmentKey]);
  const needsGameDetails = gameBatch && gameAccess === 'confirmed' && activeView !== 'courses';
  useEffect(() => {
    if (!needsGameDetails) return;
    let active = true;
    loadCourse(GAME_BATCH, courses, () => active);
    return () => { active = false; };
  }, [needsGameDetails, reads]);

  const fetchBoard = React.useCallback((cached, force) => {
    const key = force ? 'standings:reward' : cached ? 'standings:preview' : 'standings';
    return reads.read(key, async () => {
      const response = await getProgress(GAME_BATCH, {
        includeLeaderboard: true, standingsOnly: true, refreshGame: force,
        preferCached: cached, compactStandings: true,
      });
      if (!validStandings(response.data?.leaderboard)) throw new Error('Invalid game standings');
      return response;
    }, force ? 0 : 10000);
  }, [reads]);

  const boardOwner = user?.enrollmentKey || user?.userId;
  const [gameBoard, setGameBoard] = useState(() => readStandings(user?.enrollmentKey));
  const [boardAttempt, retryBoard] = React.useReducer(count => count + 1, 0);
  useEffect(() => {
    if (activeView === 'courses') reads.clear();
    if (!needsGameDetails || (activeView !== 'dashboard' && !rewardPending.current)) return;
    let active = true;
    const owner = user?.enrollmentKey;
    const controller = new AbortController();
    async function refreshBoard() {
      const force = rewardPending.current || progressPending(owner);
      const preferCached = !force && !readStandings(owner);
      function show(data) {
        setGameBoard({ owner: boardOwner, rows: data.leaderboard, gameProgress: data.gameProgress });
        saveStandings(owner, data.leaderboard, data.boardUpdatedAt, data.gameProgress);
      }
      const { data } = await fetchBoard(preferCached, force);
      if (!active) return;
      if (!force || !data.refreshNeeded) show(data);
      let latest = data;
      if (data.refreshNeeded) {
        const fresh = await fetchBoard(false, false);
        if (!active) return;
        latest = fresh.data;
        show(latest);
      }
      rewardPending.current = false;
      // A historical XP award can coexist with a reopened evidence checkpoint.
      // Only check players who have reached that point, after rendering the standings.
      const progress = latest.gameProgress;
      if (progress?.completedDays >= 5 || (progress?.currentDay === 5 && progress.roomsCompleted >= 7)) {
        const reply = await sendGameRequest(PRODUCT_GAME_API, user.userId,
          { path: '/evidence-review', run: 'pilot' }, controller);
        const room = reply.result?.resumeRoom;
        if (active && reply.status === 200 && (room === 4 || room === 5)) {
          show({ ...latest, gameProgress: {
            ...progress, currentDay: 5, completedDays: 4, roomsCompleted: room - 1, resumeRoom: room, status: 'resume',
          } });
        }
      }
    }
    refreshBoard().catch(error => {
      if (!active) return;
      if ([401, 403].includes(error.response?.status)) {
        clearStandings();
        setGameBoard(null);
      } else {
        setGameBoard(previous => previous?.owner === boardOwner ? previous : null);
      }
    });
    return () => { active = false; controller.abort(); };
  }, [needsGameDetails, activeView, fetchBoard, boardOwner, user?.enrollmentKey, user?.userId, boardAttempt, gameProgressVersion]);

  function readUpdatedProgress(courseId) {
    return reads.read('updated:' + courseId, () =>
      getProgress(courseId, { includeLeaderboard: courseId !== GAME_BATCH }));
  }

  function dashboardDetails(courseId, date) {
    const game = courseId === GAME_BATCH;
    return [
      reads.read('weeks:' + courseId, () => getCourseWeeks(courseId), game ? 60000 : 30000),
      reads.read('progress:' + courseId + ':' + date,
        () => getProgress(courseId, { includeLeaderboard: !game, clientDate: date }), game ? 10000 : 0),
    ];
  }

  // AI Beginners Cohort states
  const isAiCohort = Boolean(
    (activeCourse?.name && activeCourse.name.toLowerCase().includes('ai')) ||
    (activeCourse?.title && activeCourse.title.toLowerCase().includes('ai')) ||
    (activeCourse?.courseId && activeCourse.courseId.toLowerCase().includes('ai')) ||
    (activeCourse?.courseName && activeCourse.courseName.toLowerCase().includes('ai'))
  );

  const [aiLang, setAiLang] = useState(() => localStorage.getItem('stepsmart_ai_lang') || 'hindi');
  const handleToggleAiLang = (lang) => {
    setAiLang(lang);
    localStorage.setItem('stepsmart_ai_lang', lang);
  };

  const [aiModuleId, setAiModuleId] = useState('module-2');
  const [aiSlideIndex, setAiSlideIndex] = useState(0);
  const [aiMode, setAiMode] = useState('learner');
  const handleSelectAiModule = (moduleId, slideIdx = 0) => {
    setAiModuleId(moduleId);
    setAiSlideIndex(slideIdx);
  };
  const [aiGymChallenges, setAiGymChallenges] = useState(() => {
    try {
      const savedOwner = localStorage.getItem('stepsmart_ai_gym_owner');
      if (savedOwner && user?.username && savedOwner !== user.username) {
        localStorage.removeItem('stepsmart_ai_gym_challenges_v3');
        localStorage.removeItem('stepsmart_j_submitted');
        return INITIAL_GYM_CHALLENGES;
      }
      const saved = localStorage.getItem('stepsmart_ai_gym_challenges_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return INITIAL_GYM_CHALLENGES.map(initC => {
            const found = parsed.find(p => p.day === initC.day);
            return found ? {
              ...initC,
              completed: Boolean(found.completed),
              scoreAwarded: found.scoreAwarded || initC.scoreAwarded,
              answer: extractAiAnswerText(found.answer),
              selectedOption: typeof found.selectedOption === 'number' ? found.selectedOption : undefined,
            } : initC;
          });
        }
      }
      return INITIAL_GYM_CHALLENGES;
    } catch {
      return INITIAL_GYM_CHALLENGES;
    }
  });

  const [aiGymModalDay, setAiGymModalDay] = useState(null);
  const [aiGymInput, setAiGymInput] = useState('');
  const [aiGymSelectedOption, setAiGymSelectedOption] = useState(null);
  const [aiCopiedId, setAiCopiedId] = useState(null);
  const [adminAiGymSubmissions, setAdminAiGymSubmissions] = useState([]);
  const [adminStudentsMap, setAdminStudentsMap] = useState({});

  const openAiGymModal = (challenge) => {
    if (!challenge) return;
    setAiGymModalDay(challenge);
    const existingAns = extractAiAnswerText(challenge.answer);
    setAiGymInput(existingAns);
    if (typeof challenge.selectedOption === 'number') {
      setAiGymSelectedOption(challenge.selectedOption);
    } else if (challenge.type === 'quiz' && existingAns !== '') {
      const parsedIdx = parseInt(existingAns, 10);
      setAiGymSelectedOption(!isNaN(parsedIdx) ? parsedIdx : null);
    } else {
      setAiGymSelectedOption(null);
    }
  };

  async function enrichAdminLeaderboardAndSubmissions(targetCourseId, baseLeaderboard, isTargetAi, allCoursesList) {
    if (targetCourseId === GAME_BATCH) return baseLeaderboard;
    if (!(isAdmin || user?.isAdmin || user?.username === 'admin') || !targetCourseId) return baseLeaderboard;
    try {
      const [stuRes, progRes] = await Promise.all([
        reads.read('students:' + targetCourseId, () => adminGetStudents(targetCourseId)).catch(() => ({ data: { students: [] } })),
        reads.read('allProgress:' + targetCourseId, () => adminGetAllProgress(targetCourseId)).catch(() => ({ data: { progress: [], gymSubmissions: [] } })),
      ]);

      const stList = stuRes?.data?.students || [];
      const progList = progRes?.data?.progress || [];
      const gymList = progRes?.data?.gymSubmissions || [];

      const studentLookup = {};
      const enrolledIds = new Set();
      const entryMap = new Map();

      const getDisplayForStudent = (st, fallbackId) =>
        (st?.name && st.name.trim()) ||
        (st?.email && st.email.trim().split('@')[0]) ||
        st?.Username ||
        `Student ${String(fallbackId || '').slice(-6) || 'Unknown'}`;

      for (const st of stList) {
        const info = {
          name: st.name || st.email || st.Username,
          email: st.email || '',
          sub: st.sub || st.Username,
          enrolled: Boolean(st.enrolled),
        };
        if (st.Username) studentLookup[st.Username] = info;
        if (st.email) studentLookup[st.email] = info;
        if (st.sub) studentLookup[st.sub] = info;

        // Strictly add ONLY students enrolled in targetCourseId (AI Beginners cohort only)
        if (st.enrolled === true) {
          const uid = st.sub || st.Username || st.email;
          if (uid) {
            enrolledIds.add(uid);
            if (st.Username) enrolledIds.add(st.Username);
            if (st.email) enrolledIds.add(st.email);
            if (!entryMap.has(uid)) {
              entryMap.set(uid, {
                userId: uid,
                displayName: getDisplayForStudent(st, uid),
                email: st.email || '',
                completedLectures: 0,
                completedQuizzes: 0,
                assignmentsSubmitted: 0,
                score: 0,
                totalPoints: 0,
                isCurrentUser: uid === (user?.userId || user?.sub || user?.username),
              });
            }
          }
        }
      }

      // Preserve server-computed scores only for students enrolled in this cohort
      for (const base of (baseLeaderboard || [])) {
        if (!base?.userId) continue;
        const matched = studentLookup[base.userId] || studentLookup[base.email];
        const canonicalId = matched?.sub || base.userId;
        if (enrolledIds.size > 0 && !enrolledIds.has(canonicalId) && !enrolledIds.has(base.userId)) {
          continue;
        }
        const existing = entryMap.get(canonicalId);
        if (existing) {
          existing.score = Math.max(existing.score || 0, base.score || base.totalPoints || 0);
          existing.totalPoints = Math.max(existing.totalPoints || 0, base.totalPoints || base.score || 0);
          existing.completedLectures = Math.max(existing.completedLectures || 0, base.completedLectures || 0);
          existing.assignmentsSubmitted = Math.max(existing.assignmentsSubmitted || 0, base.assignmentsSubmitted || 0);
        } else {
          entryMap.set(canonicalId, { ...base, userId: canonicalId });
        }
      }

      // Tally gym XP by user strictly for this cohort's submissions (dedup taking max score per user+date)
      const gymXpByUser = new Map();
      const lectureXpByUser = new Map();
      const gymBestByUserDate = new Map();
      const filteredAiSubs = [];

      for (const g of gymList) {
        if (!g?.userId) continue;
        if (g.courseId && g.courseId !== targetCourseId) continue;
        const matchedStudent = studentLookup[g.userId] || studentLookup[g.studentEmail];
        const canonicalId = matchedStudent?.sub || g.userId;
        if (enrolledIds.size > 0 && !enrolledIds.has(canonicalId) && !enrolledIds.has(g.userId)) continue;

        const rawAns = g.answer;
        const cleanAns = extractAiAnswerText(rawAns);
        const resolvedDay = g.day || (typeof rawAns === 'object' && rawAns !== null ? rawAns.day : null) || INITIAL_GYM_CHALLENGES.find(c => c.date === g.date)?.day || null;
        const isAiSub = isTargetAi || g.type === 'ai-gym-response' || resolvedDay != null;
        const pts = (isAiSub && g.score === 1) ? 20 : (typeof g.score === 'number' ? g.score : (isTargetAi ? 20 : 1));

        const gKey = `${canonicalId}#${g.date}`;
        const prevBest = gymBestByUserDate.get(gKey);
        if (!prevBest || pts > prevBest.pts) {
          gymBestByUserDate.set(gKey, { canonicalId, pts });
        }

        if (isAiSub && !prevBest) {
          filteredAiSubs.push({
            ...g,
            userId: canonicalId,
            day: resolvedDay,
            answer: cleanAns,
            score: pts,
            studentName: g.studentName || matchedStudent?.name || canonicalId,
            studentEmail: g.studentEmail || matchedStudent?.email || '',
          });
        }
      }

      for (const { canonicalId, pts } of gymBestByUserDate.values()) {
        gymXpByUser.set(canonicalId, (gymXpByUser.get(canonicalId) || 0) + pts);
      }

      for (const p of progList) {
        if (p?.videoComplete && p?.userId) {
          const matchedStudent = studentLookup[p.userId];
          const canonicalId = matchedStudent?.sub || p.userId;
          if (enrolledIds.size > 0 && !enrolledIds.has(canonicalId) && !enrolledIds.has(p.userId)) continue;
          lectureXpByUser.set(canonicalId, (lectureXpByUser.get(canonicalId) || 0) + 2);
        }
      }

      for (const [uid, gXp] of gymXpByUser.entries()) {
        const lXp = lectureXpByUser.get(uid) || 0;
        const existing = entryMap.get(uid);
        if (existing) {
          const aXp = existing.assignmentPoints || 0;
          const computedTotal = gXp + lXp + aXp;
          existing.totalPoints = Math.max(existing.totalPoints || 0, computedTotal);
          existing.score = existing.totalPoints;
        }
      }

      setAdminStudentsMap(studentLookup);
      setAdminAiGymSubmissions(filteredAiSubs.sort((a, b) => (b.submittedAt || '').localeCompare(a.submittedAt || '')));

      const mergedList = [...entryMap.values()]
        .sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0) || (a.displayName || '').localeCompare(b.displayName || ''))
        .map((entry, idx) => ({ ...entry, rank: idx + 1 }));
      setLeaderboard(mergedList);
      return mergedList;
    } catch (e) {
      console.warn('Admin leaderboard enrichment failed:', e);
      return baseLeaderboard;
    }
  }

  // Activity Journal states
  const [journalTask, setJournalTask] = useState(() => localStorage.getItem('stepsmart_j_task') || '');
  const [journalHelp, setJournalHelp] = useState(() => localStorage.getItem('stepsmart_j_help') || '');
  const [journalTimeBefore, setJournalTimeBefore] = useState(() => localStorage.getItem('stepsmart_j_before') || '');
  const [journalTimeWith, setJournalTimeWith] = useState(() => localStorage.getItem('stepsmart_j_with') || '');
  const [journalReusable, setJournalReusable] = useState(() => localStorage.getItem('stepsmart_j_reuse') || '');
  const [journalSubmitted, setJournalSubmitted] = useState(() => localStorage.getItem('stepsmart_j_submitted') === 'true');

  const handleSaveJournal = async (e) => {
    e.preventDefault();
    if (user?.username) localStorage.setItem('stepsmart_ai_gym_owner', user.username);
    localStorage.setItem('stepsmart_j_task', journalTask);
    localStorage.setItem('stepsmart_j_help', journalHelp);
    localStorage.setItem('stepsmart_j_before', journalTimeBefore);
    localStorage.setItem('stepsmart_j_with', journalTimeWith);
    localStorage.setItem('stepsmart_j_reuse', journalReusable);
    localStorage.setItem('stepsmart_j_submitted', 'true');
    setJournalSubmitted(true);

    if (activeCourse?.courseId) {
      try {
        const summaryText = `Task: ${journalTask} | How AI helped: ${journalHelp} | Time before: ${journalTimeBefore} -> with AI: ${journalTimeWith} | Reusable: ${journalReusable}`;
        await submitGymAnswer(activeCourse.courseId, 'journal-m0', {
          text: summaryText,
          answer: summaryText,
          day: 0,
          challengeTitle: 'Module 0 Activity Journal',
          score: 25,
          type: 'ai-gym-response',
        });
        reads.clear();
        const progRes = await readUpdatedProgress(activeCourse.courseId);
        if (progRes?.data?.leaderboard) {
          setLeaderboard(progRes.data.leaderboard);
          enrichAdminLeaderboardAndSubmissions(activeCourse.courseId, progRes.data.leaderboard, isAiCohort, courses);
        }
        if (progRes?.data?.gymProgress) setGymProgress(progRes.data.gymProgress);
      } catch (err) {
        console.warn('Journal backend sync error:', err);
      }
    }
    toast.success('Activity journal saved! +25 XP awarded.');
  };

  const handleCompleteAiGymDay = async () => {
    if (!aiGymModalDay) return;
    if (aiGymModalDay.day > TODAY_GYM_DAY) {
      toast.error(aiLang === 'hindi' ? '🔒 यह चुनौती अभी लॉक है और सबमिट नहीं की जा सकती।' : '🔒 This challenge is locked and cannot be submitted yet.');
      return;
    }
    const isQuizType = aiGymModalDay.type === 'quiz';
    if (isQuizType && aiGymSelectedOption === null) {
      toast.error(aiLang === 'hindi' ? 'कृपया पहले अपना विकल्प (A/B/C/D) चुनें।' : 'Please select an option (A/B/C/D) first.');
      return;
    }
    if (!isQuizType && !String(aiGymInput || '').trim()) {
      toast.error(aiLang === 'hindi' ? 'सबमिट करने से पहले कृपया अपना उत्तर लिखें।' : 'Please enter your answer before submitting.');
      return;
    }

    const isToday = aiGymModalDay.day === TODAY_GYM_DAY;
    const pointsAwarded = isToday ? 20 : 8;
    const challengeDateKey = aiGymModalDay.date || (INITIAL_GYM_CHALLENGES.find(c => c.day === aiGymModalDay.day)?.date) || '2026-12-01';

    const optsList = (aiLang === 'hindi' ? (aiGymModalDay.optionsHi || aiGymModalDay.options) : (aiGymModalDay.options || aiGymModalDay.optionsHi)) || [];
    const finalAnswerText = isQuizType
      ? (optsList[aiGymSelectedOption] || String(aiGymSelectedOption))
      : String(aiGymInput).trim();

    const submissionPayload = {
      text: finalAnswerText,
      answer: finalAnswerText,
      selectedIndex: isQuizType ? aiGymSelectedOption : undefined,
      day: aiGymModalDay.day,
      challengeTitle: aiGymModalDay.caseStudyTitleHi || aiGymModalDay.caseStudyTitle || aiGymModalDay.challenge,
      score: pointsAwarded,
      type: 'ai-gym-response',
    };

    if (activeCourse?.courseId) {
      try {
        await submitGymAnswer(activeCourse.courseId, challengeDateKey, submissionPayload);
      } catch (err) {
        console.warn('Initial submit returned error, attempting question seed & retry:', err);
        try {
          await adminSaveGymQuestion(activeCourse.courseId, {
            date: challengeDateKey,
            day: aiGymModalDay.day,
            type: aiGymModalDay.type || 'text',
            text: aiGymModalDay.questionPromptHi || aiGymModalDay.questionPrompt,
            title: aiGymModalDay.caseStudyTitleHi || aiGymModalDay.caseStudyTitle,
            options: aiGymModalDay.options || null,
            optionsHi: aiGymModalDay.optionsHi || null,
            correctIndex: typeof aiGymModalDay.correctIndex === 'number' ? aiGymModalDay.correctIndex : null,
            explanation: aiGymModalDay.feedback || aiGymModalDay.challenge || '',
            explanationHi: aiGymModalDay.feedbackHi || aiGymModalDay.challengeHi || '',
            isAiGym: true,
            score: pointsAwarded,
          });
          await submitGymAnswer(activeCourse.courseId, challengeDateKey, submissionPayload);
        } catch (retryErr) {
          console.error('Failed to submit AI Gym response to backend on retry:', retryErr);
        }
      }

      try {
        reads.clear();
        const progRes = await readUpdatedProgress(activeCourse.courseId);
        if (progRes?.data?.leaderboard) {
          setLeaderboard(progRes.data.leaderboard);
          enrichAdminLeaderboardAndSubmissions(activeCourse.courseId, progRes.data.leaderboard, isAiCohort, courses);
        }
        if (progRes?.data?.gymProgress) setGymProgress(progRes.data.gymProgress);
      } catch (_) {}
    }

    const updated = aiGymChallenges.map(c =>
      c.day === aiGymModalDay.day
        ? {
            ...c,
            completed: true,
            scoreAwarded: c.completed ? (c.scoreAwarded || pointsAwarded) : pointsAwarded,
            answer: finalAnswerText,
            selectedOption: isQuizType ? aiGymSelectedOption : undefined,
          }
        : c
    );
    setAiGymChallenges(updated);
    if (user?.username) localStorage.setItem('stepsmart_ai_gym_owner', user.username);
    localStorage.setItem('stepsmart_ai_gym_challenges_v3', JSON.stringify(updated));

    if (isToday) {
      toast.success(`🎉 Day ${aiGymModalDay.day} Completed! +${pointsAwarded} XP awarded!`);
    } else {
      toast.success(`⏱️ Day ${aiGymModalDay.day} Completed! +${pointsAwarded} XP awarded.`);
    }
    setAiGymModalDay(null);
    setAiGymInput('');
    setAiGymSelectedOption(null);
  };

  const handleCopyAiPrompt = (text, id) => {
    navigator.clipboard.writeText(text);
    setAiCopiedId(id);
    toast.success('Prompt copied to clipboard!');
    setTimeout(() => setAiCopiedId(null), 2500);
  };

  // Global Resources States
  const [expandedResources, setExpandedResources] = useState({});
  const toggleResource = (id) => {
    setExpandedResources(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTabClick = (viewId) => {
    setActiveView(viewId);
    if (viewId === 'dashboard') {
      setSearchParams({});
    } else {
      setSearchParams({ view: viewId });
    }
  };

  const [activeCoursesTab, setActiveCoursesTab] = useState('videos');
  const [expandedGroups, setExpandedGroups] = useState({});
  const [expandedAssignments, setExpandedAssignments] = useState({});
  const [activeAssignmentsTab, setActiveAssignmentsTab] = useState('assignment');
  const [hoveredReminderId, setHoveredReminderId] = useState(null);
  const [clickedReminderId, setClickedReminderId] = useState(null);
  const weeklyReminderCardRef = useRef(null);
  const reminderLeaveTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (reminderLeaveTimeoutRef.current) {
        clearTimeout(reminderLeaveTimeoutRef.current);
      }
    };
  }, []);
  const [calendarMonth, setCalendarMonth] = useState(() => startOfMonthFn(toZonedTime(new Date(), TIMEZONE_IST)));
  const [selectedCalendarDate, setSelectedCalendarDate] = useState('');
  const [displayNameInput, setDisplayNameInput] = useState('');
  const [settingsMessage, setSettingsMessage] = useState('');
  const [savingDisplayName, setSavingDisplayName] = useState(false);
  const [linkedinUrlInput, setLinkedinUrlInput] = useState('');
  const [timezoneInput, setTimezoneInput] = useState('UTC');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [whatsappNotifications, setWhatsappNotifications] = useState(false);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (weeklyReminderCardRef.current && weeklyReminderCardRef.current.contains(e.target)) {
        return;
      }
      setClickedReminderId(null);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    if (user) {
      setLinkedinUrlInput(user.website || localStorage.getItem(`settings_linkedin_${user.username}`) || '');
      setTimezoneInput(localStorage.getItem(`settings_timezone_${user.username}`) || 'UTC');
      setEmailNotifications(localStorage.getItem(`settings_email_${user.username}`) !== 'false');
      setWhatsappNotifications(localStorage.getItem(`settings_whatsapp_${user.username}`) === 'true');
    }
  }, [user]);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isTablet, setIsTablet] = useState(
    typeof window !== 'undefined' ? (window.innerWidth >= 768 && window.innerWidth < 1024) : false
  );
  const isCompact = isMobile || isTablet;
  const [loading, setLoading] = useState(() => {
    const hasCache = clientDashboardCache && clientDashboardCache.username === user?.username;
    return !hasCache && !warmGame;
  });
  const [error, setError] = useState('');
  // Tracks whether we've done the initial data load so profile updates
  // don't retrigger a full dashboard reload.
  const hasLoadedRef = useRef(false);

  // Wait for Amplify to restore the session before fetching data.
  // Without this, loadData fires before fetchAuthSession() resolves on a hard
  // refresh, the request goes unsigned, and the user sees "Showing cached data".
  useEffect(() => {
    if (!authLoading && user && !hasLoadedRef.current) {
      hasLoadedRef.current = true;
      loadData();
    }
  }, [authLoading, user]);

  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      setIsMobile(w < 768);
      setIsTablet(w >= 768 && w < 1024);
    }

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const groups = activeCoursesTab === 'videos'
      ? buildWeekGroups(weeks)
      : buildRecordedSessionGroups(weeks);
    if (groups.length === 0) return;

    setExpandedGroups((prev) => {
      const relevant = groups.filter((group) => Object.prototype.hasOwnProperty.call(prev, group.groupNumber));
      if (relevant.length > 0) {
        const next = {};
        relevant.forEach((group) => { next[group.groupNumber] = prev[group.groupNumber]; });
        return next;
      }

      const firstIncomplete = groups.find((group) =>
        activeCoursesTab === 'videos'
          ? group.lessons.some((lesson) => weekStatus(lesson, progressMap[lesson.weekId]) !== 'complete')
          : group.sessions.length > 0,
      ) || groups[0];

      return { [firstIncomplete.groupNumber]: true };
    });
  }, [weeks, activeCoursesTab, progressMap]);

  useEffect(() => {
    const entries = expandCalendarEntries(buildCalendarEventDefinitions(weeks));
    if (entries.length === 0) return;

    const todayZoned = toZonedTime(new Date(), TIMEZONE_IST);
    const currentMonthStart = startOfMonthFn(todayZoned);

    setCalendarMonth((prev) => {
      const prevHasEvents = entries.some((entry) => {
        const entryDate = parseDateKey(entry.dateKey);
        return entryDate && isSameMonth(entryDate, prev);
      });

      const currentMonthHasEvents = entries.some((entry) => {
        const entryDate = parseDateKey(entry.dateKey);
        return entryDate && isSameMonth(entryDate, currentMonthStart);
      });

      if (isSameMonth(prev, currentMonthStart) || currentMonthHasEvents) {
        return currentMonthStart;
      }

      if (prevHasEvents) {
        return prev;
      }

      return currentMonthStart;
    });

    setSelectedCalendarDate((prev) => {
      if (prev && entries.some((entry) => entry.dateKey === prev)) return prev;
      
      const todayKey = toDateKey(todayZoned);
      const hasTodayEvent = entries.some((entry) => entry.dateKey === todayKey);
      if (hasTodayEvent) return todayKey;

      return entries[0].dateKey;
    });
  }, [weeks]);

  useEffect(() => {
    setDisplayNameInput(getDisplayName(user));
  }, [user]);

  useEffect(() => {
    setActiveView(getInitialDashboardView(searchParams));
  }, [searchParams]);

  async function loadData() {
    const selection = selectionVersion.current;
    const hasCache = clientDashboardCache && clientDashboardCache.username === user?.username;
    if (!hasCache && !warmGame) {
      setLoading(true);
    }
    setError('');

    try {
      const todayStr = toDateKey(new Date());
      const savedCourseId = typeof window !== 'undefined' ? localStorage.getItem('stepsmart_selected_course_id') : null;
      const urlCourseParam = searchParams.get('course') || searchParams.get('cohort');
      const knownCourseId = urlCourseParam || savedCourseId || activeCourse?.courseId || clientDashboardCache?.activeCourse?.courseId;
      const preferredCourseId = knownCourseId || 'course-001';

      // The standings endpoint independently enforces enrollment. Overlap the
      // first read with course discovery, but publish only after confirmation.
      function preloadStandings() {
        if (activeView === 'dashboard' && !rewardPending.current && !readStandings(user?.enrollmentKey)) {
          fetchBoard(true, false).catch(() => {}); // the effect owns errors and retries
        }
      }
      if (knownCourseId === GAME_BATCH) preloadStandings();

      // Verify independently so slow lesson or leaderboard requests cannot block launch.
      const details = !knownCourseId || preferredCourseId === GAME_BATCH
        ? null : Promise.allSettled(dashboardDetails(preferredCourseId, todayStr));
      async function courseDetails(id) {
        const [weeks, progress] = details && id === preferredCourseId
          ? await details : await Promise.allSettled(dashboardDetails(id, todayStr));
        if (weeks.status === 'rejected') throw weeks.reason;
        if (progress.status === 'rejected') throw progress.reason;
        return [weeks.value, progress.value];
      }
      let courseList = [];
      try {
        courseList = await fetchDashboardCourses(options =>
          reads.read('enrollment', () => getMyCourses(options), 0, false));
        rememberEnrollment(user.enrollmentKey, courseList);
        const game = courseList.find(c => c.courseId === GAME_BATCH);
        if (!game) {
          clearStandings();
          setGameBoard(null);
        }
        setEnrollment({ userId: user.userId, status: game ? 'confirmed' : 'denied' });

      } catch (error) {
        if ([401, 403].includes(error.response?.status)) {
          clearStandings();
          setGameBoard(null);
        }
        clearEnrollment();
        setEnrollment({ userId: user.userId, status: 'unavailable' });
        if (preferredCourseId === GAME_BATCH) {
          if (!hasCache) setActiveCourse({ courseId: GAME_BATCH, name: 'The Product Game' });
          return;
        }
      }
      if (selection !== selectionVersion.current) return;
      if (!courseList.length && preferredCourseId === GAME_BATCH) {
        setCourses([]);
        setActiveCourse({ courseId: GAME_BATCH, name: 'The Product Game' });
        return;
      }

      let actualCourse = null;
      let weeksData = [];
      let suppData = null;
      let progressData = {};

      if (courseList.length > 0) {
        setCourses(courseList);
        actualCourse = courseList.find(c =>
          c.courseId === preferredCourseId ||
          (urlCourseParam && (c.name?.toLowerCase().includes(urlCourseParam.toLowerCase()) || c.courseId?.toLowerCase().includes(urlCourseParam.toLowerCase())))
        ) || courseList[0];
        setActiveCourse(actualCourse);
        if (typeof window !== 'undefined' && actualCourse?.courseId) {
          try { localStorage.setItem('stepsmart_selected_course_id', actualCourse.courseId); } catch (_) {}
        }

        // The Courses tab needs only verified membership. Other tabs request
        // their data through needsGameDetails, including on a direct visit.
        if (actualCourse.courseId === GAME_BATCH) {
          if (knownCourseId !== GAME_BATCH) preloadStandings();
          return;
        }
        const [weeksRes, progressRes] = await courseDetails(actualCourse.courseId);
        weeksData = weeksRes.data?.weeks || [];
        suppData = weeksRes.data?.supplementalContent || null;
        progressData = progressRes.data || {};

        const isActualCourseAi = Boolean(
          actualCourse?.name?.toLowerCase().includes('ai') ||
          actualCourse?.courseId?.toLowerCase().includes('ai') ||
          actualCourse?.title?.toLowerCase().includes('ai')
        );
        if (weeksData.length === 0 && isActualCourseAi) {
          weeksData = [{
            weekId: 'ai-week-0',
            weekNumber: 1,
            displayWeekNumber: 'Module 0',
            weekTitle: 'AI Foundations & Everyday Assistant',
            lessons: [{
              weekId: 'ai-week-0',
              courseId: actualCourse.courseId,
              displayWeekNumber: 'Module 0',
              weekNumber: 1,
              title: 'AI: Ab kaam karne ka tareeka badalne wala hai!',
              description: '14 interactive presentation slides and hands-on micro-experiments.',
              status: 'in-progress'
            }]
          }];
        }
      } else {
        // Fallback synthetic course path
        const syntheticCourse = {
          courseId: preferredCourseId,
          name: COURSE_NAME_OVERRIDES[preferredCourseId] || 'Active Course',
          description: '',
        };
        courseList = [syntheticCourse];
        setCourses(courseList);
        actualCourse = syntheticCourse;
        setActiveCourse(syntheticCourse);

        const [weeksRes, progressRes] = await courseDetails(preferredCourseId);
        weeksData = weeksRes.data?.weeks || [];
        suppData = weeksRes.data?.supplementalContent || null;
        progressData = progressRes.data || {};
      }

      if (!suppData) {
        const suppWeek = (weeksData || []).find((w) => w.weekId === '__supplemental__');
        if (suppWeek) {
          suppData = {
            assignments: suppWeek.assignments || [],
            liveRecordedSessions: suppWeek.liveRecordedSessions || [],
            calendarEvents: suppWeek.calendarEvents || [],
            reminders: suppWeek.reminders || [],
            resources: suppWeek.resources || [],
          };
        }
      }

      if (selection !== selectionVersion.current) return;
      setWeeks(weeksData);

      const nextProgressMap = {};
      for (const progress of (progressData.progress || [])) {
        nextProgressMap[progress.weekId] = progress;
      }
      setProgressMap(nextProgressMap);

      const leaderboardData = progressData.leaderboard || [];
      setLeaderboard(leaderboardData);

      setSupplementalContent(suppData);

      const nextGymProgress = progressData.gymProgress || [];
      let nextGymQuestions = progressData.gymQuestions || [];
      const existingDates = new Set(nextGymQuestions.map(q => q.date));
      if (!existingDates.has(todayStr) || actualCourse?.name?.toLowerCase().includes('batch 2') || actualCourse?.name?.toLowerCase().includes('accelerator')) {
        const merged = [...nextGymQuestions, ...BATCH_2_PRODUCT_DESIGN_CASE_STUDY.filter(q => !existingDates.has(q.date))];
        nextGymQuestions = merged.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      }
      const nextGymStreak = progressData.gymStreak || 0;

      setGymProgress(nextGymProgress);
      setGymQuestions(nextGymQuestions);
      setGymStreak(nextGymStreak);

      if (nextGymProgress.length > 0) {
        if (nextGymProgress.some(p => p.date === 'journal-m0')) {
          setJournalSubmitted(true);
        }
        setAiGymChallenges(INITIAL_GYM_CHALLENGES.map(c => {
          const match = nextGymProgress.find(p => p.date === c.date || p.day === c.day || (p.date && p.date.endsWith(`-${c.day}`)));
          if (match) {
            const normalizedAns = extractAiAnswerText(match.answer);
            const resolvedOption = typeof match.selectedIndex === 'number'
              ? match.selectedIndex
              : (c.type === 'quiz' && c.options ? c.options.findIndex((opt, idx) => opt === normalizedAns || (c.optionsHi && c.optionsHi[idx] === normalizedAns) || String(idx) === normalizedAns) : undefined);
            return {
              ...c,
              completed: true,
              scoreAwarded: (match.score === 1 ? 20 : match.score) || c.scoreAwarded || 20,
              answer: normalizedAns || extractAiAnswerText(c.answer),
              selectedOption: typeof resolvedOption === 'number' && resolvedOption >= 0 ? resolvedOption : c.selectedOption,
            };
          }
          return c;
        }));
      }

      // Auto-sync locally completed challenges to server if missing on backend
      try {
        const completedLocal = JSON.parse(localStorage.getItem('stepsmart_ai_gym_challenges_v3') || '[]');
        const missingOnServer = (Array.isArray(completedLocal) ? completedLocal : []).filter(locC =>
          locC.completed && locC.answer && !nextGymProgress.some(p => p.date === locC.date)
        );
        const targetCourseId = actualCourse?.courseId || activeCourse?.courseId;
        if (missingOnServer.length > 0 && targetCourseId && targetCourseId !== GAME_BATCH) {
          Promise.all(missingOnServer.map(async (m) => {
            try {
              await submitGymAnswer(targetCourseId, m.date, {
                text: extractAiAnswerText(m.answer),
                answer: extractAiAnswerText(m.answer),
                day: m.day,
                challengeTitle: m.caseStudyTitle || m.challenge,
                score: m.scoreAwarded || 20,
                type: 'ai-gym-response',
              });
            } catch (e) {
              console.warn('Auto-sync gym answer error:', e);
            }
          })).then(() => {
            readUpdatedProgress(targetCourseId).then(res => {
              if (res.data?.leaderboard) {
                setLeaderboard(res.data.leaderboard);
                enrichAdminLeaderboardAndSubmissions(targetCourseId, res.data.leaderboard, isActualCourseAi, courseList);
              }
              if (res.data?.gymProgress) setGymProgress(res.data.gymProgress);
            }).catch(() => {});
          });
        }
      } catch (syncErr) {
        console.warn('Local gym progress sync error:', syncErr);
      }

      // Auto-seed AI Gym questions in DynamoDB & enrich leaderboard + submissions for admin
      const isActualCourseAi = Boolean(
        actualCourse?.name?.toLowerCase().includes('ai') ||
        actualCourse?.courseId?.toLowerCase().includes('ai') ||
        actualCourse?.title?.toLowerCase().includes('ai')
      );
      if (isAdmin || user?.isAdmin || user?.username === 'admin') {
        const seedTargets = courseList.length > 0 ? courseList : ((actualCourse || activeCourse) ? [actualCourse || activeCourse] : []);
        if (seedTargets.length > 0 && !sessionStorage.getItem('stepsmart_ai_gym_seeded_v10')) {
          sessionStorage.setItem('stepsmart_ai_gym_seeded_v10', 'true');
          ensureAiGymQuestionsSeeded(seedTargets).catch(() => {});
        }
        const targetIdForAdmin = actualCourse?.courseId || activeCourse?.courseId;
        if (targetIdForAdmin) {
          enrichAdminLeaderboardAndSubmissions(targetIdForAdmin, leaderboardData, isActualCourseAi, courseList);
        }
      }

      // Save to local cache & localStorage (including PM Gym data)
      clientDashboardCache = {
        username: user?.username,
        courses: courseList,
        weeks: weeksData,
        progressMap: nextProgressMap,
        leaderboard: leaderboardData,
        activeCourse: actualCourse,
        supplementalContent: suppData,
        gymProgress: nextGymProgress,
        gymQuestions: nextGymQuestions,
        gymStreak: nextGymStreak,
      };
      savePersistedDashboardCache(user?.username, clientDashboardCache);

      setExpandedGroups({});
      setExpandedAssignments({});
    } catch (err) {
      console.error('Dashboard loadData error:', err);
      if (hasCache) {
        toast.warning('Could not refresh dashboard. Showing cached data.');
      } else {
        setError('Failed to load your courses. Please refresh.');
      }
    } finally {
      if (selection === selectionVersion.current) setLoading(false);
    }
  }

  async function loadCourse(courseId, courseList, isActive = () => true) {
    const selection = selectionVersion.current;
    try {
      const todayStr = toDateKey(new Date());
      const currentSelectedCourse = (courseList || courses || []).find(c => c.courseId === courseId) || activeCourse || (courseList && courseList[0]) || (courses && courses[0]);
      const isCourseAi = Boolean(
        courseId?.toLowerCase().includes('ai') ||
        currentSelectedCourse?.name?.toLowerCase().includes('ai') ||
        currentSelectedCourse?.title?.toLowerCase().includes('ai')
      );

      const [weeksRequest, progressRequest] = dashboardDetails(courseId, todayStr);
      const [weeksRes, progressRes] = await Promise.all([
        weeksRequest.catch(() => ({ data: { weeks: [] } })),
        progressRequest.catch(() => ({ data: {} })),
      ]);
      if (!isActive()) return;

      let weeksData = weeksRes?.data?.weeks || [];
      if (weeksData.length === 0 && isCourseAi) {
        weeksData = [{
          weekId: 'ai-week-0',
          weekNumber: 1,
          displayWeekNumber: 'Module 0',
          weekTitle: 'AI Foundations & Everyday Assistant',
          lessons: [{
            weekId: 'ai-week-0',
            courseId: courseId,
            displayWeekNumber: 'Module 0',
            weekNumber: 1,
            title: 'AI: Ab kaam karne ka tareeka badalne wala hai!',
            description: '14 interactive presentation slides and hands-on micro-experiments.',
            status: 'in-progress'
          }]
        }];
      }

      let suppData = weeksRes?.data?.supplementalContent || null;
      if (!suppData) {
        const suppWeek = (weeksData || []).find((w) => w.weekId === '__supplemental__');
        if (suppWeek) {
          suppData = {
            assignments: suppWeek.assignments || [],
            liveRecordedSessions: suppWeek.liveRecordedSessions || [],
            calendarEvents: suppWeek.calendarEvents || [],
            reminders: suppWeek.reminders || [],
            resources: suppWeek.resources || [],
          };
        }
      }
      if (selection !== selectionVersion.current) return;
      setWeeks(weeksData);

      const nextProgressMap = {};
      for (const progress of (progressRes?.data?.progress || [])) {
        nextProgressMap[progress.weekId] = progress;
      }

      setProgressMap(nextProgressMap);
      const leaderboardData = progressRes?.data?.leaderboard || [];
      setLeaderboard(leaderboardData);

      setSupplementalContent(suppData);

      const nextGymProgress = progressRes?.data?.gymProgress || [];
      let nextGymQuestions = progressRes?.data?.gymQuestions || [];
      const existingDates = new Set(nextGymQuestions.map(q => q.date));
      if (!existingDates.has(todayStr) || currentSelectedCourse?.name?.toLowerCase().includes('batch 2') || currentSelectedCourse?.name?.toLowerCase().includes('accelerator')) {
        const merged = [...nextGymQuestions, ...BATCH_2_PRODUCT_DESIGN_CASE_STUDY.filter(q => !existingDates.has(q.date))];
        nextGymQuestions = merged.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      }
      const nextGymStreak = progressRes?.data?.gymStreak || 0;

      setGymProgress(nextGymProgress);
      setGymQuestions(nextGymQuestions);
      setGymStreak(nextGymStreak);

      if (nextGymProgress.length > 0) {
        if (nextGymProgress.some(p => p.date === 'journal-m0')) {
          setJournalSubmitted(true);
        }
        setAiGymChallenges(INITIAL_GYM_CHALLENGES.map(c => {
          const match = nextGymProgress.find(p => p.date === c.date || p.day === c.day || (p.date && p.date.endsWith(`-${c.day}`)));
          if (match) {
            const normalizedAns = extractAiAnswerText(match.answer);
            const resolvedOption = typeof match.selectedIndex === 'number'
              ? match.selectedIndex
              : (c.type === 'quiz' && c.options ? c.options.findIndex((opt, idx) => opt === normalizedAns || (c.optionsHi && c.optionsHi[idx] === normalizedAns) || String(idx) === normalizedAns) : undefined);
            return {
              ...c,
              completed: true,
              scoreAwarded: (match.score === 1 ? 20 : match.score) || c.scoreAwarded || 20,
              answer: normalizedAns || extractAiAnswerText(c.answer),
              selectedOption: typeof resolvedOption === 'number' && resolvedOption >= 0 ? resolvedOption : c.selectedOption,
            };
          }
          return c;
        }));
      }

      // Auto-sync locally completed challenges to server if missing on backend
      try {
        const completedLocal = JSON.parse(localStorage.getItem('stepsmart_ai_gym_challenges_v3') || '[]');
        const missingOnServer = (Array.isArray(completedLocal) ? completedLocal : []).filter(locC =>
          locC.completed && locC.answer && !nextGymProgress.some(p => p.date === locC.date)
        );
        const targetCourseId = courseId || currentSelectedCourse?.courseId || activeCourse?.courseId;
        if (missingOnServer.length > 0 && targetCourseId && targetCourseId !== GAME_BATCH) {
          Promise.all(missingOnServer.map(async (m) => {
            try {
              await submitGymAnswer(targetCourseId, m.date, {
                text: extractAiAnswerText(m.answer),
                answer: extractAiAnswerText(m.answer),
                day: m.day,
                challengeTitle: m.caseStudyTitle || m.challenge,
                score: m.scoreAwarded || 20,
                type: 'ai-gym-response',
              });
            } catch (e) {
              console.warn('Auto-sync gym answer error:', e);
            }
          })).then(() => {
            readUpdatedProgress(targetCourseId).then(res => {
              if (res.data?.leaderboard) {
                setLeaderboard(res.data.leaderboard);
                enrichAdminLeaderboardAndSubmissions(targetCourseId, res.data.leaderboard, isCourseAi, courseList || courses);
              }
              if (res.data?.gymProgress) setGymProgress(res.data.gymProgress);
            }).catch(() => {});
          });
        }
      } catch (syncErr) {
        console.warn('Local gym progress sync error:', syncErr);
      }

      // Auto-seed AI Gym questions in DynamoDB & enrich leaderboard + submissions for admin
      if (isAdmin || user?.isAdmin || user?.username === 'admin') {
        const allCourseTargets = (courseList && courseList.length > 0) ? courseList : (courses && courses.length > 0 ? courses : [{ courseId }]);
        if (!sessionStorage.getItem('stepsmart_ai_gym_seeded_v10')) {
          sessionStorage.setItem('stepsmart_ai_gym_seeded_v10', 'true');
          ensureAiGymQuestionsSeeded(allCourseTargets).catch(() => {});
        }
        const targetIdForAdmin = courseId || currentSelectedCourse?.courseId || activeCourse?.courseId;
        if (targetIdForAdmin) {
          enrichAdminLeaderboardAndSubmissions(targetIdForAdmin, leaderboardData, isCourseAi, allCourseTargets);
        }
      }

      // Save to module cache & localStorage (including PM Gym data)
      clientDashboardCache = {
        username: user?.username,
        courses: courseList || courses,
        weeks: weeksData,
        progressMap: nextProgressMap,
        leaderboard: leaderboardData,
        activeCourse: currentSelectedCourse,
        supplementalContent: suppData,
        gymProgress: nextGymProgress,
        gymQuestions: nextGymQuestions,
        gymStreak: nextGymStreak,
      };
      savePersistedDashboardCache(user?.username, clientDashboardCache);

      setExpandedGroups({});
      setExpandedAssignments({});
    } catch {
      const hasCache = clientDashboardCache && clientDashboardCache.username === user?.username;
      if (!hasCache) {
        setError('Failed to load course content.');
      }
    }
  }

  async function handleSelectCourse(course) {
    if (!course || course.courseId === activeCourse?.courseId) return;
    const selection = ++selectionVersion.current;
    setActiveCourse(course);
    if (typeof window !== 'undefined' && course?.courseId) {
      try { localStorage.setItem('stepsmart_selected_course_id', course.courseId); } catch (_) {}
    }
    if (course.courseId === GAME_BATCH) {
      setLoading(false);
      setWeeks([]);
      setProgressMap({});
      setLeaderboard([]);
      setSupplementalContent(null);
      setGymProgress([]);
      setGymQuestions([]);
      setGymStreak(0);
      return;
    }
    setLoading(true);
    setError('');

    try {
      await loadCourse(course.courseId, courses);
    } finally {
      if (selection === selectionVersion.current) setLoading(false);
    }
  }

  async function handleSignOut() {
    if (user?.username) {
      try {
        localStorage.removeItem(`dashboard_cache_${user.username}`);
      } catch (e) {
        console.error("Failed to clear persisted cache", e);
      }
    }
    reads.clear();
    clientDashboardCache = null; // Clear cache on sign out
    await logout();
    navigate('/login', { replace: true });
  }

  async function handleSaveDisplayName(e) {
    e.preventDefault();
    setSavingDisplayName(true);
    setSettingsMessage('');

    try {
      const result = await updateProfile(displayNameInput, linkedinUrlInput);
      if (result.error) {
        setSettingsMessage(result.error);
        return;
      }
      if (user) {
        localStorage.setItem(`settings_linkedin_${user.username}`, linkedinUrlInput);
        localStorage.setItem(`settings_timezone_${user.username}`, timezoneInput);
        localStorage.setItem(`settings_email_${user.username}`, emailNotifications ? 'true' : 'false');
        localStorage.setItem(`settings_whatsapp_${user.username}`, whatsappNotifications ? 'true' : 'false');
        try { localStorage.removeItem(`dashboard_cache_${user.username}`); } catch {}
      }
      reads.clear();
      clientDashboardCache = null;
      const nextName = displayNameInput.trim();
      setLeaderboard((prev) => prev.map((row) => (
        row.isCurrentUser ? { ...row, displayName: nextName } : row
      )));
      if (activeCourse?.courseId) {
        loadCourse(activeCourse.courseId, courses).catch(() => {});
      }
      setSettingsMessage('Profile settings saved.');
    } catch (err) {
      setSettingsMessage('Failed to save profile settings.');
    } finally {
      setSavingDisplayName(false);
    }
  }

  function toggleWeekGroup(groupNumber) {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupNumber]: !prev[groupNumber],
    }));
  }

  function toggleAssignment(assignmentId) {
    setExpandedAssignments((prev) => ({
      ...prev,
      [assignmentId]: !prev[assignmentId],
    }));
  }

  function changeCalendarMonth(offset) {
    setCalendarMonth((prev) => addMonths(prev, offset));
    setSelectedCalendarDate('');
  }

  function jumpToCurrentMonth() {
    const todayZoned = toZonedTime(new Date(), TIMEZONE_IST);
    setCalendarMonth(startOfMonthFn(todayZoned));
    setSelectedCalendarDate(toDateKey(todayZoned));
  }
  if (error) return (
    <div style={s.error} role="alert">
      {error} <button type="button" onClick={loadData}>Retry</button>
    </div>
  );

  const weekGroups = buildWeekGroups(weeks);
  const recordedSessionGroups = buildRecordedSessionGroups(weeks);
  const courseAssignments = buildAssignments(weeks);
  const lessonsWeeks = weeks.filter((week) => week.weekId !== '__supplemental__');
  const completedCount = lessonsWeeks.filter((week) => weekStatus(week, progressMap[week.weekId]) === 'complete').length;
  const remainingCount = Math.max(lessonsWeeks.length - completedCount, 0);
  const progressPercent = lessonsWeeks.length > 0 ? Math.round((completedCount / lessonsWeeks.length) * 100) : 0;
  const completedAiDrills = (aiGymChallenges || []).filter(c => c.completed).length;
  const aiDrillsXp = (aiGymChallenges || []).reduce((sum, c) => sum + (c.completed ? (c.scoreAwarded || 20) : 0), 0);
  const myAiPoints = isAiCohort
    ? aiDrillsXp + (journalSubmitted ? 25 : 0)
    : 0;
  const longestGymStreak = calculateLongestGymStreak(gymProgress);

  const displayName = getDisplayName(user);
  // Ignore cached activity scores and responses from a previously selected course.
  const showBoard = gameBoard?.owner === boardOwner &&
    (gameAccess === 'confirmed' || gameAccess === 'cached');
  const visibleBoard = gameBatch ? (showBoard ? gameBoard.rows : []) : leaderboard;
  let rawLeaderboard = (visibleBoard || [])
    .filter(entry => gameBatch === Number.isFinite(entry.gamePoints))
    .map(entry => gameBatch ? { ...entry, totalPoints: entry.gamePoints } : { ...entry });
  let userEntry = rawLeaderboard.find(entry => entry.isCurrentUser || (user?.userId && entry.userId === user.userId));

  if (isAiCohort && rawLeaderboard.length === 0) {
    if (!(isAdmin || user?.isAdmin || user?.username === 'admin')) {
      userEntry = {
        userId: user?.userId || user?.username || 'current_user',
        displayName: displayName || user?.username || 'You',
        isCurrentUser: true,
        totalPoints: myAiPoints,
        score: myAiPoints,
        completedLectures: completedCount > 0 ? 1 : 0,
        assignmentsSubmitted: journalSubmitted ? 1 : 0,
      };
      rawLeaderboard.push(userEntry);
    }
  }

  // Always show the complete list of cohort peers sorted by XP descending
  const leaderboardRows = gameBatch ? rawLeaderboard : rawLeaderboard
    .sort((a, b) => {
      const ptsDiff = (b.totalPoints || 0) - (a.totalPoints || 0);
      if (ptsDiff !== 0) return ptsDiff;
      return (a.displayName || '').localeCompare(b.displayName || '');
    });

  if (!gameBatch) leaderboardRows.forEach((entry, idx) => {
    entry.rank = idx + 1;
  });

  const myLeaderboardEntry = userEntry || leaderboardRows.find((entry) => entry.isCurrentUser || (user?.userId && entry.userId === user.userId)) || null;
  const productGameProgress = getProductGameProgress(
    gameBatch && gameBoard?.owner === boardOwner ? gameBoard.gameProgress : null,
  );
  const rawGameStreakStats = computeGameStreakStats(productGameProgress.completedDates);
  const gameStreakStats = {
    ...rawGameStreakStats,
    longestStreak: Math.max(rawGameStreakStats.longestStreak, productGameProgress.longestStreak),
  };
  const gameWeekDays = getCurrentWeekGameDaysIST(productGameProgress.completedDates);
  const completedGameDays = productGameProgress.completedDays;
  const completedGameRooms = productGameProgress.roomsCompleted;
  const activeGameProgressPercent = productGameProgress.missionProgress;
  const activeGameDay = productGameProgress.currentDay;
  const isActiveGameDayComplete = productGameProgress.status === 'completed';
  const isActiveGameDayResumable = productGameProgress.status === 'resume';
  const activeGameDayName = activeGameDay ? `Day ${String(activeGameDay).padStart(2, '0')}` : 'Loading game day…';
  const activeGameDayLabel = activeGameDayName + (isActiveGameDayResumable && productGameProgress.resumeRoom
    ? ` · Room ${String(productGameProgress.resumeRoom).padStart(2, '0')}` : '');
  const activeGameAction = !activeGameDay
    ? 'Loading game day…'
    : isActiveGameDayComplete
      ? `${activeGameDayLabel} completed`
      : isActiveGameDayResumable ? `Resume ${activeGameDayLabel}` : `Start ${activeGameDayLabel}`;
  const topLeaderboard = leaderboardRows;
  const assignmentsSubmittedCount = myLeaderboardEntry?.assignmentsSubmitted || (isAiCohort && journalSubmitted ? 1 : 0);
  const currentDateLabel = formatDateLabel();
  const calendarEventDefinitions = buildCalendarEventDefinitions(weeks);
  const calendarEntries = expandCalendarEntries(calendarEventDefinitions);
  const calendarEntriesByDate = buildCalendarEntriesByDate(calendarEntries);
  const visibleCalendarMonth = startOfMonth(calendarMonth);
  const calendarGridDays = buildCalendarGridDays(visibleCalendarMonth);
  const visibleMonthDateKeys = calendarGridDays.map((date) => toDateKey(date));
  const today = new Date();
  const todayKey = toDateKey(today);
  const firstVisibleEventKey = visibleMonthDateKeys.find((dateKey) => (calendarEntriesByDate[dateKey] || []).length > 0);
  const visibleToday = calendarGridDays.some((date) => isSameDate(date, today));
  const defaultSelectedDateKey = firstVisibleEventKey || (visibleToday ? todayKey : toDateKey(visibleCalendarMonth));
  const activeSelectedDateKey = selectedCalendarDate && visibleMonthDateKeys.includes(selectedCalendarDate)
    ? selectedCalendarDate
    : defaultSelectedDateKey;

  const focusItems = [];
  const allLessons = weekGroups.flatMap((group) => group.lessons);
  const activeLesson = allLessons.find((lesson) => {
    const status = weekStatus(lesson, progressMap[lesson.weekId]);
    return status === 'in-progress' || status === 'quiz-ready';
  }) || allLessons.find((lesson) => weekStatus(lesson, progressMap[lesson.weekId]) === 'not-started');

  if (activeLesson) {
    const status = weekStatus(activeLesson, progressMap[activeLesson.weekId]);
    focusItems.push({
      title: status === 'quiz-ready' ? 'Quiz unlocked' : 'Continue your next lesson',
      subtitle: `${activeLesson.displayWeekNumber} • ${activeLesson.title}`,
      to: `/learn/${activeLesson.courseId}/${activeLesson.weekId}`,
      cta: status === 'quiz-ready' ? 'Open lesson' : 'Resume lesson',
    });
  }

  const qaLesson = allLessons.find((lesson) => progressMap[lesson.weekId]?.videoComplete && lesson.qaLink);
  if (qaLesson) {
    focusItems.push({
      title: 'Q&A available',
      subtitle: `You can book the session for ${qaLesson.title}`,
      href: qaLesson.qaLink,
      cta: 'Book session',
    });
  }

  const upcomingLesson = allLessons.find((lesson) => {
    const status = weekStatus(lesson, progressMap[lesson.weekId]);
    return status === 'not-started' && lesson.weekId !== activeLesson?.weekId;
  });

  if (upcomingLesson) {
    focusItems.push({
      title: 'Up next',
      subtitle: `${upcomingLesson.displayWeekNumber} • ${upcomingLesson.title}`,
      to: `/learn/${upcomingLesson.courseId}/${upcomingLesson.weekId}`,
      cta: 'Preview lesson',
    });
  }

  const currentGroup = weekGroups.find((group) =>
    group.lessons.some((lesson) => weekStatus(lesson, progressMap[lesson.weekId]) !== 'complete'),
  ) || weekGroups[weekGroups.length - 1];

  const shellStyle = {
    ...s.shell,
    gridTemplateColumns: isCompact ? '1fr' : '210px minmax(0, 1fr)',
  };

  const sidebarStyle = {
    ...s.sidebar,
    minHeight: isCompact ? 'auto' : '100vh',
    height: isCompact ? 'auto' : '100vh',
    maxHeight: isCompact ? 'none' : '100vh',
    position: isCompact ? 'relative' : 'sticky',
    top: 0,
    alignSelf: isCompact ? 'stretch' : 'start',
    overflowX: 'hidden',
    overflowY: isCompact ? 'visible' : 'auto',
  };

  const mainStyle = {
    ...s.main,
    padding: isMobile ? '1rem 0.75rem 3.5rem 0.75rem' : isTablet ? '1.5rem 1.25rem 2.5rem 1.25rem' : '2rem',
    gap: isMobile ? '1rem' : '1.5rem',
  };

  function renderDashboardView() {
    const assignmentsTotal = courseAssignments.length;
    const courseScore = myLeaderboardEntry?.totalPoints || 0;
    const continueLesson = activeLesson || upcomingLesson || null;
    const continueLessonPercent = continueLesson
      ? getLessonProgressPercent(continueLesson, progressMap[continueLesson.weekId])
      : 0;
    const leaderboardList = topLeaderboard.filter((entry) => !entry.isCurrentUser).slice(0, 6);
    const activeCourseLine = activeCourse?.name
      ? `ACTIVE COURSE: ${activeCourse.name}${currentGroup ? ` (Week ${currentGroup.groupNumber})` : ''}`
      : 'ACTIVE COURSE: Not assigned yet';

    const todayStr = toDateKey(new Date());
    const todayQuestion = gymQuestions.find(q => q.date === todayStr);
    const todaySubmission = gymProgress.find(p => p.date === todayStr);
    const hasSolvedToday = !!todaySubmission;

    // Use target timezone to calculate the correct active day of the week
    const zonedTodayDate = toZonedTime(new Date(), TIMEZONE_IST);
    const dayOfWeek = getDay(zonedTodayDate); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const isClosedDay = false;

    function getYesterdayGymDate(todayDate) {
      let d = toZonedTime(todayDate, TIMEZONE_IST);
      d = subDays(d, 1);
      return toDateKey(d);
    }
    const yesterdayDateStr = getYesterdayGymDate(new Date());
    const yesterdayQuestion = gymQuestions.find(q => q.date === yesterdayDateStr);
    const yesterdaySubmission = gymProgress.find(p => p.date === yesterdayDateStr);

    // Calculate weekly goal days (All 7 days of current week) in IST
    const todayDate = new Date();
    const monday = startOfWeek(zonedTodayDate, { weekStartsOn: 1 });
    
    const activeIndices = [0, 1, 2, 3, 4, 5, 6];
    const weekdaysLabel = ['M', 'T', 'W', 'Th', 'F', 'Sa', 'Su'];
    
    const weeklyGoalDays = activeIndices.map((idx, index) => {
      const d = addDays(monday, idx);
      const dStr = toDateKey(d);
      
      const sub = gymProgress.find(p => p.date === dStr);
      const question = gymQuestions.find(q => q.date === dStr);

      const dMid = new Date(dStr + 'T12:00:00Z');
      const todayMid = new Date(toDateKey(todayDate) + 'T12:00:00Z');

      return {
        label: weekdaysLabel[index],
        dateStr: dStr,
        active: !!sub,
        isToday: dStr === toDateKey(todayDate),
        isFuture: dMid > todayMid,
        question,
        submission: sub,
      };
    });

    // Weekly Reminder Card
    const renderWeeklyReminderCard = () => {
      const suppWeek = (weeks || []).find((w) => w.weekId === '__supplemental__');
      const defaultReminders = isAiCohort ? WEEKLY_REMINDERS : [];
      const reminders = (supplementalContent?.reminders && supplementalContent.reminders.length > 0)
        ? supplementalContent.reminders
        : (suppWeek?.reminders && suppWeek.reminders.length > 0)
          ? suppWeek.reminders
          : defaultReminders;
      return (
        <div
          ref={weeklyReminderCardRef}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(20, 49, 86, 0.08)',
            borderRadius: '20px',
            padding: '1.35rem 1.5rem',
            boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            height: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem', fontWeight: 500 }}>
                Weekly Reminder
              </span>
              <span style={{ fontSize: '0.9rem' }}>⏰</span>
            </div>
            
            {reminders.length === 0 ? (
              <div style={{ color: 'var(--muted-foreground)', fontSize: '0.8125rem', padding: '0.25rem 0' }}>
                No weekly reminders.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {reminders.map((rem) => {
                  const isShowing = hoveredReminderId === rem.id || clickedReminderId === rem.id;
                  return (
                    <div
                      key={rem.id}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.45rem',
                        cursor: rem.description ? 'pointer' : 'default',
                      }}
                      onMouseEnter={() => {
                        if (reminderLeaveTimeoutRef.current) {
                          clearTimeout(reminderLeaveTimeoutRef.current);
                          reminderLeaveTimeoutRef.current = null;
                        }
                        if (rem.description) setHoveredReminderId(rem.id);
                      }}
                      onMouseLeave={() => {
                        if (reminderLeaveTimeoutRef.current) {
                          clearTimeout(reminderLeaveTimeoutRef.current);
                        }
                        reminderLeaveTimeoutRef.current = setTimeout(() => {
                          setHoveredReminderId(null);
                        }, 400);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (rem.description) {
                          setClickedReminderId(prev => prev === rem.id ? null : rem.id);
                        }
                      }}
                    >
                      <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8125rem', lineHeight: '1.2' }}>•</span>
                      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
                        <span style={{
                          fontSize: '0.8125rem',
                          fontWeight: 550,
                          color: 'var(--foreground)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}>
                          {rem.title}
                        </span>
                        {rem.deadline && (
                          <span style={{ fontSize: '0.7rem', color: '#027A9B', fontWeight: 600 }}>
                            {rem.deadline}
                          </span>
                        )}
                      </div>

                      {isShowing && rem.description && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: '100%',
                            left: '50%',
                            transform: 'translateX(-50%) translateY(-8px)',
                            background: '#ffffff',
                            color: '#334155',
                            padding: '0.75rem 0.9rem',
                            borderRadius: '8px',
                            border: '1px solid rgba(20, 49, 86, 0.12)',
                            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1)',
                            zIndex: 100,
                            minWidth: '200px',
                            maxWidth: '280px',
                            fontSize: '0.75rem',
                            lineHeight: '1.45',
                            pointerEvents: 'auto',
                            textAlign: 'left',
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div style={{ fontWeight: 700, marginBottom: '0.25rem', color: '#027A9B', fontSize: '0.8125rem' }}>Details</div>
                          <div style={{ wordBreak: 'break-word', whiteSpace: 'normal', fontWeight: 500 }}>{renderTextWithLinks(rem.description)}</div>
                          <div
                            style={{
                              position: 'absolute',
                              top: '100%',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: 0,
                              height: 0,
                              borderLeft: '6px solid transparent',
                              borderRight: '6px solid transparent',
                              borderTop: '6px solid #ffffff',
                            }}
                          />
                          <div
                            style={{
                              position: 'absolute',
                              top: '100%',
                              left: '50%',
                              transform: 'translateX(-50%) translateY(1px)',
                              width: 0,
                              height: 0,
                              borderLeft: '6px solid transparent',
                              borderRight: '6px solid transparent',
                              borderTop: '6px solid rgba(20, 49, 86, 0.12)',
                              zIndex: -1,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
    };

    // Calendar Card
    const renderMiniCalendarCard = () => {
      const weekdaysHeader = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      const zonedTodayDate = toZonedTime(new Date(), TIMEZONE_IST);
      const currentDay = getDate(zonedTodayDate);
      const currentMonth = zonedTodayDate.getMonth();
      const currentYear = zonedTodayDate.getFullYear();
      
      const monthStart = startOfMonthFn(zonedTodayDate);
      const firstDay = getDay(monthStart);
      const numDays = getDaysInMonth(zonedTodayDate);
      
      const cells = [];
      for (let i = 0; i < firstDay; i++) {
        cells.push(null);
      }
      for (let d = 1; d <= numDays; d++) {
        cells.push(d);
      }

      const totalCells = firstDay + numDays;
      const numRows = Math.ceil(totalCells / 7);
      const cellHeight = gameBatch
        ? (isCompact ? (numRows > 5 ? 14 : 16) : (numRows > 5 ? 16 : 19))
        : (isCompact ? (numRows > 5 ? 13 : 15) : (numRows > 5 ? 16 : 18));
      const rowGap = gameBatch
        ? (isCompact ? '2px' : (numRows > 5 ? '2px' : '3px'))
        : (isCompact ? '1px' : (numRows > 5 ? '2px' : '4px'));

      return (
        <div
          style={{
            background: '#ffffff',
            border: '1px solid rgba(20, 49, 86, 0.08)',
            borderRadius: isCompact ? '16px' : '20px',
            padding: isCompact ? '0.85rem 0.9rem' : '1rem 1.25rem',
            boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: isCompact ? '156px' : '180px',
            height: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.35rem', flexWrap: 'nowrap' }}>
              <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
                {new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(zonedTodayDate)}
              </span>
              <span style={{ color: '#027A9B', fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                Daily Calendar
              </span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', fontWeight: 600, color: 'var(--muted-foreground)', fontSize: '0.625rem', marginBottom: '0.2rem' }}>
              {weekdaysHeader.map((w, idx) => (
                <div key={idx} style={{ padding: '0' }}>{w}</div>
              ))}
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', rowGap: rowGap }}>
              {cells.map((d, idx) => {
                if (d === null) return <div key={idx} style={{ height: `${cellHeight}px` }} />;
                
                const dayOfWeek = idx % 7; // 0 = Sun, 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat
                const isClosed = false;

                const dStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const sub = gymProgress.find(p => p.date === dStr);
                const isCompleted = gameBatch
                  ? productGameProgress.completedDates.includes(dStr)
                  : !!sub;
                const isTodayCell = d === currentDay;
                
                let cellStyle = {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: `${cellHeight}px`,
                  width: `${cellHeight}px`,
                  margin: 'auto',
                  borderRadius: '50%',
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  position: 'relative',
                  transition: 'all 0.15s ease',
                  opacity: isClosed ? 0.35 : 1,
                  boxSizing: 'border-box',
                };
                
                if (gameBatch && isCompleted) {
                  cellStyle.background = '#1f2937';
                  cellStyle.color = '#ffffff';
                  cellStyle.fontWeight = 'bold';
                } else if (gameBatch && isTodayCell) {
                  cellStyle.background = '#e8f3f6';
                  cellStyle.color = '#1f2937';
                  cellStyle.border = '2px solid #1f2937';
                  cellStyle.fontWeight = 'bold';
                } else if (isTodayCell) {
                  cellStyle.background = '#027A9B';
                  cellStyle.color = '#ffffff';
                  cellStyle.fontWeight = 'bold';
                  cellStyle.boxShadow = '0 2px 6px rgba(2, 122, 155, 0.25)';
                } else if (isCompleted) {
                  cellStyle.color = '#027A9B';
                  cellStyle.fontWeight = 'bold';
                } else {
                  cellStyle.color = '#334155';
                }
                
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: `${cellHeight}px` }}>
                    <div style={cellStyle}>
                      {gameBatch ? d : (isCompleted ? '✓' : d)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    };

    const renderPmGymQuizModal = () => {
      const todayStr = toDateKey(new Date());
      const todayQuestion = gymQuestions.find(q => q.date === todayStr);
      
      const modalOverlayStyle = {
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.45)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: isMobile ? '0.5rem' : '1rem',
        boxSizing: 'border-box',
      };
      const modalContentStyle = {
        background: '#ffffff',
        borderRadius: isMobile ? '20px' : '24px',
        padding: isMobile ? '1.15rem 0.9rem' : '1.75rem',
        width: '100%',
        maxWidth: '560px',
        maxHeight: isMobile ? '92vh' : 'min(90vh, 760px)',
        boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      };
      const modalHeaderStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.25rem',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '0.75rem',
        flexShrink: 0,
      };
      const modalCloseBtnStyle = {
        background: 'rgba(15, 23, 42, 0.06)',
        border: 'none',
        borderRadius: '50%',
        width: '34px',
        height: '34px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        cursor: 'pointer',
        color: 'var(--foreground)',
        flexShrink: 0,
        transition: 'background 0.15s ease',
      };

      if (!todayQuestion) {
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={modalOverlayStyle}
            onClick={() => setShowPmGymModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              style={modalContentStyle}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={modalHeaderStyle}>
                <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#027A9B', display: 'inline-flex', alignItems: 'center' }}>
                  {gameBatch ? <><span className="symbols" aria-hidden="true" style={{ color: 'var(--pink, #ff2e7a)', letterSpacing: '2px', whiteSpace: 'nowrap', font: '24px Arial', marginRight: '0.5rem' }}>○ △ □</span>The Product Game</> : `🧠 ${isAiCohort ? 'AI Gym Daily Challenge' : 'PM Gym Daily Challenge'}`}
                </span>
                <button type="button" onClick={() => setShowPmGymModal(false)} style={modalCloseBtnStyle}>✕</button>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--muted-foreground)', textAlign: 'center', margin: '2rem 0' }}>
                No gym question scheduled for today yet. Check back later!
              </p>
            </motion.div>
          </motion.div>
        );
      }

      const isQuiz = todayQuestion.type === 'quiz';

      const handleFormSubmit = async (e) => {
        e.preventDefault();
        const ans = isQuiz ? tempSelectedOption : tempTextAnswer;
        if (ans === undefined || ans === '') return;

        const previousGymProgress = gymProgress;
        const previousGymStreak = gymStreak;

        const optimisticProgressItem = {
          date: todayStr,
          type: todayQuestion.type || (isQuiz ? 'quiz' : 'text'),
          answer: String(ans),
          score: 1,
          submittedAt: new Date().toISOString(),
        };

        const nextGymProgress = [
          ...gymProgress.filter((p) => p.date !== todayStr),
          optimisticProgressItem,
        ];

        const hasAlreadySolved = gymProgress.some((p) => p.date === todayStr);
        const nextStreak = gameBatch
          ? calculateGymProgressStreak(nextGymProgress, todayStr)
          : (hasAlreadySolved ? gymStreak : gymStreak + 1);

        // Instant UI & cache update (Optimistic)
        setGymProgress(nextGymProgress);
        setGymStreak(nextStreak);
        setPmGymSubmitted(true);

        if (clientDashboardCache && clientDashboardCache.username === user?.username) {
          clientDashboardCache.gymProgress = nextGymProgress;
          clientDashboardCache.gymStreak = nextStreak;
          savePersistedDashboardCache(user?.username, clientDashboardCache);
        }

        try {
          await submitGymAnswer(activeCourse.courseId, todayStr, ans);
          toast.success(gameBatch ? 'The Product Game response submitted successfully!' : 'PM Gym response submitted successfully!');
        } catch (err) {
          console.error('submitGymAnswer error:', err);
          // Rollback on failure
          setGymProgress(previousGymProgress);
          setGymStreak(previousGymStreak);
          setPmGymSubmitted(false);
          if (clientDashboardCache && clientDashboardCache.username === user?.username) {
            clientDashboardCache.gymProgress = previousGymProgress;
            clientDashboardCache.gymStreak = previousGymStreak;
            savePersistedDashboardCache(user?.username, clientDashboardCache);
          }
          toast.error('Failed to submit response. Please try again.');
        }
      };

      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={modalOverlayStyle}
          onClick={() => {
            setShowPmGymModal(false);
            setPmGymSubmitted(false);
            setTempSelectedOption(undefined);
            setTempTextAnswer('');
          }}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            style={modalContentStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={modalHeaderStyle}>
              <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#027A9B', display: 'inline-flex', alignItems: 'center' }}>
                {gameBatch ? <><span className="symbols" aria-hidden="true" style={{ color: 'var(--pink, #ff2e7a)', letterSpacing: '2px', whiteSpace: 'nowrap', font: '24px Arial', marginRight: '0.5rem' }}>○ △ □</span>The Product Game</> : `🧠 ${isAiCohort ? 'AI Gym Daily Challenge' : 'PM Gym Daily Challenge'}`}
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowPmGymModal(false);
                  setPmGymSubmitted(false);
                  setTempSelectedOption(undefined);
                  setTempTextAnswer('');
                }}
                style={modalCloseBtnStyle}
              >
                ✕
              </button>
            </div>

            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pmGymSubmitted ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <span style={{ fontSize: '3rem' }}>💪</span>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)', margin: '1rem 0 0.5rem' }}>
                    Response Submitted!
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)', lineHeight: '1.4', marginBottom: '1.5rem' }}>
                    Awesome job completing today's daily challenge. Your streak has been updated!
                    <br />
                    <span style={{ fontWeight: 650, color: '#027A9B', marginTop: '0.5rem', display: 'block' }}>
                      Note: The correct answer and explanation will unlock on the next gym day.
                    </span>
                  </p>
                  <button
                    type="button"
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '0.85rem',
                      borderRadius: '12px',
                      fontSize: '0.95rem',
                      fontWeight: 'bold',
                      background: '#027A9B',
                      color: '#ffffff',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      setShowPmGymModal(false);
                      setPmGymSubmitted(false);
                      setTempSelectedOption(undefined);
                      setTempTextAnswer('');
                    }}
                  >
                    Close Gym
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                      Today's Challenge ({todayQuestion.date})
                    </div>
                    <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--foreground)', margin: 0, lineHeight: '1.45' }}>
                      {todayQuestion.text}
                    </p>
                  </div>

                  {isQuiz ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {(todayQuestion.options || []).map((option, idx) => {
                        const isSelected = tempSelectedOption === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setTempSelectedOption(idx)}
                            style={{
                              textAlign: 'left',
                              padding: '0.85rem 1.25rem',
                              borderRadius: '12px',
                              border: isSelected ? '2px solid #027A9B' : '1px solid var(--border)',
                              background: isSelected ? 'rgba(2, 122, 155, 0.08)' : 'var(--card)',
                              color: isSelected ? '#027A9B' : 'var(--foreground)',
                              fontWeight: isSelected ? 700 : 500,
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            <span style={{ marginRight: '0.75rem', fontWeight: 700 }}>
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <label style={s.label}>Your Response</label>
                      <textarea
                        style={{ ...s.textarea, fontSize: '16px', minHeight: isMobile ? '110px' : '120px' }}
                        value={tempTextAnswer}
                        onChange={(e) => setTempTextAnswer(e.target.value)}
                        placeholder="Write your answer details here..."
                        required
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isQuiz ? tempSelectedOption === undefined : !tempTextAnswer.trim()}
                    style={{
                      width: '100%',
                      minHeight: '44px',
                      padding: '0.85rem',
                      borderRadius: '12px',
                      fontSize: '0.95rem',
                      fontWeight: 'bold',
                      color: '#ffffff',
                      border: 'none',
                      background: (isQuiz ? tempSelectedOption === undefined : !tempTextAnswer.trim())
                        ? 'rgba(2, 122, 155, 0.4)'
                        : '#027A9B',
                      cursor: (isQuiz ? tempSelectedOption === undefined : !tempTextAnswer.trim())
                        ? 'not-allowed'
                        : 'pointer',
                    }}
                  >
                    Submit Challenge
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      );
    };

    const renderYesterdayAnswerModal = () => {
      const yesterdayDateStr = getYesterdayGymDate(new Date());
      const yesterdayQ = gymQuestions.find(q => q.date === yesterdayDateStr);
      const yesterdaySub = gymProgress.find(p => p.date === yesterdayDateStr);

      const modalOverlayStyle = {
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.45)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: isMobile ? '0.5rem' : '1rem',
        boxSizing: 'border-box',
      };
      const modalContentStyle = {
        background: '#ffffff',
        borderRadius: isMobile ? '20px' : '24px',
        padding: isMobile ? '1.15rem 0.9rem' : '1.75rem',
        width: '100%',
        maxWidth: '560px',
        maxHeight: isMobile ? '92vh' : 'min(90vh, 760px)',
        boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      };
      const modalHeaderStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.25rem',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '0.75rem',
        flexShrink: 0,
      };
      const modalCloseBtnStyle = {
        background: 'rgba(15, 23, 42, 0.06)',
        border: 'none',
        borderRadius: '50%',
        width: '34px',
        height: '34px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        cursor: 'pointer',
        color: 'var(--foreground)',
        flexShrink: 0,
        transition: 'background 0.15s ease',
      };

      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={modalOverlayStyle}
          onClick={() => setShowYesterdayModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            style={modalContentStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={modalHeaderStyle}>
              <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#027A9B' }}>
                Yesterday's Gym Answer
              </span>
              <button
                type="button"
                onClick={() => setShowYesterdayModal(false)}
                style={modalCloseBtnStyle}
              >
                ✕
              </button>
            </div>

            {yesterdayQ ? (
              <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                    Question from {yesterdayQ.date}
                  </div>
                  <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--foreground)', margin: 0, lineHeight: '1.45' }}>
                    {yesterdayQ.text}
                  </p>
                </div>

                <div style={{ background: 'var(--background)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                    Your Submission
                  </div>
                  {yesterdaySub ? (
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--foreground)', margin: 0, lineHeight: '1.4' }}>
                      {yesterdayQ.type === 'quiz'
                        ? `${String.fromCharCode(65 + Number(yesterdaySub.answer))}. ${yesterdayQ.options?.[Number(yesterdaySub.answer)] || ''}`
                        : yesterdaySub.answer
                      }
                      <span style={{ marginLeft: '0.5rem', fontWeight: 700, color: yesterdaySub.score > 0 ? 'var(--success)' : 'var(--destructive)' }}>
                        {yesterdayQ.type === 'quiz' ? (yesterdaySub.score > 0 ? '✓ Correct' : '✗ Incorrect') : '✓ Completed'}
                      </span>
                    </p>
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: 'var(--destructive)', fontWeight: 600, margin: 0 }}>
                      Not attempted
                    </p>
                  )}
                </div>

                <div style={{ background: 'rgba(2, 122, 155, 0.06)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(2, 122, 155, 0.15)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                    Correct Answer
                  </div>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#027A9B', margin: 0, lineHeight: '1.4' }}>
                    {yesterdayQ.type === 'quiz'
                      ? `${String.fromCharCode(65 + yesterdayQ.correctIndex)}. ${yesterdayQ.options?.[yesterdayQ.correctIndex] || ''}`
                      : yesterdayQ.correctAnswer
                    }
                  </p>
                </div>

                {yesterdayQ.explanation && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                      Explanation
                    </div>
                    <div style={{
                      fontSize: '0.92rem',
                      color: 'var(--foreground)',
                      lineHeight: '1.6',
                      background: 'rgba(15, 23, 42, 0.03)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '1rem',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}>
                      {yesterdayQ.explanation}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p style={{ fontSize: '0.95rem', color: 'var(--muted-foreground)', textAlign: 'center', margin: '2rem 0' }}>
                No gym question scheduled for yesterday.
              </p>
            )}
          </motion.div>
        </motion.div>
      );
    };

    const renderGymDetailModal = () => {
      if (!selectedGymDetailDay) return null;
      const { dateStr, question, submission } = selectedGymDetailDay;

      const modalOverlayStyle = {
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.45)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: isMobile ? '0.5rem' : '1rem',
        boxSizing: 'border-box',
      };
      const modalContentStyle = {
        background: '#ffffff',
        borderRadius: isMobile ? '20px' : '24px',
        padding: isMobile ? '1.15rem 0.9rem' : '1.75rem',
        width: '100%',
        maxWidth: '560px',
        maxHeight: isMobile ? '92vh' : 'min(90vh, 760px)',
        boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      };
      const modalCloseBtnStyle = {
        background: 'rgba(15, 23, 42, 0.06)',
        border: 'none',
        borderRadius: '50%',
        width: '34px',
        height: '34px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        cursor: 'pointer',
        color: 'var(--foreground)',
        flexShrink: 0,
        transition: 'background 0.15s ease',
      };

      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={modalOverlayStyle}
          onClick={() => setSelectedGymDetailDay(null)}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ duration: 0.2 }}
            style={modalContentStyle}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem', flexShrink: 0 }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--foreground)' }}>
                Gym Answer Details
              </span>
              <button
                type="button"
                onClick={() => setSelectedGymDetailDay(null)}
                style={modalCloseBtnStyle}
              >
                ✕
              </button>
            </div>

            {question ? (
              <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                    Question from {dateStr}
                  </div>
                  <p style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--foreground)', margin: 0, lineHeight: '1.45' }}>
                    {question.text}
                  </p>
                </div>

                <div style={{ background: 'var(--background)', borderRadius: '12px', padding: '1rem', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                    Your Submission
                  </div>
                  {submission ? (
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--foreground)', margin: 0, lineHeight: '1.4' }}>
                      {question.type === 'quiz'
                        ? `${String.fromCharCode(65 + Number(submission.answer))}. ${question.options?.[Number(submission.answer)] || ''}`
                        : submission.answer
                      }
                      <span style={{ marginLeft: '0.5rem', fontWeight: 700, color: submission.score > 0 ? 'var(--success)' : 'var(--destructive)' }}>
                        {question.type === 'quiz' ? (submission.score > 0 ? '✓ Correct' : '✗ Incorrect') : '✓ Completed'}
                      </span>
                    </p>
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: 'var(--destructive)', fontWeight: 600, margin: 0 }}>
                      Not attempted
                    </p>
                  )}
                </div>

                <div style={{ background: 'rgba(2, 122, 155, 0.06)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(2, 122, 155, 0.15)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.04em' }}>
                    Correct Answer
                  </div>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#027A9B', margin: 0, lineHeight: '1.4' }}>
                    {question.type === 'quiz'
                      ? `${String.fromCharCode(65 + question.correctIndex)}. ${question.options?.[question.correctIndex] || ''}`
                      : question.correctAnswer
                    }
                  </p>
                </div>

                {question.explanation && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: '0.4rem', letterSpacing: '0.04em' }}>
                      Explanation
                    </div>
                    <div style={{
                      fontSize: '0.92rem',
                      color: 'var(--foreground)',
                      lineHeight: '1.6',
                      background: 'rgba(15, 23, 42, 0.03)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '1rem',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}>
                      {question.explanation}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p style={{ fontSize: '0.95rem', color: 'var(--muted-foreground)', textAlign: 'center', margin: '2rem 0' }}>
                No gym question scheduled for this day.
              </p>
            )}
          </motion.div>
        </motion.div>
      );
    };

    const renderWeeklyGoalTooltipContent = (day) => {
      if (!day) return null;
      
      const isPast = !day.isToday && !day.isFuture;
      
      return (
        <div>
          {isPast ? (
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                {day.dateStr}
              </div>
              {day.question ? (
                <div>
                  <div style={{ fontSize: '0.75rem', background: '#f8fafc', padding: '0.4rem 0.6rem', borderRadius: '8px', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--muted-foreground)' }}>Your Answer: </span>
                    {day.submission ? (
                      <span style={{ fontWeight: 700, color: day.submission.score > 0 ? 'var(--success)' : 'var(--destructive)' }}>
                        {day.question.type === 'quiz'
                          ? (day.question.options?.[Number(day.submission.answer)] || 'Unknown')
                          : day.submission.answer
                        }
                      </span>
                    ) : (
                      <span style={{ fontWeight: 700, color: 'var(--destructive)' }}>Not Attempted</span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', background: 'rgba(2, 122, 155, 0.05)', padding: '0.4rem 0.6rem', borderRadius: '8px', marginBottom: '0px' }}>
                    <span style={{ fontWeight: 600, color: '#027A9B' }}>Correct Answer: </span>
                    <span style={{ fontWeight: 700, color: '#027A9B' }}>
                      {day.question.type === 'quiz'
                        ? (day.question.options?.[day.question.correctIndex] || 'Unknown')
                        : day.question.correctAnswer
                      }
                    </span>
                  </div>
                </div>
              ) : (
                <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', margin: 0 }}>
                  No question scheduled for this day.
                </p>
              )}
            </div>
          ) : day.isToday ? (
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Today
              </div>
              <p style={{ fontSize: '0.8rem', fontWeight: 600, margin: 0 }}>
                {day.active ? 'Challenge completed! Correct answer will unlock on the next gym day.' : 'Challenge active! Solve it in the banner below.'}
              </p>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                Locked Day
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', margin: 0 }}>
                This challenge will unlock on {day.dateStr}.
              </p>
            </div>
          )}
        </div>
      );
    };

    const getLast7GymDays = () => {
      const list = [];
      const d = new Date();
      while (list.length < 7) {
        const day = d.getDay();
        if (day === 1 || day === 2 || day === 4 || day === 5) {
          list.unshift(toDateKey(d));
        }
        d.setDate(d.getDate() - 1);
      }
      return list;
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%' }}>
        <AnimatePresence>
          {showPmGymModal && renderPmGymQuizModal()}
        </AnimatePresence>
        <AnimatePresence>
          {showYesterdayModal && renderYesterdayAnswerModal()}
        </AnimatePresence>
        <AnimatePresence>
          {selectedGymDetailDay && renderGymDetailModal()}
        </AnimatePresence>
        
        {/* PM Gym Banner */}
        <div
          className="lms-gym-banner"
          style={{
            background: 'linear-gradient(135deg, #027A9B 0%, #015D77 100%)',
            borderRadius: isCompact ? '18px' : '24px',
            padding: isCompact ? '1.15rem 1rem' : '1.35rem 2rem',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: isCompact ? '0.85rem' : '1.15rem',
            alignItems: 'stretch',
            boxShadow: '0 10px 30px rgba(2, 122, 155, 0.15)',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
            width: '100%',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: isCompact ? '0.65rem' : '0.85rem' }}>
              {gameBatch ? (
                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: isCompact ? '0.6rem' : '0.85rem' }}>
                  <span
                    className="symbols"
                    aria-hidden="true"
                    style={{
                      color: '#ff2e7a',
                      letterSpacing: '-4px',
                      whiteSpace: 'nowrap',
                      font: isCompact ? '800 28px Arial' : '800 36px Arial',
                      lineHeight: 1,
                      flexShrink: 0,
                      WebkitTextStroke: '1px #ff2e7a',
                    }}
                  >
                    ○ △ □
                  </span>
                  <span
                    style={{
                      color: '#ffffff',
                      fontSize: isCompact ? '0.85rem' : '0.95rem',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      lineHeight: 1.15,
                      textTransform: 'uppercase',
                    }}
                  >
                    THE PRODUCT
                    <br />
                    <b style={{ fontWeight: 800, letterSpacing: '0.16em' }}>GAME</b>
                  </span>
                </h3>
              ) : (
                <>
                  <img
                    src={process.env.PUBLIC_URL + '/pm_gym_brain.png'}
                    alt="PM Gym Brain mascot"
                    style={{
                      width: isCompact ? '40px' : '52px',
                      height: isCompact ? '40px' : '52px',
                      objectFit: 'contain',
                      flexShrink: 0,
                    }}
                  />
                  <h3 style={{ fontSize: isCompact ? '1.25rem' : '1.5rem', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', color: '#ffffff' }}>
                    {isAiCohort ? (aiLang === 'hindi' ? 'AI Gym' : 'AI Gym') : 'PM Gym'}
                  </h3>
                </>
              )}
            </div>
            {isAiCohort && (() => {
              const currentWeekDays = getCurrentWeekGymDaysIST(aiGymChallenges);
              const todaySlot = currentWeekDays.find(d => d.isToday) || currentWeekDays[0];
              const weekDayNum = todaySlot?.weekDayNumber || 1;
              const weekdayStr = aiLang === 'hindi' ? (todaySlot?.weekdayHi || '') : (todaySlot?.weekday || '');

              return (
                <span style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  padding: '0.25rem 0.65rem',
                  borderRadius: '999px',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  whiteSpace: 'normal',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}>
                  {aiLang === 'hindi'
                    ? `7-दिवसीय साप्ताहिक स्ट्रीक (सोम–रवि) • दिन ${weekDayNum} / 7 (${weekdayStr})`
                    : `7-Day Weekly Streak (Mon–Sun) • Day ${weekDayNum} of 7 (${weekdayStr})`}
                </span>
              );
            })()}
          </div>

          {!gameBatch && <p
            className="lms-gym-banner-text"
            style={{
              fontSize: isCompact ? '0.88rem' : '0.94rem',
              color: '#e0f2fe',
              margin: 0,
              opacity: 0.95,
              lineHeight: 1.55,
              width: '100%',
              wordBreak: 'normal',
              overflowWrap: 'break-word',
            }}
          >
            {isAiCohort
              ? (() => {
                  const currentWeekDays = getCurrentWeekGymDaysIST(aiGymChallenges);
                  const todaySlot = currentWeekDays.find(d => d.isToday) || currentWeekDays[0];
                  const todayChallenge = todaySlot?.challenge || aiGymChallenges.find(c => c.day === TODAY_GYM_DAY) || aiGymChallenges[0];
                  const weekDayNum = todaySlot?.weekDayNumber || 1;
                  const weekdayStr = aiLang === 'hindi' ? (todaySlot?.weekdayHi || '') : (todaySlot?.weekday || '');
                  const categoryText = aiLang === 'hindi' ? (todayChallenge.categoryHi || todayChallenge.newExperienceHi || 'एक्सपेरिमेंट') : (todayChallenge.category || todayChallenge.newExperience || 'Experiment');
                  const challengeDesc = aiLang === 'hindi' ? (todayChallenge.challengeHi || todayChallenge.questionPromptHi || todayChallenge.challenge) : (todayChallenge.challenge || todayChallenge.questionPrompt);
                  return `[AI Gym · सप्ताह का दिन ${weekDayNum} / 7 (${weekdayStr}): ${categoryText}] ${challengeDesc} (+20 XP आज)`;
                })()
              : (isClosedDay
                ? 'Closed today for resting. Rest up, or review previous answers!'
                : todayQuestion
                  ? todayQuestion.text
                  : loading
                    ? "Loading today's daily challenge..."
                    : 'No daily question scheduled for today. Check back later!')
            }
          </p>}

          {!gameBatch && <div
            className="lms-gym-actions"
            style={{
              display: 'flex',
              gap: isCompact ? '0.75rem' : '1.25rem',
              alignItems: 'center',
              width: '100%',
              justifyContent: isCompact ? 'stretch' : 'flex-end',
              flexDirection: isMobile ? 'column' : 'row',
              boxSizing: 'border-box',
            }}
          >
            {isAiCohort ? (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', width: isMobile ? '100%' : 'auto' }}>
                {aiGymChallenges.find(c => c.day === TODAY_GYM_DAY)?.completed ? (
                  <button
                    type="button"
                    className="lms-gym-solve-btn"
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '0.8rem 1.5rem',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      cursor: 'not-allowed',
                      width: isMobile ? '100%' : 'auto',
                      minWidth: isMobile ? '0' : '180px',
                      minHeight: '44px',
                      boxSizing: 'border-box',
                    }}
                    disabled
                  >
                    {aiLang === 'hindi' ? 'पूर्ण ✓ (+20 XP)' : 'Completed ✓ (+20 XP)'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="lms-gym-solve-btn"
                    onClick={() => {
                      const todayChallenge = aiGymChallenges.find(c => c.day === TODAY_GYM_DAY) || aiGymChallenges[0];
                      openAiGymModal(todayChallenge);
                    }}
                    style={{
                      background: '#ffffff',
                      color: '#027A9B',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '0.8rem 1.5rem',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      transition: 'transform 0.15s ease',
                      whiteSpace: 'nowrap',
                      width: isMobile ? '100%' : 'auto',
                      minWidth: isMobile ? '0' : '180px',
                      minHeight: '44px',
                      boxSizing: 'border-box',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    {aiLang === 'hindi' ? 'चुनौती हल करें' : 'Solve Challenge'}
                  </button>
                )}
              </div>
            ) : (!isClosedDay && todayQuestion ? (
              hasSolvedToday ? (
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', width: isMobile ? '100%' : 'auto' }}>
                  <button
                    type="button"
                    className="lms-gym-solve-btn"
                    style={{
                      background: 'rgba(255, 255, 255, 0.2)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '0.8rem 1.5rem',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      cursor: 'not-allowed',
                      width: isMobile ? '100%' : 'auto',
                      minWidth: isMobile ? '0' : '180px',
                      minHeight: '44px',
                      boxSizing: 'border-box',
                    }}
                    disabled
                  >
                    Completed ✓
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', width: isMobile ? '100%' : 'auto' }}>
                  <button
                    type="button"
                    className="lms-gym-solve-btn"
                    onClick={() => {
                      setTempSelectedOption(undefined);
                      setTempTextAnswer('');
                      setPmGymSubmitted(false);
                      setShowPmGymModal(true);
                    }}
                    style={{
                      background: '#ffffff',
                      color: '#027A9B',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '0.8rem 1.5rem',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      transition: 'transform 0.15s ease',
                      whiteSpace: 'nowrap',
                      width: isMobile ? '100%' : 'auto',
                      minWidth: isMobile ? '0' : '180px',
                      minHeight: '44px',
                      boxSizing: 'border-box',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    Solve Challenge
                  </button>
                </div>
              )
            ) : (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', width: isMobile ? '100%' : 'auto' }}>
                <span
                  className="lms-gym-solve-btn"
                  style={{
                    background: 'rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    borderRadius: '999px',
                    padding: '0.8rem 1.5rem',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    display: 'inline-block',
                    textAlign: 'center',
                    width: isMobile ? '100%' : 'auto',
                    minWidth: isMobile ? '0' : '180px',
                    minHeight: '44px',
                    boxSizing: 'border-box',
                  }}
                >
                  {isClosedDay ? 'Closed Today 💤' : 'No Question Active'}
                </span>
              </div>
            ))}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', width: isMobile ? '100%' : 'auto', minWidth: isMobile ? '0' : '180px', boxSizing: 'border-box' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#e0f2fe', opacity: 0.9, textAlign: 'center' }}>
                {isAiCohort ? (aiLang === 'hindi' ? 'साप्ताहिक लक्ष्य (सोम–रवि)' : 'Weekly Streak (Mon–Sun)') : 'Weekly Goal'}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: isCompact ? '0.55rem' : '0.35rem', flexWrap: 'nowrap' }}>
                {isAiCohort ? (
                  getCurrentWeekGymDaysIST(aiGymChallenges).map((weekSlot) => {
                    const challenge = weekSlot.challenge;
                    const isDone = Boolean(challenge?.completed);
                    const isTodayDay = weekSlot.isToday;
                    const isLocked = weekSlot.isFuture || !challenge;
                    const dayName = aiLang === 'hindi' ? weekSlot.weekdayHi : weekSlot.weekday;

                    return (
                      <button
                        key={weekSlot.dateStr}
                        type="button"
                        onClick={() => {
                          if (isLocked) {
                            toast.info(aiLang === 'hindi'
                              ? `🔒 ${dayName} (${weekSlot.dateStr}) की चुनौती ${dayName} को ही अनलॉक होगी!`
                              : `🔒 ${dayName} (${weekSlot.dateStr}) challenge unlocks on ${dayName}!`);
                            return;
                          }
                          openAiGymModal(challenge);
                        }}
                        title={isLocked
                          ? (aiLang === 'hindi' ? `🔒 ${dayName} (${weekSlot.dateStr}): लॉक है` : `🔒 ${dayName} (${weekSlot.dateStr}): Locked`)
                          : (aiLang === 'hindi'
                            ? `${dayName} (${weekSlot.dateStr}): ${challenge?.challengeHi || challenge?.challenge || ''}`
                            : `${dayName} (${weekSlot.dateStr}): ${challenge?.challenge || ''}`)}
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: isDone
                            ? '#ffffff'
                            : isTodayDay
                              ? 'rgba(255, 255, 255, 0.95)'
                              : isLocked
                                ? 'rgba(255, 255, 255, 0.12)'
                                : 'rgba(255, 255, 255, 0.3)',
                          color: isDone || isTodayDay
                            ? '#027A9B'
                            : isLocked
                              ? 'rgba(255, 255, 255, 0.5)'
                              : '#ffffff',
                          fontSize: isLocked ? '0.6rem' : '0.72rem',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: isLocked ? 'not-allowed' : 'pointer',
                          border: isTodayDay ? '2px solid #ffffff' : isLocked ? '1px dashed rgba(255, 255, 255, 0.3)' : 'none',
                          padding: 0,
                          outline: 'none',
                          transition: 'all 0.15s ease',
                          opacity: isLocked ? 0.75 : 1,
                        }}
                      >
                        {isDone ? '✓' : isLocked ? '🔒' : weekSlot.shortLabel}
                      </button>
                    );
                  })
                ) : (
                  <Tooltip.Provider delayDuration={150}>
                    {weeklyGoalDays.map((day, idx) => {
                      const isPast = !day.isToday && !day.isFuture;
                      return (
                        <Tooltip.Root key={idx}>
                          <Tooltip.Trigger asChild>
                            <button
                              onClick={() => {
                                if (isPast && day.question) {
                                  setSelectedGymDetailDay(day);
                                }
                              }}
                              style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              background: day.active
                                ? '#ffffff'
                                : day.isFuture
                                  ? 'rgba(255, 255, 255, 0.2)'
                                  : 'rgba(255, 255, 255, 0.4)',
                              color: day.active ? '#027A9B' : '#ffffff',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              border: 'none',
                              padding: 0,
                              outline: 'none',
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {day.active ? '✓' : day.label}
                          </button>
                        </Tooltip.Trigger>
                        
                        <Tooltip.Portal>
                          <Tooltip.Content
                            side="top"
                            align="center"
                            sideOffset={8}
                            avoidCollisions={true}
                            collisionPadding={12}
                            style={{
                              width: '240px',
                              background: '#ffffff',
                              borderRadius: '16px',
                              padding: '1rem',
                              boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                              border: '1px solid rgba(2,122,155,0.15)',
                              color: '#0f172a',
                              zIndex: 9999,
                              textAlign: 'left',
                            }}
                          >
                            {renderWeeklyGoalTooltipContent(day)}
                            <Tooltip.Arrow style={{ fill: '#ffffff' }} />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                      );
                    })}
                  </Tooltip.Provider>
                )}
              </div>
              <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.25)', borderRadius: '999px', overflow: 'hidden', marginTop: '0.2rem' }}>
                <div style={{
                  height: '100%',
                  background: '#ffffff',
                  width: isAiCohort
                    ? `${(getCurrentWeekGymDaysIST(aiGymChallenges).filter(w => w.challenge?.completed).length / 7) * 100}%`
                    : `${(weeklyGoalDays.filter(d => d.active).length / 4) * 100}%`,
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>
          </div>}
        </div>

        {/* Hero Section */}
        <div
          className="lms-dashboard-hero"
          style={{
            ...s.dashboardHero,
            gridTemplateColumns: isCompact ? '1fr' : s.dashboardHero.gridTemplateColumns,
          }}
        >
          <div style={s.dashboardLeft}>
            <div
              className="lms-metric-cards-grid"
              style={{
                ...s.metricCards,
                gridTemplateColumns: isCompact
                  ? 'repeat(2, minmax(0, 1fr))'
                  : 'minmax(0, 0.95fr) minmax(0, 0.95fr) minmax(0, 1.15fr) minmax(0, 1.35fr)',
                gap: isCompact ? '0.75rem' : '1.25rem',
                alignItems: 'stretch',
              }}
            >
              {/* Redesigned Card 1: Lessons */}
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(20, 49, 86, 0.08)',
                  borderRadius: isCompact ? '16px' : '20px',
                  padding: isCompact ? '0.85rem 0.9rem' : '1.15rem 1.25rem',
                  boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: isCompact ? '156px' : '180px',
                  height: '100%',
                  boxSizing: 'border-box',
                }}
              >
                <div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.8rem' : '0.875rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                    {gameBatch ? 'Days Completed' : 'Lessons'}
                  </div>
                  <div style={{ fontSize: isCompact ? '1.4rem' : '1.75rem', fontWeight: 700, color: '#0f172a', marginBottom: isCompact ? '0.35rem' : '0.75rem', display: 'flex', alignItems: 'baseline' }}>
                    <span>{gameBatch ? completedGameDays : (isAiCohort ? '1' : completedCount)}</span>
                    <span style={{ fontSize: isCompact ? '1.05rem' : '1.25rem', color: '#94a3b8', fontWeight: 500 }}>/{gameBatch ? '30' : (isAiCohort ? '1' : lessonsWeeks.length)}</span>
                  </div>
                </div>
                <div>
                  <div style={{ height: '6px', borderRadius: '999px', width: '100%', background: '#e2e8f0', overflow: 'hidden', marginBottom: isCompact ? '0.45rem' : '0.75rem' }}>
                    <div style={{
                      height: '100%',
                      borderRadius: '999px',
                      background: 'var(--primary)',
                      width: gameBatch
                        ? `${(completedGameDays / 30) * 100}%`
                        : (isAiCohort ? '100%' : `${lessonsWeeks.length > 0 ? (completedCount / lessonsWeeks.length) * 100 : 0}%`),
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.75rem' : '0.8125rem', lineHeight: 1.35, display: 'flex', alignItems: 'flex-start', gap: '0.35rem', minWidth: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7, flexShrink: 0, marginTop: '2px' }}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span style={{ minWidth: 0, overflowWrap: 'break-word' }}>{gameBatch
                      ? `${completedGameDays} of 30 game days completed`
                      : (isAiCohort ? 'Module 0 Presentation Active' : (activeLesson ? `1 lesson from ${activeLesson.displayWeekNumber || ('Week ' + (activeLesson.weekNumber || activeLesson.groupNumber || '1'))}` : 'All complete'))}</span>
                  </div>
                </div>
              </div>

              {/* Redesigned Card 2: Assignments */}
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(20, 49, 86, 0.08)',
                  borderRadius: isCompact ? '16px' : '20px',
                  padding: isCompact ? '0.85rem 0.9rem' : '1.15rem 1.25rem',
                  boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: isCompact ? '156px' : '180px',
                  height: '100%',
                  boxSizing: 'border-box',
                }}
              >
                <div>
                  <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.8rem' : '0.875rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                    {gameBatch ? 'Rooms Completed' : 'Assignments'}
                  </div>
                  <div style={{ fontSize: isCompact ? '1.4rem' : '1.75rem', fontWeight: 700, color: '#0f172a', marginBottom: isCompact ? '0.35rem' : '0.75rem', display: 'flex', alignItems: 'baseline' }}>
                    <span>{gameBatch ? completedGameRooms : (isAiCohort ? (journalSubmitted ? '1' : '0') : assignmentsSubmittedCount)}</span>
                    {!gameBatch && <span style={{ fontSize: isCompact ? '1.05rem' : '1.25rem', color: '#94a3b8', fontWeight: 500 }}>/{isAiCohort ? '1' : assignmentsTotal}</span>}
                  </div>
                </div>
                <div>
                  {!gameBatch && <div style={{ height: '6px', borderRadius: '999px', width: '100%', background: '#e2e8f0', overflow: 'hidden', marginBottom: isCompact ? '0.45rem' : '0.75rem' }}>
                    <div style={{
                      height: '100%',
                      borderRadius: '999px',
                      background: 'var(--primary)',
                      width: isAiCohort
                        ? (journalSubmitted ? '100%' : '0%')
                        : `${assignmentsTotal > 0 ? (assignmentsSubmittedCount / assignmentsTotal) * 100 : 0}%`,
                      transition: 'width 0.3s ease'
                    }} />
                  </div>}
                  <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.75rem' : '0.8125rem', lineHeight: 1.35, display: 'flex', alignItems: 'flex-start', gap: '0.35rem', minWidth: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7, flexShrink: 0, marginTop: '2px' }}>
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span style={{ minWidth: 0, overflowWrap: 'break-word' }}>{gameBatch
                      ? `Day ${String(activeGameDay || 1).padStart(2, '0')} · ${completedGameRooms} ${completedGameRooms === 1 ? 'room' : 'rooms'} completed`
                      : (isAiCohort ? (journalSubmitted ? 'Journal Completed ✓' : 'Journal Pending') : 'Submit soon')}</span>
                  </div>
                </div>
              </div>

              {/* Redesigned Card 3: Streak / XP */}
              {gameBatch ? (
                <div
                  data-testid="daily-streak-card"
                  style={{
                    background: '#ffffff',
                    border: '1px solid rgba(20, 49, 86, 0.08)',
                    borderRadius: isCompact ? '16px' : '20px',
                    padding: isCompact ? '0.85rem 0.9rem' : '1.1rem 1.25rem',
                    boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.55rem',
                    minHeight: isCompact ? '156px' : '180px',
                    height: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', minWidth: 0 }}>
                      <Flame size={16} style={{ color: '#f97316', flexShrink: 0 }} aria-hidden="true" />
                      <span style={{ color: '#0f172a', fontSize: isCompact ? '0.8rem' : '0.875rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        Daily Streak
                      </span>
                    </div>
                    
                  </div>

                  <div>
                    <div style={{ fontSize: isCompact ? '1.35rem' : '1.65rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.15, marginBottom: '0.2rem' }}>
                      {gameStreakStats.currentStreak} {gameStreakStats.currentStreak === 1 ? 'day' : 'days'}
                    </div>
                    <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.72rem' : '0.775rem', lineHeight: 1.35 }}>
                      {gameStreakStats.completedToday
                        ? "Today's rooms completed — streak active!"
                        : gameStreakStats.protectedToday
                          ? "Happy New Year! Your streak is protected today."
                        : gameStreakStats.todayKey === "2027-01-01"
                          ? "Happy New Year! Enjoy the break. No mission is due today."
                        : gameStreakStats.currentStreak > 0
                          ? "Complete today's rooms to keep your streak!"
                          : "Complete today's rooms to start your streak!"}
                    </div>
                  </div>

                  <div
                    role="list"
                    aria-label="Weekly streak tracker"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                      gap: isCompact ? '0.2rem' : '0.3rem',
                      alignItems: 'center',
                      width: '100%',
                    }}
                  >
                    {gameWeekDays.map((day) => (
                      <div
                        key={day.dateStr}
                        role="listitem"
                        title={`${day.weekday} (${day.dateStr})${day.isCompleted ? ' - Completed' : day.isToday ? ' - Today' : ''}`}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '0.22rem',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.625rem',
                            fontWeight: day.isToday ? 700 : 600,
                            color: day.isToday ? '#027A9B' : 'var(--muted-foreground)',
                            lineHeight: 1,
                          }}
                        >
                          {day.label}
                        </span>
                        <div
                          aria-label={`${day.weekday}: ${day.isCompleted ? 'completed' : day.isToday ? 'today' : 'incomplete'}`}
                          style={{
                            width: isCompact ? '19px' : '22px',
                            height: isCompact ? '19px' : '22px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            background: day.isCompleted
                              ? '#027A9B'
                              : day.isToday
                                ? '#f0f9ff'
                                : '#f1f5f9',
                            border: day.isCompleted
                              ? '1px solid #027A9B'
                              : day.isToday
                                ? '1.75px solid #027A9B'
                                : '1px solid #e2e8f0',
                            color: '#ffffff',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          {day.isCompleted && <Check size={isCompact ? 11 : 12} strokeWidth={3} aria-hidden="true" />}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      color: 'var(--muted-foreground)',
                      fontSize: isCompact ? '0.75rem' : '0.8125rem',
                      lineHeight: 1.35,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <Crown size={13} style={{ color: '#027A9B', flexShrink: 0 }} aria-hidden="true" />
                    <span>
                      Longest streak: {gameStreakStats.longestStreak} {gameStreakStats.longestStreak === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    background: '#ffffff',
                    border: '1px solid rgba(20, 49, 86, 0.08)',
                    borderRadius: isCompact ? '16px' : '20px',
                    padding: isCompact ? '0.85rem 0.9rem' : '1.15rem 1.25rem',
                    boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: isCompact ? '156px' : '180px',
                    height: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.8rem' : '0.875rem', fontWeight: 500, marginBottom: '0.35rem' }}>
                      {isAiCohort ? (aiLang === 'hindi' ? 'AI XP पॉइंट्स' : 'AI XP Earned') : 'Streak'}
                    </div>
                    <div style={{ fontSize: isCompact ? '1.4rem' : '1.75rem', fontWeight: 700, color: '#0f172a', marginBottom: isCompact ? '0.35rem' : '0.75rem' }}>
                      {isAiCohort
                        ? `+${myAiPoints} XP`
                        : `${(gymStreak === 0 && hasSolvedToday) ? 1 : gymStreak} ${((gymStreak === 0 && hasSolvedToday) ? 1 : gymStreak) === 1 ? 'day' : 'days'}`
                      }
                    </div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--muted-foreground)', fontSize: isCompact ? '0.75rem' : '0.8125rem', lineHeight: 1.35 }}>
                      {isAiCohort
                        ? (() => {
                            const weekDoneCount = getCurrentWeekGymDaysIST(aiGymChallenges).filter(w => w.challenge?.completed).length;
                            return aiLang === 'hindi'
                              ? `साप्ताहिक स्ट्रीक (सोम–रवि): ${weekDoneCount} / 7 दिन`
                              : `Weekly Streak (Mon–Sun): ${weekDoneCount} / 7 days`;
                          })()
                        : `Total: ${gymProgress.length} ${gymProgress.length === 1 ? 'day' : 'days'}`
                      }
                    </div>
                  </div>
                </div>
              )}

              {/* Mini Calendar Card */}
              {renderMiniCalendarCard()}
            </div>

            {/* Row 2: Active Course & Daily Reminders side-by-side */}
            <div className="lms-row2-grid" style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : '1.6fr 1fr', gap: '1.25rem', alignItems: 'stretch' }}>
              <div style={s.continueCard}>
                <div style={s.activeCourse}>
                  {gameBatch
                    ? `ACTIVE COURSE: The Product Game${activeGameDay ? ` (Day ${String(activeGameDay).padStart(2, '0')})` : ''}`
                    : (isAiCohort ? 'ACTIVE COURSE: AI Beginners (Week 2)' : activeCourseLine)}
                </div>
                <div style={{ ...s.headerEyebrow, marginBottom: '0.5rem', color: '#0f172a' }}>
                  Continue Learning
                </div>
                <div style={s.continueTitle}>
                  {gameBatch
                    ? activeGameDayLabel
                    : isAiCohort
                    ? (aiLang === 'hindi'
                      ? 'Module 2 • AI की दुनिया और सही टूल चुनना (12 Slides)'
                      : 'Module 2 • The World of AI & Choosing the Right Tool (12 Slides)')
                    : (continueLesson
                      ? `${continueLesson.displayWeekNumber} • ${continueLesson.title}`
                      : 'No lesson available yet')
                  }
                </div>

                <div style={s.segmentedTrack} role="progressbar" aria-valuenow={gameBatch ? activeGameProgressPercent : undefined} aria-valuemin={gameBatch ? 0 : undefined} aria-valuemax={gameBatch ? 100 : undefined} aria-label={gameBatch ? 'Active game day progress' : undefined}>
                  {Array.from({ length: 5 }, (_, index) => {
                    const segmentPercent = gameBatch
                      ? Math.max(0, Math.min(100, (activeGameProgressPercent - (index * 20)) * 5))
                      : isAiCohort
                      ? (index < 3 ? 100 : 0)
                      : Math.max(0, Math.min(100, (continueLessonPercent - (index * 20)) * 5));
                    return (
                      <div key={index} style={s.segmentedBar}>
                        <div style={{ ...s.segmentedFill, width: `${segmentPercent}%` }} />
                      </div>
                    );
                  })}
                </div>

                {gameBatch ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAutoLaunchProductGame(true);
                      setActiveView('courses');
                    }}
                    disabled={!activeGameDay || isActiveGameDayComplete}
                    style={{ ...s.resumeButton, cursor: activeGameDay && !isActiveGameDayComplete ? 'pointer' : 'default', border: 'none', opacity: activeGameDay && !isActiveGameDayComplete ? 1 : 0.65 }}
                  >
                    <span>{isActiveGameDayComplete ? '✓' : '▶'}</span>
                    <span>{activeGameAction}</span>
                  </button>
                ) : isAiCohort ? (
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectAiModule('module-2', 0);
                      setActiveView('courses');
                    }}
                    style={{ ...s.resumeButton, cursor: 'pointer', border: 'none' }}
                  >
                    <span>▶</span>
                    <span>{aiLang === 'hindi' ? 'सीखना जारी रखें (Resume)' : 'Resume Lesson'}</span>
                  </button>
                ) : continueLesson ? (
                  <Link
                    to={`/learn/${continueLesson.courseId}/${continueLesson.weekId}`}
                    style={s.resumeButton}
                  >
                    <span>▶</span>
                    <span>Resume Lesson</span>
                  </Link>
                ) : (
                  <button type="button" style={{ ...s.resumeButton, opacity: 0.55 }} disabled>
                    <span>▶</span>
                    <span>Resume Lesson</span>
                  </button>
                )}

                <div style={s.upNext}>
                  {gameBatch
                    ? (isActiveGameDayComplete
                      ? 'Today’s game day is complete.'
                      : isActiveGameDayResumable
                        ? `The game will resume from Room ${String(productGameProgress.resumeRoom).padStart(2, '0')} of ${activeGameDayName}. Finish before midnight IST for up to 100 pts.`
                        : 'Finish today’s mission before midnight IST to earn up to 100 pts (on time).')
                    : isAiCohort
                    ? (aiLang === 'hindi'
                      ? 'अभ्यास: AI Gym में मॉड्यूल 2 (गुरुवार–रविवार) के चैलेंज पूरे करें'
                      : 'Practice: Complete Module 2 Daily Prompting Challenges in AI Gym')
                    : `Up next: ${upcomingLesson
                      ? `${upcomingLesson.displayWeekNumber} • ${upcomingLesson.title}`
                      : continueLesson
                        ? `${continueLesson.displayWeekNumber} • ${continueLesson.title}`
                        : 'No upcoming lesson yet'}`
                  }
                </div>
              </div>

              {/* Redesigned Card 4: Weekly Reminder Card - Only for non-AI cohorts */}
              {!isAiCohort && renderWeeklyReminderCard()}
            </div>
          </div>

          {(topLeaderboard.length === 0) ? (
            <section className="lms-standings-card" style={{
              ...s.dashboardRight,
              width: isCompact ? '100%' : '360px',
              padding: '1.35rem',
              flexShrink: 0,
            }}>
              <div style={{ ...s.railHeaderTitle, fontSize: gameBatch ? '1.08rem' : s.railHeaderTitle.fontSize }}>
                {gameBatch ? 'Game standings' : (aiLang === 'hindi' && isAiCohort ? 'शीर्ष साथी (Top Peers)' : 'Top Peers')}
              </div>
              <p style={{ ...s.railHeaderSub, textAlign: 'left', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                {gameBatch
                  ? <>Top 5 players on the board. Finish today before midnight IST to earn up to <strong>100 pts</strong>.</>
                  : (aiLang === 'hindi' && isAiCohort ? 'सहपाठियों के मुकाबले अपनी प्रगति ट्रैक करें।' : 'Track your performance against the cohort.')}
              </p>
              <div style={s.empty}>{gameBatch ? (
                <div role="status">
                  {gameBoard === null ? (
                    <>Couldn’t load scores. <button type="button" onClick={() => {
                      setGameBoard(undefined);
                      retryBoard();
                    }}>Try again</button></>
                  ) : showBoard
                    ? 'No players to show yet. Enrolled players start with 0 points.'
                    : 'Loading scores…'}
                </div>
              ) : aiLang === 'hindi' && isAiCohort ? 'प्रैक्टिस और असाइनमेंट पूरे होने के बाद लीडरबोर्ड पॉइंट्स दिखाई देंगे।' : 'Leaderboard points will appear after lessons and assignments are completed.'}</div>
              {gameBatch && <GameScoringRulesCard />}
            </section>
          ) : (
            <DashboardLeaderboard
              gameBatch={gameBatch}
              me={myLeaderboardEntry}
              rows={leaderboardRows}
              displayName={displayName}
              isCompact={isCompact}
              isAiCohort={isAiCohort}
              aiLang={aiLang}
            />
          )}
        </div>
      </div>
    );
  }

  function renderSchedulingView() {
    return (
      <PeerSessionsTab
        courseId={activeCourse?.courseId}
        courseTitle={activeCourse?.title || activeCourse?.name}
        qaLesson={qaLesson}
        currentUserId={user?.userId || user?.sub || user?.id || user?.username}
      />
    );
  }

  function renderCoursesView(materials) {
    if (gameBatch) {
      if (gameAccess === 'confirmed' || gameAccess === 'cached') {
        return <ProductGame
          key={user.userId}
          onReward={onGameReward}
          autoStart={autoLaunchProductGame}
          onAutoStartConsumed={() => setAutoLaunchProductGame(false)}
        />;
      }
      if (gameAccess === 'checking') return <p role="status">Checking game access…</p>;
      if (gameAccess === 'unavailable') {
        return (
          <div role="alert">
            <p>We couldn’t verify your enrollment. Please check your connection and try again.</p>
            <button type="button" onClick={() => window.location.reload()}>Retry</button>
          </div>
        );
      }
      return <p>Game access requires confirmed batch enrollment.</p>;
    }
    if (isAiCohort) {
      const { AI_MODULES, MODULE_0_SLIDES, getSlideBullets } = materials;
      const activeAiModule = AI_MODULES.find((mod) => mod.id === aiModuleId) || AI_MODULES[0];
      const activeModuleSlides = activeAiModule.slides || MODULE_0_SLIDES;
      const currentSlide = activeModuleSlides[aiSlideIndex] || activeModuleSlides[0];
      const slideContent = aiLang === 'hindi' ? currentSlide.hindi : currentSlide.english;
      const bullets = getSlideBullets(currentSlide, aiLang);

      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%' }}>
          {/* Top Control Bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            background: '#ffffff',
            padding: '0.85rem 1.25rem',
            borderRadius: '16px',
            border: '1px solid rgba(20, 49, 86, 0.08)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {AI_MODULES.map((mod) => {
                const isSelectedModule = activeAiModule.id === mod.id;
                const modLabel = aiLang === 'hindi' ? mod.shortLabelHi : mod.shortLabel;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectAiModule(mod.id, 0)}
                    style={{
                      ...s.courseTab,
                      ...(isSelectedModule ? s.courseTabActive : {}),
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      cursor: 'pointer',
                    }}
                  >
                    <span>📽️</span>
                    <span>{modLabel} Slides ({mod.slides.length})</span>
                  </button>
                );
              })}
              <button
                type="button"
                style={{ ...s.courseTab, opacity: 0.7 }}
                onClick={() => toast.info('Video lecture recording will be uploaded once this offline session concludes.')}
              >
                <span>📹</span>
                <span>Video Lectures (Post Session)</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {/* Mode Toggle: Learner vs Instructor */}
              <div style={{
                display: 'inline-flex',
                background: '#f1f5f9',
                borderRadius: '999px',
                padding: '3px',
                border: '1px solid #e2e8f0',
              }}>
                <button
                  type="button"
                  onClick={() => setAiMode('learner')}
                  style={{
                    border: 'none',
                    background: aiMode === 'learner' ? '#027A9B' : 'transparent',
                    color: aiMode === 'learner' ? '#ffffff' : '#64748b',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: aiMode === 'learner' ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  🎓 Learner Mode
                </button>
                <button
                  type="button"
                  onClick={() => setAiMode('instructor')}
                  style={{
                    border: 'none',
                    background: aiMode === 'instructor' ? '#027A9B' : 'transparent',
                    color: aiMode === 'instructor' ? '#ffffff' : '#64748b',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontWeight: aiMode === 'instructor' ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  👨‍🏫 Instructor Mode
                </button>
              </div>
            </div>
          </div>

          {/* Two Column Layout: Left Drawer + Main Presentation */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: isCompact ? '1fr' : '280px 1fr',
            gap: '1.25rem',
            alignItems: 'start',
          }}>
            {/* Left Drawer (Course Contents) */}
            <div style={{
              order: isCompact ? 2 : 1,
              background: '#ffffff',
              borderRadius: '20px',
              border: '1px solid rgba(20, 49, 86, 0.08)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              padding: '1.25rem 0',
              overflow: 'hidden',
            }}>
              <div style={{ padding: '0 1.25rem 0.85rem 1.25rem', borderBottom: '1px solid #f1f5f9' }}>
                <div
                  style={{ fontSize: '0.78rem', fontWeight: 600, color: '#027A9B', marginBottom: '0.25rem', cursor: 'pointer' }}
                  onClick={() => setActiveView('dashboard')}
                >
                  {aiLang === 'hindi' ? '← कोर्स पर वापस जाएं' : '← Back to course'}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  {aiLang === 'hindi' ? 'कोर्स सामग्री (Course Contents)' : 'Course Contents'}
                </h4>
              </div>

              <div style={{ maxHeight: isMobile ? '420px' : '640px', overflowY: 'auto', padding: '0.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {AI_MODULES.map((mod) => {
                  const isModActive = activeAiModule.id === mod.id;
                  const modHeaderLabel = aiLang === 'hindi' ? mod.titleHi : mod.title;
                  const drawerItems = mod.drawerItems || [];

                  return (
                    <div
                      key={mod.id}
                      style={{
                        borderRadius: '12px',
                        border: isModActive ? '1px solid rgba(2, 132, 199, 0.25)' : '1px solid #f1f5f9',
                        background: isModActive ? '#fafdff' : '#ffffff',
                        overflow: 'hidden',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectAiModule(mod.id, 0)}
                        style={{
                          width: '100%',
                          border: 'none',
                          background: isModActive ? '#e0f2fe' : '#f8fafc',
                          padding: '0.7rem 0.85rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          cursor: 'pointer',
                          textAlign: 'left',
                          gap: '0.5rem',
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: '0.82rem', color: isModActive ? '#0369a1' : '#1e293b' }}>
                          📁 {modHeaderLabel}
                        </span>
                        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: isModActive ? '#0284c7' : '#64748b', flexShrink: 0 }}>
                          {aiLang === 'hindi' ? `${drawerItems.length} स्लाइड्स` : `${drawerItems.length} slides`}
                        </span>
                      </button>

                      {isModActive && (
                        <div style={{ padding: '0.35rem 0.4rem' }}>
                          {drawerItems.map((item, idx) => {
                            const isActive = aiSlideIndex === idx;
                            const isDone = aiSlideIndex > idx;
                            const displayLabel = (aiLang === 'hindi' ? item.labelHi : item.label) || item.label || item.title;

                            return (
                              <button
                                key={item.id ?? item.index ?? idx}
                                type="button"
                                onClick={() => setAiSlideIndex(idx)}
                                style={{
                                  width: '100%',
                                  textAlign: 'left',
                                  padding: '0.55rem 0.65rem',
                                  borderRadius: '10px',
                                  border: 'none',
                                  background: isActive ? '#f0f9ff' : 'transparent',
                                  color: isActive ? '#0284c7' : '#334155',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                  transition: 'all 0.15s ease',
                                  marginBottom: '2px',
                                  borderLeft: isActive ? '3.5px solid #0284c7' : '3.5px solid transparent',
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', overflow: 'hidden' }}>
                                  <span style={{
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    background: isDone ? '#10b981' : isActive ? '#0284c7' : '#e2e8f0',
                                    color: '#ffffff',
                                    fontSize: '0.65rem',
                                    fontWeight: 700,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                  }}>
                                    {isDone ? '✓' : idx + 1}
                                  </span>
                                  <span style={{
                                    fontSize: '0.78rem',
                                    fontWeight: isActive ? 700 : 500,
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                  }}>
                                    {displayLabel}
                                  </span>
                                </div>
                                <span style={{ fontSize: '0.68rem', color: '#94a3b8', flexShrink: 0, marginLeft: '0.35rem' }}>
                                  {item.duration}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Presentation Stage */}
            <div style={{
              order: isCompact ? 1 : 2,
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              {/* Slide Title Bar */}
              <div style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: isMobile ? '0.85rem 1rem' : '1rem 1.5rem',
                border: '1px solid rgba(20, 49, 86, 0.08)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                  {(aiLang === 'hindi' ? activeAiModule.shortLabelHi : activeAiModule.shortLabel)} • {aiLang === 'hindi' ? `स्लाइड ${aiSlideIndex + 1} / ${activeModuleSlides.length}` : `Slide ${aiSlideIndex + 1} of ${activeModuleSlides.length}`} • {currentSlide.categoryTag}
                </div>
                <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.45rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  {slideContent.heading}
                </h2>
              </div>

              {/* Presentation Slide Canvas (Matching Screenshot 3) */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: isMobile ? '16px' : '20px',
                  border: '1.5px solid #0f172a',
                  boxShadow: '0 12px 36px rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  minHeight: isMobile ? '320px' : '440px',
                }}
              >
                {/* Slide Top Badge bar inside canvas */}
                <div style={{
                  padding: isMobile ? '0.75rem 1rem' : '1rem 1.75rem',
                  borderBottom: '1px solid #f1f5f9',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{
                      background: '#e0f2fe',
                      color: '#0284c7',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      textTransform: 'uppercase',
                    }}>
                      {currentSlide.categoryTag}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                      ⏱️ {currentSlide.durationMin} mins ({currentSlide.timeRange})
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a', opacity: 0.7 }}>
                    StepSmart AI
                  </span>
                </div>

                {/* Main Slide Inner Content */}
                <div style={{ padding: isMobile ? '1.25rem 1rem' : '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  {aiMode === 'learner' ? (
                    <div>
                      {slideContent.subheading && (
                        <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#334155', marginBottom: '1.25rem' }}>
                          {slideContent.subheading}
                        </div>
                      )}

                      {/* Optional Slide Description */}
                      {slideContent.description && (
                        <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                          {slideContent.description}
                        </p>
                      )}

                      {/* Render Visual Cards / Points */}
                      {slideContent.cards && slideContent.cards.length > 0 && (
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: slideContent.cards.length > 3 ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(200px, 1fr))',
                          gap: '1rem',
                          marginBottom: '1.25rem',
                        }}>
                          {slideContent.cards.map((card, cIdx) => (
                            <div
                              key={cIdx}
                              style={{
                                background: '#f8fafc',
                                border: '1px solid #e2e8f0',
                                borderRadius: '14px',
                                padding: '1rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.35rem',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ fontSize: '1.2rem' }}>{card.icon || '📌'}</span>
                                <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a' }}>{card.title}</span>
                              </div>
                              <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
                                {card.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* High-Clarity Bullets when no cards are defined */}
                      {bullets && bullets.length > 0 && (!slideContent.cards || slideContent.cards.length === 0) && (
                        <div style={{
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '14px',
                          padding: '1.25rem 1.5rem',
                          marginBottom: '1.25rem',
                        }}>
                          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                            {bullets.map((b, bIdx) => (
                              <li key={bIdx} style={{ fontSize: '0.92rem', color: '#1e293b', lineHeight: 1.55 }}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Copyable Prompts or Interactive Code if available */}
                      {(slideContent.promptBox || slideContent.prompt) && (
                        <div style={{
                          background: '#0f172a',
                          color: '#f8fafc',
                          borderRadius: '14px',
                          padding: '1.25rem',
                          marginBottom: '1.25rem',
                          position: 'relative',
                          boxShadow: '0 4px 14px rgba(15, 23, 42, 0.15)',
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                              {slideContent.promptBox?.label || (aiLang === 'hindi' ? 'प्रॉम्प्ट उदाहरण (लाइव क्लासरूम डेमो)' : 'Prompt Example')}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyAiPrompt(slideContent.promptBox?.text || slideContent.prompt, `slide-${aiModuleId}-${aiSlideIndex}`)}
                              style={{
                                background: 'rgba(255,255,255,0.15)',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              {aiCopiedId === `slide-${aiModuleId}-${aiSlideIndex}`
                                ? (aiLang === 'hindi' ? 'कॉपी हो गया ✓' : 'Copied ✓')
                                : (aiLang === 'hindi' ? 'प्रॉम्प्ट कॉपी करें' : 'Copy Prompt')
                              }
                            </button>
                          </div>
                          <div style={{ fontSize: '0.86rem', lineHeight: 1.55, fontFamily: 'monospace', whiteSpace: 'pre-wrap', color: '#e2e8f0' }}>
                            {slideContent.promptBox?.text || slideContent.prompt}
                          </div>
                        </div>
                      )}

                      {/* Discussion Question */}
                      {slideContent.discussion && (
                        <div style={{
                          background: 'rgba(2, 122, 155, 0.08)',
                          borderLeft: '4px solid #027A9B',
                          borderRadius: '8px',
                          padding: '0.85rem 1.25rem',
                          marginTop: '0.5rem',
                        }}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                            {aiLang === 'hindi' ? 'चर्चा प्रश्न (Discussion Question)' : 'Discussion Question'}
                          </div>
                          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                            {slideContent.discussion}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Instructor Guide Mode */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{
                        background: '#fffbeb',
                        border: '1px solid #fde68a',
                        borderRadius: '12px',
                        padding: '1rem',
                      }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#b45309', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                          🎯 Teaching Objective & Purpose
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#78350f', margin: 0, lineHeight: 1.5 }}>
                          {currentSlide.instructorGuide.purpose}
                        </p>
                      </div>

                      <div style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        padding: '1rem',
                      }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                          🎙️ What to Say (Script)
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#0f172a', margin: 0, fontStyle: 'italic', lineHeight: 1.5 }}>
                          {currentSlide.instructorGuide.sayScript}
                        </p>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '0.85rem' }}>
                          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#166534', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                            💡 Teaching Tip
                          </div>
                          <p style={{ fontSize: '0.82rem', color: '#14532d', margin: 0 }}>
                            {currentSlide.instructorGuide.teachingTip}
                          </p>
                        </div>
                        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '0.85rem' }}>
                          <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#991b1b', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                            ❓ Questions to Ask Room
                          </div>
                          <ul style={{ fontSize: '0.82rem', color: '#7f1d1d', margin: 0, paddingLeft: '1.1rem' }}>
                            {(currentSlide.instructorGuide.questionsToAsk || []).map((q, qIdx) => (
                              <li key={qIdx}>{q}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Slide Player Controls Bar (Black bar at bottom matching screenshot 3) */}
                <div style={{
                  background: '#0f172a',
                  color: '#ffffff',
                  padding: '0.75rem 1.5rem',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '1.5rem',
                }}>
                  <button
                    type="button"
                    onClick={() => setAiSlideIndex(prev => Math.max(0, prev - 1))}
                    disabled={aiSlideIndex === 0}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: aiSlideIndex === 0 ? '#475569' : '#ffffff',
                      fontSize: '1.2rem',
                      cursor: aiSlideIndex === 0 ? 'not-allowed' : 'pointer',
                      padding: '0.2rem 0.5rem',
                    }}
                  >
                    ❮
                  </button>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>
                    {aiLang === 'hindi' ? `स्लाइड ${aiSlideIndex + 1} / ${activeModuleSlides.length}` : `${aiSlideIndex + 1} of ${activeModuleSlides.length}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAiSlideIndex(prev => Math.min(activeModuleSlides.length - 1, prev + 1))}
                    disabled={aiSlideIndex >= activeModuleSlides.length - 1}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: aiSlideIndex >= activeModuleSlides.length - 1 ? '#475569' : '#ffffff',
                      fontSize: '1.2rem',
                      cursor: aiSlideIndex >= activeModuleSlides.length - 1 ? 'not-allowed' : 'pointer',
                      padding: '0.2rem 0.5rem',
                    }}
                  >
                    ❯
                  </button>
                </div>
              </div>

              {/* Activity Journal Form (Below Slide Deck) */}
              <div style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: isMobile ? '1.25rem 1rem' : '1.75rem',
                border: '1px solid rgba(20, 49, 86, 0.08)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
                  <div>
                    <span style={{
                      background: 'rgba(2, 122, 155, 0.08)',
                      color: '#027A9B',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      textTransform: 'uppercase',
                    }}>
                      {aiLang === 'hindi' ? 'मॉड्यूल 0 असाइनमेंट' : 'Module 0 Activity Assignment'}
                    </span>
                    <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0.25rem 0 0 0' }}>
                      {aiLang === 'hindi' ? 'यह गतिविधि जर्नल पूरा करें।' : 'Complete this activity journal.'}
                    </h3>
                  </div>
                  {journalSubmitted && (
                    <span style={{ background: '#dcfce7', color: '#166534', padding: '0.35rem 0.85rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700 }}>
                      {aiLang === 'hindi' ? '✓ सबमिट किया गया (+25 XP)' : '✓ Submitted (+25 XP)'}
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveJournal} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.35rem' }}>
                      {aiLang === 'hindi' ? '1. आपने कौन सा दोहराया जाने वाला काम चुना?' : '1. Which repetitive task did you select?'}
                    </label>
                    <input
                      type="text"
                      value={journalTask}
                      onChange={(e) => setJournalTask(e.target.value)}
                      placeholder={aiLang === 'hindi' ? 'जैसे: अपना साप्ताहिक वर्कआउट और मीटिंग्स शेड्यूल प्लान करना' : 'e.g. Planning my weekly workout & meetings schedule'}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '0.75rem',
                        border: '1.5px solid #cbd5e1',
                        borderRadius: '10px',
                        fontSize: '16px',
                        minHeight: '44px',
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.35rem' }}>
                      {aiLang === 'hindi' ? '2. AI ने आपकी कैसे मदद की?' : '2. How did AI help you?'}
                    </label>
                    <textarea
                      value={journalHelp}
                      onChange={(e) => setJournalHelp(e.target.value)}
                      placeholder={aiLang === 'hindi' ? 'जैसे: प्राथमिकताओं को बफर समय के साथ शेड्यूल किया और बर्नआउट से बचाया' : 'e.g. Structured my priority tasks with buffers and prevented burnout overlaps'}
                      rows={2}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '0.75rem',
                        border: '1.5px solid #cbd5e1',
                        borderRadius: '10px',
                        fontSize: '16px',
                        fontFamily: 'inherit',
                      }}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.35rem' }}>
                        {aiLang === 'hindi' ? '3. AI के इस्तेमाल से पहले इसमें कितना समय लगता था?' : '3. How long did it take before using AI?'}
                      </label>
                      <input
                        type="text"
                        value={journalTimeBefore}
                        onChange={(e) => setJournalTimeBefore(e.target.value)}
                        placeholder={aiLang === 'hindi' ? 'जैसे: 45 मिनट' : 'e.g. 45 minutes'}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          padding: '0.75rem',
                          border: '1.5px solid #cbd5e1',
                          borderRadius: '10px',
                          fontSize: '16px',
                          minHeight: '44px',
                        }}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.35rem' }}>
                        {aiLang === 'hindi' ? '4. AI के साथ कितना समय लगा?' : '4. How long did it take with AI?'}
                      </label>
                      <input
                        type="text"
                        value={journalTimeWith}
                        onChange={(e) => setJournalTimeWith(e.target.value)}
                        placeholder={aiLang === 'hindi' ? 'जैसे: 3 मिनट' : 'e.g. 3 minutes'}
                        style={{
                          width: '100%',
                          boxSizing: 'border-box',
                          padding: '0.75rem',
                          border: '1.5px solid #cbd5e1',
                          borderRadius: '10px',
                          fontSize: '16px',
                          minHeight: '44px',
                        }}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>
                      {aiLang === 'hindi' ? '5. क्या आप इस समाधान को दोबारा इस्तेमाल कर सकते हैं?' : '5. Can you reuse this solution?'}
                    </label>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                      {[
                        { key: 'Yes', label: aiLang === 'hindi' ? 'हाँ (Yes)' : 'Yes' },
                        { key: 'No', label: aiLang === 'hindi' ? 'नहीं (No)' : 'No' },
                        { key: 'Need to improve', label: aiLang === 'hindi' ? 'सुधार की ज़रूरत है (Need to improve)' : 'Need to improve' }
                      ].map((opt) => (
                        <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>
                          <input
                            type="radio"
                            name="reuse"
                            value={opt.key}
                            checked={journalReusable === opt.key}
                            onChange={(e) => setJournalReusable(e.target.value)}
                            required
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: isMobile ? 'stretch' : 'flex-end', marginTop: '0.5rem' }}>
                    <button
                      type="submit"
                      style={{
                        border: 'none',
                        background: '#027A9B',
                        color: '#ffffff',
                        padding: '0.8rem 1.75rem',
                        borderRadius: '10px',
                        fontSize: isMobile ? '1rem' : '0.9rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(2, 122, 155, 0.25)',
                        width: isMobile ? '100%' : 'auto',
                        minHeight: '44px',
                      }}
                    >
                      {aiLang === 'hindi'
                        ? (journalSubmitted ? 'गतिविधि जर्नल अपडेट करें' : 'गतिविधि जर्नल सेव करें (+25 XP)')
                        : (journalSubmitted ? 'Update Activity Journal' : 'Save Activity Journal (+25 XP)')
                      }
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const showingVideos = activeCoursesTab === 'videos';
    const activeGroups = showingVideos ? weekGroups : recordedSessionGroups;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <div style={s.courseTabs}>
            <button
              type="button"
              style={{ ...s.courseTab, ...(showingVideos ? s.courseTabActive : {}) }}
              onClick={() => {
                setActiveCoursesTab('videos');
                setExpandedGroups({});
              }}
            >
              Course Videos
            </button>
            <button
              type="button"
              style={{ ...s.courseTab, ...(!showingVideos ? s.courseTabActive : {}) }}
              onClick={() => {
                setActiveCoursesTab('recordings');
                setExpandedGroups({});
              }}
            >
              Live Sessions
            </button>
          </div>
        </div>

        {activeGroups.length === 0 ? (
          <div style={s.card}>
            <div style={s.empty}>No weeks have been released yet for this course.</div>
          </div>
        ) : (
          <div style={s.accordionList}>
            {activeGroups.map((group) => {
              const completedLessons = showingVideos
                ? group.lessons.filter((lesson) => weekStatus(lesson, progressMap[lesson.weekId]) === 'complete').length
                : 0;
              const groupPercent = showingVideos && group.lessons.length > 0
                ? Math.round((completedLessons / group.lessons.length) * 100)
                : 0;
              const isExpanded = !!expandedGroups[group.groupNumber];
              const groupItemCount = showingVideos ? group.lessons.length : group.sessions.length;

              return (
                <div key={group.groupNumber} style={s.weekGroupCard}>
                  <button
                    type="button"
                    style={s.weekGroupHeader}
                    onClick={() => toggleWeekGroup(group.groupNumber)}
                  >
                    <div style={s.weekGroupTop}>
                      <div>
                        <div style={s.weekGroupLabel}>
                          {group.groupNumber === 'Supplemental'
                            ? 'Supplemental Content'
                            : `Week ${group.groupNumber}${group.weekTitle ? ` – ${group.weekTitle}` : ''}`}
                        </div>
                        <div style={s.weekGroupMeta}>
                          {groupItemCount} {showingVideos ? `video${groupItemCount === 1 ? '' : 's'}` : `session${groupItemCount === 1 ? '' : 's'}`}
                          {showingVideos && (
                            <>
                              {' • '}
                              {completedLessons} complete
                            </>
                          )}
                        </div>
                      </div>

                      <div style={s.weekGroupRight}>
                        <div style={s.weekGroupCount}>
                          {showingVideos ? `${groupPercent}% complete` : `${groupItemCount} available`}
                        </div>
                        <div style={s.weekGroupToggle}>{isExpanded ? '−' : '+'}</div>
                      </div>
                    </div>

                    {showingVideos && <ProgressTrack percent={groupPercent} color="var(--primary)" />}
                  </button>

                  {isExpanded && (
                    <div style={s.weekGroupBody}>
                      {showingVideos ? (
                        group.lessons.map((lesson) => {
                          const progress = progressMap[lesson.weekId];
                          const status = weekStatus(lesson, progress);
                          const percent = getLessonProgressPercent(lesson, progress);
                          const progressColor = status === 'complete'
                            ? 'var(--success)'
                            : status === 'quiz-ready'
                              ? 'hsl(38, 81%, 46%)'
                              : 'var(--primary)';

                          return (
                            <Link
                              key={lesson.weekId}
                              to={`/learn/${lesson.courseId}/${lesson.weekId}`}
                              className="lesson-row-hover"
                              style={{
                                ...s.lessonCard,
                                gridTemplateColumns: isCompact ? '24px 1fr auto' : s.lessonCard.gridTemplateColumns,
                              }}
                            >
                              <LessonIcon status={status} />

                              <div style={s.lessonInfo}>
                                <div style={s.lessonTitle}>{lesson.displayWeekNumber} {lesson.title}</div>
                                <div style={s.lessonDesc}>{lesson.description}</div>
                              </div>

                              <div style={{ justifySelf: 'end' }}>
                                <LessonStatusBadge status={status} percent={percent} />
                              </div>
                            </Link>
                          );
                        })
                      ) : group.sessions.length === 0 ? (
                        <div style={s.empty}>No live sessions have been added for this week yet.</div>
                      ) : (
                        group.sessions.map((session) => (
                          <RecordedSessionCard
                            key={session.id || `${session.sourceWeekId}-${session.displaySessionNumber}`}
                            session={session}
                            isCompact={isCompact}
                            progressMap={progressMap}
                          />
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderResourcesView() {
    const suppWeek = (weeks || []).find((w) => w.weekId === '__supplemental__');
    const globalResources = (supplementalContent?.resources && supplementalContent.resources.length > 0)
      ? supplementalContent.resources
      : (suppWeek?.resources && suppWeek.resources.length > 0)
        ? suppWeek.resources
        : DEFAULT_RESOURCES;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {globalResources.length === 0 ? (
          <div style={s.card}>
            <div style={s.empty}>No resources have been uploaded for this course yet.</div>
          </div>
        ) : (
          <div style={s.accordionList}>
            {globalResources.map((resource, index) => {
              const isExpanded = !!expandedResources[resource.id || index];
              const allDocs = [
                ...(Array.isArray(resource.docs) ? resource.docs : []),
                ...(resource.url && (!resource.docs || !resource.docs.some((d) => d.url === resource.url))
                  ? [{ id: `doc-direct-${index}`, label: resource.title || 'Open Link / File', url: resource.url }]
                  : []),
              ];
              const docCount = allDocs.length;

              return (
                <div key={resource.id || index} style={s.weekGroupCard}>
                  <button
                    type="button"
                    style={s.weekGroupHeader}
                    onClick={() => toggleResource(resource.id || index)}
                  >
                    <div style={s.weekGroupTop}>
                      <div>
                        <div style={s.weekGroupLabel}>
                          {resource.title}
                        </div>
                        <div style={s.weekGroupMeta}>
                          {resource.sourceLabel || 'Course Resource'} • {docCount} reference document{docCount === 1 ? '' : 's'}
                        </div>
                      </div>

                      <div style={s.weekGroupRight}>
                        <div style={s.weekGroupCount}>
                          {docCount} file{docCount === 1 ? '' : 's'} available
                        </div>
                        <div style={s.weekGroupToggle}>{isExpanded ? '−' : '+'}</div>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div style={{ ...s.weekGroupBody, display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.25rem 1.5rem' }}>
                      {resource.description && (
                        <div>
                          {renderFormattedInstructions(resource.description)}
                        </div>
                      )}

                      {docCount > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: resource.description ? '0.5rem' : 0 }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                            Reference Documents & Links
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '0.75rem' }}>
                            {allDocs.map((doc, di) => (
                              <a
                                key={doc.id || di}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  padding: '0.75rem 1rem',
                                  background: '#f8fafc',
                                  border: '1px solid #e2e8f0',
                                  borderRadius: '8px',
                                  color: 'var(--foreground)',
                                  textDecoration: 'none',
                                  fontSize: '0.875rem',
                                  fontWeight: 500,
                                  transition: 'all 0.15s ease',
                                }}
                                className="doc-link-hover"
                              >
                                <span style={{ fontSize: '1.1rem' }}>📄</span>
                                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                  {doc.label || 'Unnamed Document'}
                                </span>
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div style={{ ...s.empty, padding: '1rem 0' }}>No documents attached to this resource.</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderAssignmentsView() {
    const showingSolution = activeAssignmentsTab === 'solution';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Top sub-tabs */}
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <div style={s.courseTabs}>
            <button
              type="button"
              style={{ ...s.courseTab, ...(!showingSolution ? s.courseTabActive : {}) }}
              onClick={() => {
                setActiveAssignmentsTab('assignment');
                setExpandedAssignments({});
              }}
            >
              Assignments
            </button>
            <button
              type="button"
              style={{ ...s.courseTab, ...(showingSolution ? s.courseTabActive : {}) }}
              onClick={() => {
                setActiveAssignmentsTab('solution');
                setExpandedAssignments({});
              }}
            >
              Solutions
            </button>
          </div>
        </div>

        {courseAssignments.length === 0 ? (
          <div style={s.card}>
            <div style={s.empty}>Assignments will appear here once your admin adds them to a course module.</div>
          </div>
        ) : (
          <div style={s.accordionList}>
            {courseAssignments.map((assignment) => {
              const isExpanded = !!expandedAssignments[assignment.id];
              const sourceWeekLabel = assignment.weekId === '__supplemental__'
                ? 'Supplemental Content'
                : Number.isFinite(Number(assignment.weekNumber))
                  ? `Week ${Math.floor(Number(assignment.weekNumber))}`
                  : 'Course Module';
              const assignmentLabel = `Assignment ${assignment.assignmentNumber}`;
              const assignmentTitle = assignment.title || assignmentLabel;

              return (
                <div key={assignment.id} style={s.weekGroupCard}>
                  <button
                    type="button"
                    style={s.weekGroupHeader}
                    onClick={() => toggleAssignment(assignment.id)}
                  >
                    <div style={s.weekGroupTop}>
                      <div>
                        <div style={s.weekGroupLabel}>{assignmentTitle}</div>
                        <div style={s.weekGroupMeta}>
                          {assignment.weekId === '__supplemental__'
                            ? `Assignment ${assignment.assignmentNumber}`
                            : `Assignment ${assignment.assignmentNumber} • ${sourceWeekLabel}`
                          }
                        </div>
                      </div>

                      <div style={s.weekGroupRight}>
                        <div style={s.weekGroupCount}>
                          {showingSolution ? 'View Solution' : 'Upload file'}
                        </div>
                        <div style={s.weekGroupToggle}>{isExpanded ? '−' : '+'}</div>
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div style={s.weekGroupBody}>
                      {showingSolution ? (
                        <div style={{ padding: '0.5rem 0' }}>
                          {assignment.solution ? (
                            <div style={{ fontSize: '0.9rem', color: 'var(--foreground)', lineHeight: 1.6 }}>
                              {parseSolutionText(assignment.solution)}
                            </div>
                          ) : (
                            <div style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                              No solution details have been added by the instructor yet.
                            </div>
                          )}

                          {assignment.solutionUrl && (
                            <div style={{ marginTop: '1.25rem' }}>
                              <a
                                href={assignment.solutionUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.5rem',
                                  padding: '0.6rem 1.25rem',
                                  background: '#f1f5f9',
                                  border: '1px solid #cbd5e1',
                                  borderRadius: '8px',
                                  color: '#0f172a',
                                  textDecoration: 'none',
                                  fontSize: '0.825rem',
                                  fontWeight: 600,
                                  transition: 'all 0.15s ease',
                                }}
                                onMouseOver={(e) => { e.currentTarget.style.background = '#e2e8f0'; }}
                                onMouseOut={(e) => { e.currentTarget.style.background = '#f1f5f9'; }}
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                  <polyline points="7 10 12 15 17 10" />
                                  <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                <span>Download Solution Resource</span>
                              </a>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          {assignment.description && (
                            <div style={{ marginBottom: '1.25rem' }}>
                              {renderFormattedInstructions(assignment.description)}
                            </div>
                          )}
                          <AssignmentUpload
                            courseId={assignment.courseId}
                            weekId={assignment.weekId}
                            assignmentId={assignment.id}
                            assignmentTitle={assignmentTitle}
                            embedded
                            title={null}
                            subtitle={`Drag and drop your file for ${assignmentLabel}, or browse to upload it.`}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderSettingsView() {
    return (
      <div style={s.card}>
        <div style={s.panelHeader}>
          <div>
            <div style={s.sectionTitle}>Profile Settings</div>
            <div style={s.sectionMeta}>Update your display name and LinkedIn profile.</div>
          </div>
        </div>

        <form style={s.settingsForm} onSubmit={handleSaveDisplayName}>
          <div style={s.settingsField}>
            <label htmlFor="display-name" style={s.settingsLabel}>Display name</label>
            <input
              id="display-name"
              type="text"
              style={s.settingsInput}
              value={displayNameInput}
              onChange={(e) => setDisplayNameInput(e.target.value)}
              placeholder="Enter your display name"
            />
          </div>

          <div style={s.settingsField}>
            <label htmlFor="linkedin-url" style={s.settingsLabel}>LinkedIn URL</label>
            <input
              id="linkedin-url"
              type="text"
              style={s.settingsInput}
              value={linkedinUrlInput}
              onChange={(e) => setLinkedinUrlInput(e.target.value)}
              placeholder="https://linkedin.com/in/you"
            />
          </div>

          <div style={{ ...s.settingsField, borderBottom: '1px solid rgba(15, 40, 80, 0.08)', paddingBottom: '1rem' }}>
            <label htmlFor="login-email" style={s.settingsLabel}>Login email</label>
            <input
              id="login-email"
              type="text"
              style={{ ...s.settingsInput, background: '#f8fafc', color: 'var(--muted-foreground)', cursor: 'not-allowed' }}
              value={user?.email || user?.signInDetails?.loginId || user?.username || ''}
              readOnly
            />
          </div>

          <div style={{
            ...s.settingsActions,
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
            marginTop: '1.25rem',
          }}>
            <button type="submit" style={{ ...s.primaryAction, background: 'var(--primary)', marginTop: 0, width: isMobile ? '100%' : 'auto' }} disabled={savingDisplayName}>
              {savingDisplayName ? 'Saving…' : 'Save'}
            </button>
            <button type="button" style={{ ...s.mutedAction, width: isMobile ? '100%' : 'auto' }} onClick={handleSignOut}>
              Sign out
            </button>
          </div>

          {settingsMessage && (
            <div style={s.settingsMessage}>{settingsMessage}</div>
          )}
        </form>
      </div>
    );
  }

  function renderCohortView() {
    const studentList = leaderboardRows.length > 0 ? leaderboardRows : (leaderboard.length > 0 ? leaderboard : [
      { userId: '2', displayName: displayName, completedLectures: 0, totalPoints: 0, isCurrentUser: true }
    ]);

    return (
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {studentList.map((student) => {
            const initials = getInitials(student.displayName);
            const savedLinkedin = student.isCurrentUser
              ? linkedinUrlInput
              : student.linkedinUrl;
            
            const hasLinkedin = !!(savedLinkedin && savedLinkedin.trim());
            let linkedinUrl = '';
            if (hasLinkedin) {
              linkedinUrl = savedLinkedin.trim();
              if (linkedinUrl && !/^https?:\/\//i.test(linkedinUrl)) {
                linkedinUrl = `https://${linkedinUrl}`;
              }
            }

            return (
              <div
                key={student.userId}
                onClick={hasLinkedin 
                  ? () => window.open(linkedinUrl, '_blank')
                  : () => toast.error(`${student.displayName} has not provided a LinkedIn profile.`)
                }
                className={hasLinkedin ? "cohort-card-hover" : ""}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(20, 49, 86, 0.08)',
                  borderRadius: '22px',
                  padding: '1.75rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  boxShadow: '0 8px 20px rgba(15, 40, 80, 0.04)',
                  cursor: hasLinkedin ? 'pointer' : 'default',
                  transition: 'all 0.2s ease',
                }}
              >
                <div
                  style={{
                    width: '54px',
                    height: '54px',
                    borderRadius: '50%',
                    background: 'rgba(0, 111, 143, 0.08)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    marginBottom: '1rem',
                  }}
                >
                  {initials}
                </div>
                <div
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--foreground)',
                    marginBottom: '0.75rem',
                  }}
                >
                  {student.displayName}
                </div>
                {hasLinkedin ? (
                  <div
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--primary)',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                    LinkedIn Profile
                  </div>
                ) : (
                  <div
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--muted-foreground)',
                      fontStyle: 'italic',
                    }}
                  >
                    LinkedIn not provided
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function renderInterviewView({ INTERVIEW_CATEGORIES, INTERVIEW_COMPANIES, ALL_INTERVIEW_QUESTIONS }) {
    const filteredQuestions = ALL_INTERVIEW_QUESTIONS.filter((q) => {
      const matchCategory =
        interviewCategory === 'All Categories' || q.category === interviewCategory;
      const matchCompany =
        interviewCompany === 'All Companies' ||
        q.company.toLowerCase().includes(interviewCompany.toLowerCase());
      return matchCategory && matchCompany;
    });

    const toggleBookmark = (id) => {
      setBookmarkedQuestions((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        try {
          localStorage.setItem('stepsmart_bookmarked_questions', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    };

    const togglePracticed = (id) => {
      setPracticedQuestions((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        try {
          localStorage.setItem('stepsmart_practiced_questions', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    };

    const copyQuestion = (q) => {
      try {
        navigator.clipboard.writeText(`${q.question}\n\nCompany: ${q.company}\nCategory: ${q.category}\n\nDescription: ${q.description}`);
        toast.success('Question copied to clipboard!');
      } catch (e) {
        toast.error('Could not copy question');
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Filter Card */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            border: '1px solid #e2e8f0',
            padding: '1.25rem 1.5rem',
            boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
              <Filter size={18} color="#188ab2" />
              <span>Filter Interview Questions</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.8rem', fontWeight: 600, color: '#64748b' }}>
              <span style={{ background: '#f1f5f9', color: '#334155', padding: '0.3rem 0.75rem', borderRadius: '20px', fontWeight: 700 }}>
                Showing {filteredQuestions.length} of {ALL_INTERVIEW_QUESTIONS.length} Questions
              </span>
              {(interviewCategory !== 'All Categories' || interviewCompany !== 'All Companies') && (
                <button
                  type="button"
                  onClick={() => {
                    setInterviewCategory('All Categories');
                    setInterviewCompany('All Companies');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#188ab2',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {/* Category Select */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                Category
              </label>
              <select
                value={interviewCategory}
                onChange={(e) => setInterviewCategory(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.85rem',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#0f172a',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {INTERVIEW_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Company Select */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                Company
              </label>
              <select
                value={interviewCompany}
                onChange={(e) => setInterviewCompany(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.85rem',
                  borderRadius: '10px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  color: '#0f172a',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {INTERVIEW_COMPANIES.map((comp) => (
                  <option key={comp} value={comp}>
                    {comp}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Questions Grid */}
        {filteredQuestions.length === 0 ? (
          <div style={{ ...s.card, padding: '3rem 1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem' }}>
              No interview questions match your filter.
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
              Try selecting a different Category or Company from the top filter bar.
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {filteredQuestions.map((q) => {
              const isBookmarked = !!bookmarkedQuestions[q.id];
              const isPracticed = !!practicedQuestions[q.id];

              return (
                <div
                  key={q.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    border: isPracticed ? '1px solid #86efac' : '1px solid #e2e8f0',
                    padding: '1.35rem 1.5rem',
                    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>
                    {/* Top Badges */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                      <span
                        style={{
                          background: '#e0f2fe',
                          color: '#0369a1',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.65rem',
                          borderRadius: '20px',
                        }}
                      >
                        {q.category}
                      </span>
                      <span
                        style={{
                          background: '#f1f5f9',
                          color: '#334155',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.65rem',
                          borderRadius: '20px',
                        }}
                      >
                        {q.company}
                      </span>
                      <span
                        style={{
                          marginLeft: 'auto',
                          background: '#dcfce7',
                          color: '#15803d',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '20px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                        }}
                      >
                        <CheckCircle2 size={12} /> Unlocked
                      </span>
                    </div>

                    {/* Question Title */}
                    <h3
                      style={{
                        fontSize: '1.025rem',
                        fontWeight: 700,
                        color: '#0f172a',
                        lineHeight: 1.45,
                        marginBottom: '0.65rem',
                      }}
                    >
                      {q.question}
                    </h3>

                    {/* Description */}
                    {q.description && (
                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: '#475569',
                          lineHeight: 1.55,
                          margin: 0,
                        }}
                      >
                        {q.description}
                      </p>
                    )}
                  </div>

                  {/* Card Actions Footer */}
                  <div
                    style={{
                      paddingTop: '0.85rem',
                      borderTop: '1px solid #f1f5f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => togglePracticed(q.id)}
                      style={{
                        background: isPracticed ? '#dcfce7' : '#f8fafc',
                        color: isPracticed ? '#15803d' : '#64748b',
                        border: isPracticed ? '1px solid #86efac' : '1px solid #cbd5e1',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <CheckCircle2 size={14} />
                      {isPracticed ? 'Practiced' : 'Mark Practiced'}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <button
                        type="button"
                        onClick={() => copyQuestion(q)}
                        title="Copy question text"
                        style={{
                          background: '#f8fafc',
                          border: '1px solid #cbd5e1',
                          color: '#475569',
                          padding: '0.35rem 0.65rem',
                          borderRadius: '8px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                        }}
                      >
                        <Copy size={13} /> Copy Question
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderJobsView() {
    const jobsUrl = `${process.env.PUBLIC_URL || ''}/jobs/index.html?embed=true`;
    return (
      <div
        style={{
          width: '100%',
          height: 'calc(100vh - 170px)',
          minHeight: '750px',
          background: '#ffffff',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(20, 49, 86, 0.08)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <iframe
          src={jobsUrl}
          title="PM Jobs Portal"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            flex: 1,
            display: 'block',
          }}
        />
      </div>
    );
  }

  function renderAiGymView() {
    const totalGymDays = aiGymChallenges.length || 10;
    const completedDays = aiGymChallenges.filter(c => c.completed).length;
    const totalPoints = aiGymChallenges.reduce((sum, c) => sum + (c.completed ? (c.scoreAwarded || 20) : 0), 0);
    const isAdminViewer = Boolean(isAdmin || user?.isAdmin || user?.username === 'admin');
    const currentWeekSlots = getCurrentWeekGymDaysIST(aiGymChallenges);
    const currentWeekDates = new Set(currentWeekSlots.map(s => s.dateStr));
    const thisWeekDone = currentWeekSlots.filter(s => s.challenge?.completed).length;
    const thisWeekChallenges = aiGymChallenges.filter(c => currentWeekDates.has(c.date));
    const otherChallenges = aiGymChallenges.filter(c => !currentWeekDates.has(c.date));

    const renderAiChallengeCard = (challenge) => {
      const isToday = challenge.day === TODAY_GYM_DAY;
      const isCompleted = challenge.completed;
      const isPast = challenge.day < TODAY_GYM_DAY;
      const isFuture = challenge.day > TODAY_GYM_DAY;
      const dayWeekday = getAiGymWeekday(challenge, aiLang);
      const submittedAnsText = extractAiAnswerText(challenge.answer);
      const feedbackText = aiLang === 'hindi' ? (challenge.feedbackHi || challenge.feedback) : (challenge.feedback || challenge.feedbackHi);
      const rubricList = aiLang === 'hindi' ? (challenge.rubricPointsHi || challenge.rubricPoints) : (challenge.rubricPoints || challenge.rubricPointsHi);

      return (
        <div
          key={challenge.day}
          style={{
            background: isFuture ? '#f8fafc' : '#ffffff',
            border: isToday
              ? '2px solid #027A9B'
              : isFuture
                ? '1px dashed #cbd5e1'
                : '1px solid rgba(20, 49, 86, 0.08)',
            borderRadius: isMobile ? '16px' : '20px',
            padding: isMobile ? '1.15rem 1rem' : '1.35rem 1.6rem',
            boxShadow: isToday ? '0 8px 24px rgba(2, 122, 155, 0.12)' : isFuture ? 'none' : '0 4px 16px rgba(15, 40, 80, 0.04)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'stretch' : 'flex-start',
            flexDirection: isMobile ? 'column' : 'row',
            gap: '1rem',
            position: 'relative',
            overflow: 'hidden',
            opacity: isFuture ? 0.88 : 1,
          }}
        >
          {isToday && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: '6px',
                background: '#027A9B',
              }}
            />
          )}

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: isMobile ? '0.75rem' : '1.25rem', flex: 1, minWidth: 0 }}>
            <div
              style={{
                width: isMobile ? '46px' : '52px',
                height: isMobile ? '46px' : '52px',
                borderRadius: '14px',
                background: isCompleted ? '#ecfdf5' : isToday ? '#e0f2fe' : isFuture ? '#f1f5f9' : '#f8fafc',
                color: isCompleted ? '#059669' : isToday ? '#027A9B' : isFuture ? '#94a3b8' : '#94a3b8',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.8rem',
                border: isCompleted ? '1.5px solid #10b981' : isToday ? '1.5px solid #027A9B' : '1px dashed #cbd5e1',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '0.62rem' }}>{aiLang === 'hindi' ? 'दिन' : 'DAY'}</span>
              <span style={{ fontSize: isMobile ? '0.95rem' : '1.05rem', lineHeight: 1 }}>{challenge.day}</span>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    background: isCompleted ? '#dcfce7' : isToday ? '#e0f2fe' : isFuture ? '#f1f5f9' : '#fef3c7',
                    color: isCompleted ? '#166534' : isToday ? '#0369a1' : isFuture ? '#64748b' : '#b45309',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    textTransform: 'uppercase',
                  }}
                >
                  {isCompleted
                    ? (aiLang === 'hindi' ? `✓ पूर्ण (${dayWeekday})` : `✓ Completed (${dayWeekday})`)
                    : isToday
                      ? (aiLang === 'hindi' ? `🔥 आज सक्रिय (${dayWeekday} • 20 XP)` : `🔥 Active Today (${dayWeekday} • 20 XP)`)
                      : isPast
                        ? (aiLang === 'hindi' ? `⏱️ छूटा हुआ (${dayWeekday} • 8 XP)` : `⏱️ Missed (${dayWeekday} • 8 XP)`)
                        : (aiLang === 'hindi' ? `🔒 आगामी (${dayWeekday} को अनलॉक होगा)` : `🔒 Locked (Unlocks on ${dayWeekday})`)
                  }
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>
                  {(aiLang === 'hindi' ? challenge.newExperienceHi : challenge.newExperience) || challenge.newExperience} • {(aiLang === 'hindi' ? challenge.categoryHi : challenge.category) || challenge.category}
                </span>
              </div>

              <h4 style={{ fontSize: isMobile ? '0.98rem' : '1.05rem', fontWeight: 700, color: isFuture ? '#334155' : '#0f172a', margin: '0 0 0.35rem 0' }}>
                {aiLang === 'hindi'
                  ? (challenge.caseStudyTitleHi || challenge.challengeHi || challenge.caseStudyTitle)
                  : (challenge.caseStudyTitle || challenge.challenge)
                }
              </h4>

              {isFuture ? (
                <p style={{ fontSize: isMobile ? '0.82rem' : '0.85rem', color: '#64748b', margin: 0, lineHeight: 1.45, fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span>🔒</span>
                  <span>
                    {aiLang === 'hindi'
                      ? `यह चुनौती ${dayWeekday} (${challenge.date}) को अनलॉक होगी। सीखने की गति बनाए रखने के लिए हर दिन एक प्रश्न खुलता है!`
                      : `This challenge unlocks on ${dayWeekday} (${challenge.date}). Challenges unlock day-by-day to maintain steady learning habits!`}
                  </span>
                </p>
              ) : (
                <>
                  <p style={{ fontSize: isMobile ? '0.82rem' : '0.85rem', color: '#475569', margin: 0, lineHeight: 1.5, maxWidth: '720px', whiteSpace: 'pre-line' }}>
                    {aiLang === 'hindi'
                      ? (challenge.questionPromptHi || challenge.challengeHi || challenge.questionPrompt)
                      : (challenge.questionPrompt || challenge.challenge)
                    }
                  </p>

                  {isCompleted && submittedAnsText && (
                    <div style={{
                      marginTop: '0.75rem',
                      background: '#f0fdf4',
                      border: '1px solid #bbf7d0',
                      borderRadius: '12px',
                      padding: '0.75rem 0.9rem',
                    }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#15803d', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                        {aiLang === 'hindi' ? '✅ आपका सबमिट किया गया उत्तर' : '✅ Your Submitted Answer'}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#0f172a', lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {submittedAnsText}
                      </div>
                      {(feedbackText || (rubricList && rubricList.length > 0)) && (
                        <div style={{ marginTop: '0.6rem', paddingTop: '0.55rem', borderTop: '1px dashed #86efac', fontSize: '0.8rem', color: '#166534', lineHeight: 1.45 }}>
                          {rubricList && rubricList.length > 0 && (
                            <ul style={{ margin: '0 0 0.35rem 1.1rem', padding: 0 }}>
                              {rubricList.map((pt, idx) => <li key={idx}>{pt}</li>)}
                            </ul>
                          )}
                          {feedbackText && <div style={{ fontWeight: 600 }}>{feedbackText}</div>}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'stretch' : 'flex-end', gap: '0.75rem', width: isMobile ? '100%' : 'auto', flexShrink: 0 }}>
            {isCompleted ? (
              <div style={{ textAlign: isMobile ? 'left' : 'right', display: 'flex', flexDirection: isMobile ? 'row' : 'column', justifyContent: 'space-between', alignItems: isMobile ? 'center' : 'flex-end', gap: '0.5rem', width: isMobile ? '100%' : 'auto' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#059669' }}>
                  +{challenge.scoreAwarded || 20} XP
                </div>
                <button
                  type="button"
                  onClick={() => openAiGymModal(challenge)}
                  style={{
                    border: '1px solid #027A9B',
                    background: '#ffffff',
                    color: '#027A9B',
                    borderRadius: '999px',
                    padding: '0.5rem 1rem',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {aiLang === 'hindi' ? 'उत्तर देखें / बदलें' : 'View / Edit Answer'}
                </button>
              </div>
            ) : isFuture ? (
              <button
                type="button"
                onClick={() => {
                  toast.info(aiLang === 'hindi'
                    ? `🔒 दिन ${challenge.day} की चुनौती ${dayWeekday} (${challenge.date}) को अनलॉक होगी!`
                    : `🔒 Day ${challenge.day} unlocks on ${dayWeekday} (${challenge.date})!`);
                }}
                style={{
                  background: '#f1f5f9',
                  color: '#64748b',
                  border: '1px solid #e2e8f0',
                  borderRadius: '999px',
                  padding: '0.75rem 1.4rem',
                  fontSize: isMobile ? '0.9rem' : '0.85rem',
                  fontWeight: 700,
                  cursor: 'not-allowed',
                  whiteSpace: 'nowrap',
                  width: isMobile ? '100%' : 'auto',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                }}
              >
                <span>🔒</span>
                <span>{aiLang === 'hindi' ? `${dayWeekday} को अनलॉक होगा` : `Locked (${dayWeekday})`}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openAiGymModal(challenge)}
                style={{
                  background: isToday ? '#027A9B' : '#ffffff',
                  color: isToday ? '#ffffff' : '#027A9B',
                  border: isToday ? 'none' : '1.5px solid #027A9B',
                  borderRadius: '999px',
                  padding: '0.75rem 1.4rem',
                  fontSize: isMobile ? '0.95rem' : '0.85rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: isToday ? '0 4px 12px rgba(2, 122, 155, 0.25)' : 'none',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                  width: isMobile ? '100%' : 'auto',
                  minHeight: '44px',
                }}
              >
                {isToday
                  ? (aiLang === 'hindi' ? 'आज हल करें (+20 XP)' : 'Solve Today (+20 XP)')
                  : (aiLang === 'hindi' ? 'उत्तर दें / कैच अप (+8 XP)' : 'Solve / Catch Up (+8 XP)')
                }
              </button>
            )}
          </div>
        </div>
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
        {/* Top Header Card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #027A9B 0%, #015D77 100%)',
            borderRadius: isMobile ? '18px' : '24px',
            padding: isMobile ? '1.15rem 1rem' : '1.5rem 2rem',
            color: '#ffffff',
            boxShadow: '0 10px 30px rgba(2, 122, 155, 0.15)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'stretch' : 'center',
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '1rem' : '1.25rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: isMobile ? '0.75rem' : '1.25rem' }}>
            <img
              src={process.env.PUBLIC_URL + '/pm_gym_brain.png'}
              alt="AI Gym Brain Mascot"
              style={{ width: isMobile ? '52px' : '84px', height: isMobile ? '52px' : '84px', objectFit: 'contain', flexShrink: 0 }}
            />
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#e0f2fe' }}>
                7-Day Weekly Streak (Mon–Sun) & All AI Challenges
              </div>
              <h2 style={{ fontSize: isMobile ? '1.25rem' : '1.6rem', fontWeight: 800, margin: '0.2rem 0', color: '#ffffff' }}>
                {aiLang === 'hindi' ? 'AI Seekho, AI Apnao • Daily AI Challenges' : 'Hands-On AI Practice • 1 Question Everyday'}
              </h2>
              <p style={{ fontSize: isMobile ? '0.82rem' : '0.88rem', color: '#e0f2fe', margin: 0, opacity: 0.95, maxWidth: '640px' }}>
                {aiLang === 'hindi'
                  ? 'इस सप्ताह (सोमवार–रविवार) के सभी चैलेंज और पिछले दिनों के कैच-अप प्रश्न यहाँ देखें।'
                  : 'Complete this week’s Monday–Sunday 7-day streak (20 XP/day) or catch up on earlier challenges (8 XP).'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', justifyContent: isMobile ? 'space-between' : 'flex-start' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(8px)', borderRadius: '16px', padding: '0.75rem 1.25rem', textAlign: 'center', flex: isMobile ? 1 : 'none' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e0f2fe', textTransform: 'uppercase' }}>Weekly Streak</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>{thisWeekDone} / 7</div>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(8px)', borderRadius: '16px', padding: '0.75rem 1.25rem', textAlign: 'center', flex: isMobile ? 1 : 'none' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e0f2fe', textTransform: 'uppercase' }}>Total XP ({completedDays}/{totalGymDays})</div>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#fef08a' }}>+{totalPoints} XP</div>
            </div>
          </div>
        </div>

        {/* This Week Section (Mon–Sun) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
              {aiLang === 'hindi' ? '🔥 इस सप्ताह की 7-दिवसीय स्ट्रीक (सोमवार – रविवार)' : '🔥 This Week (Monday – Sunday · 7-Day Streak)'}
            </h3>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748b' }}>
              {currentWeekSlots[0]?.dateStr} → {currentWeekSlots[6]?.dateStr}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
            {thisWeekChallenges.map(renderAiChallengeCard)}
          </div>
        </div>

        {/* Previous Challenges Section */}
        {otherChallenges.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#334155' }}>
              {aiLang === 'hindi' ? '📚 पिछले दिनों की चुनौतियाँ (कैच-अप के लिए उपलब्ध)' : '📚 Earlier Challenges (Catch-Up Archive)'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              {otherChallenges.map(renderAiChallengeCard)}
            </div>
          </div>
        )}

        {/* Instructor / Admin Visibility: Submitted Cohort Answers */}
        {isAdminViewer && (
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(20, 49, 86, 0.1)',
            borderRadius: '20px',
            padding: isMobile ? '1.15rem 1rem' : '1.5rem',
            boxShadow: '0 8px 24px rgba(15, 40, 80, 0.05)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                  {aiLang === 'hindi' ? '📋 छात्रों के सबमिट किए गए उत्तर (Cohort Responses)' : '📋 Student Submitted Answers (Cohort Responses)'}
                </h3>
                <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  {adminAiGymSubmissions.length} {aiLang === 'hindi' ? 'सबमिशन मिले' : 'submissions recorded across cohort'}
                </p>
              </div>
              <Link
                to="/admin"
                style={{
                  background: '#027A9B',
                  color: '#ffffff',
                  textDecoration: 'none',
                  padding: '0.45rem 0.95rem',
                  borderRadius: '999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                }}
              >
                Open Full Admin Responses ↗
              </Link>
            </div>

            {adminAiGymSubmissions.length === 0 ? (
              <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', fontSize: '0.85rem', color: '#64748b' }}>
                No student answers have been synced from DynamoDB yet. Click "Solve Today" or open Admin → AI Gym Responses to record WhatsApp answers and award XP.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {adminAiGymSubmissions.map((sub, idx) => {
                  const st = adminStudentsMap[sub.userId];
                  const stName = sub.studentName || st?.name || sub.userId;
                  return (
                    <div key={`${sub.userId}-${sub.date}-${idx}`} style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '0.9rem 1rem',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9rem' }}>{stName}</span>
                          {sub.day && (
                            <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '999px' }}>
                              Day {sub.day}
                            </span>
                          )}
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{sub.date}</span>
                        </div>
                        <span style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', fontSize: '0.75rem', fontWeight: 800, padding: '0.15rem 0.55rem', borderRadius: '999px' }}>
                          ⚡ +{sub.score || 20} XP
                        </span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#1e293b', lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {extractAiAnswerText(sub.answer)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  function renderPromptLibraryView({ AI_PROMPT_LIBRARY }) {
    const categories = ['All', 'Personal Assistant', 'Concept Teacher', 'Email & Writing', 'Analysis & Strategy', 'Multimodal'];
    const filtered = activeCoursesTab === 'All' || !activeCoursesTab || !categories.includes(activeCoursesTab)
      ? AI_PROMPT_LIBRARY
      : AI_PROMPT_LIBRARY.filter(p => p.category === activeCoursesTab);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem 0' }}>
              {aiLang === 'hindi' ? 'प्रमाणित AI प्रॉम्प्ट रिपॉजिटरी' : 'Curated AI Prompt Repository'}
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
              {aiLang === 'hindi'
                ? 'क्लासरूम टेस्टेड, प्रोडक्शन-ग्रेड प्रॉम्प्ट्स जिन्हें आप ChatGPT, Claude या Gemini में सीधे कॉपी-पेस्ट कर सकते हैं।'
                : 'Tested, production-grade bilingual prompts ready to copy and paste into ChatGPT, Claude or Gemini.'}
            </p>
          </div>
        </div>

        {/* Categories Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: isMobile ? 'nowrap' : 'wrap',
          overflowX: isMobile ? 'auto' : 'visible',
          maxWidth: '100%',
          paddingBottom: isMobile ? '4px' : '0px',
          WebkitOverflowScrolling: 'touch',
        }}>
          {categories.map((cat) => {
            const isSelected = (cat === 'All' && (!activeCoursesTab || !categories.includes(activeCoursesTab) || activeCoursesTab === 'All')) || activeCoursesTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCoursesTab(cat)}
                style={{
                  border: isSelected ? '1px solid #027A9B' : '1px solid #e2e8f0',
                  background: isSelected ? '#027A9B' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#475569',
                  padding: isMobile ? '0.45rem 0.85rem' : '0.5rem 1rem',
                  borderRadius: '999px',
                  fontSize: isMobile ? '0.78rem' : '0.82rem',
                  fontWeight: isSelected ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {cat === 'All' && aiLang === 'hindi' ? 'सभी प्रॉम्प्ट्स' : cat}
              </button>
            );
          })}
        </div>

        {/* Prompt Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : 'repeat(2, 1fr)', gap: '1rem' }}>
          {filtered.map((item) => {
            const promptText = aiLang === 'hindi' ? (item.hindi || item.hindiPrompt) : (item.english || item.englishPrompt);
            const itemTitle = (aiLang === 'hindi' ? item.titleHi : item.title) || item.title;
            const itemCat = (aiLang === 'hindi' ? item.categoryHi : item.category) || item.category;
            const itemDesc = (aiLang === 'hindi' ? item.descriptionHi : item.description) || item.description;
            const isCopied = aiCopiedId === item.id;

            return (
              <div
                key={item.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(20, 49, 86, 0.08)',
                  borderRadius: '20px',
                  padding: '1.35rem',
                  boxShadow: '0 4px 16px rgba(15, 40, 80, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{
                      background: 'rgba(2, 122, 155, 0.08)',
                      color: '#027A9B',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.55rem',
                      borderRadius: '999px',
                      textTransform: 'uppercase',
                    }}>
                      {itemCat}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                      {item.tag}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                    {itemTitle}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 1rem 0', lineHeight: 1.45 }}>
                    {itemDesc}
                  </p>

                  <div
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '0.9rem',
                      fontSize: '0.84rem',
                      color: '#1e293b',
                      lineHeight: 1.5,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      maxHeight: '180px',
                      overflowY: 'auto',
                      fontFamily: 'monospace',
                    }}
                  >
                    {promptText}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9' }}>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
                    Language: {aiLang === 'hindi' ? '🇮🇳 Hinglish' : '🇬🇧 English'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyAiPrompt(promptText, item.id)}
                    style={{
                      border: 'none',
                      background: isCopied ? '#10b981' : '#027A9B',
                      color: '#ffffff',
                      borderRadius: '8px',
                      padding: '0.45rem 1rem',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span>{isCopied ? '✓' : '📋'}</span>
                    <span>{isCopied ? (aiLang === 'hindi' ? 'कॉपी हो गया' : 'Copied') : (aiLang === 'hindi' ? 'प्रॉम्प्ट कॉपी करें' : 'Copy Prompt')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function renderAiGymModal() {
    if (!aiGymModalDay) return null;
    const totalGymDays = aiGymChallenges.length || 10;
    const isToday = aiGymModalDay.day === TODAY_GYM_DAY;
    const isFuture = aiGymModalDay.day > TODAY_GYM_DAY;
    const pointsAwarded = isToday ? 20 : 8;
    const isQuizType = aiGymModalDay.type === 'quiz';
    const optionsList = (aiLang === 'hindi' ? (aiGymModalDay.optionsHi || aiGymModalDay.options) : (aiGymModalDay.options || aiGymModalDay.optionsHi)) || [];
    const feedbackText = aiLang === 'hindi' ? (aiGymModalDay.feedbackHi || aiGymModalDay.feedback) : (aiGymModalDay.feedback || aiGymModalDay.feedbackHi);
    const rubricList = aiLang === 'hindi' ? (aiGymModalDay.rubricPointsHi || aiGymModalDay.rubricPoints) : (aiGymModalDay.rubricPoints || aiGymModalDay.rubricPointsHi);

    if (isFuture) {
      const unlockDay = getAiGymWeekday(aiGymModalDay, aiLang);

      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 99999,
            padding: '1rem',
            boxSizing: 'border-box',
          }}
          onClick={() => setAiGymModalDay(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: isMobile ? '20px' : '24px',
              padding: isMobile ? '1.5rem 1.25rem' : '2rem',
              maxWidth: '460px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
              boxSizing: 'border-box',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🔒</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
              {aiLang === 'hindi' ? `दिन ${aiGymModalDay.day} की चुनौती अभी लॉक है` : `Day ${aiGymModalDay.day} Challenge is Locked`}
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55, margin: '0 0 1.5rem 0' }}>
              {aiLang === 'hindi'
                ? `यह चुनौती ${unlockDay} (${aiGymModalDay.date}) को खुलेगी। रोज़ाना एक नया प्रश्न हल करें ताकि नियमित आदत बने और लर्निंग प्रभावी रहे!`
                : `This drill unlocks on ${unlockDay} (${aiGymModalDay.date}). One challenge unlocks per day to reinforce steady, habit-based AI learning!`}
            </p>
            <button
              type="button"
              onClick={() => setAiGymModalDay(null)}
              style={{
                background: '#027A9B',
                color: '#ffffff',
                border: 'none',
                borderRadius: '999px',
                padding: '0.75rem 2rem',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(2, 122, 155, 0.25)',
              }}
            >
              {aiLang === 'hindi' ? 'समझ गया' : 'Got it'}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: isMobile ? '0.5rem' : '1rem',
          boxSizing: 'border-box',
        }}
        onClick={() => setAiGymModalDay(null)}
      >
        <div
          style={{
            background: '#ffffff',
            borderRadius: isMobile ? '20px' : '24px',
            padding: isMobile ? '1.15rem 0.9rem' : '1.75rem',
            width: '100%',
            maxWidth: '620px',
            maxHeight: isMobile ? '92vh' : 'min(90vh, 760px)',
            boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1rem',
              borderBottom: '1px solid #e2e8f0',
              paddingBottom: '0.75rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                <span style={{
                  background: isToday ? '#e0f2fe' : '#fef3c7',
                  color: isToday ? '#0284c7' : '#d97706',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  padding: '0.2rem 0.55rem',
                  borderRadius: '999px',
                  textTransform: 'uppercase',
                }}>
                  {aiLang === 'hindi'
                    ? `दिन ${aiGymModalDay.day} / ${totalGymDays} • ${isToday ? 'आज सक्रिय (+20 XP)' : 'कैच-अप ड्रिल (+8 XP)'}`
                    : `Day ${aiGymModalDay.day} of ${totalGymDays} • ${isToday ? 'Active Today (+20 XP)' : 'Catch-up Drill (+8 XP)'}`
                  }
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
                  {(aiLang === 'hindi' ? aiGymModalDay.newExperienceHi : aiGymModalDay.newExperience) || aiGymModalDay.newExperience}
                </span>
              </div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {aiLang === 'hindi'
                  ? (aiGymModalDay.caseStudyTitleHi || aiGymModalDay.challengeHi || aiGymModalDay.caseStudyTitle)
                  : (aiGymModalDay.caseStudyTitle || aiGymModalDay.challenge)
                }
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setAiGymModalDay(null)}
              style={{
                background: 'rgba(15, 23, 42, 0.06)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              padding: '1rem',
              marginBottom: '1rem',
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                {aiLang === 'hindi' ? 'चुनौती प्रश्न / प्रॉम्प्ट' : 'Challenge Question / Prompt'}
              </div>
              <p style={{ fontSize: '0.95rem', color: '#1e293b', fontWeight: 600, lineHeight: 1.55, margin: 0, whiteSpace: 'pre-line' }}>
                {aiLang === 'hindi'
                  ? (aiGymModalDay.questionPromptHi || aiGymModalDay.challengeHi || aiGymModalDay.questionPrompt)
                  : (aiGymModalDay.questionPrompt || aiGymModalDay.challenge)
                }
              </p>
            </div>

            {(aiGymModalDay.promptSuggestion || aiGymModalDay.promptSuggestionHi) && (
              <div style={{
                background: 'rgba(2, 122, 155, 0.06)',
                border: '1px dashed #027A9B',
                borderRadius: '12px',
                padding: '0.85rem 1rem',
                marginBottom: '1rem',
                display: 'flex',
                flexDirection: isMobile ? 'column' : 'row',
                justifyContent: 'space-between',
                alignItems: isMobile ? 'flex-start' : 'center',
                gap: '0.75rem',
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#027A9B', textTransform: 'uppercase' }}>
                    {aiLang === 'hindi' ? 'आज़माने के लिए सुझाई गई AI प्रॉम्प्ट' : 'Suggested AI Prompt to Try'}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#0f172a', fontStyle: 'italic', marginTop: '0.2rem' }}>
                    "{aiLang === 'hindi' ? (aiGymModalDay.promptSuggestionHi || aiGymModalDay.promptSuggestion) : aiGymModalDay.promptSuggestion}"
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAiPrompt(aiLang === 'hindi' ? (aiGymModalDay.promptSuggestionHi || aiGymModalDay.promptSuggestion) : aiGymModalDay.promptSuggestion, `gym-p-${aiGymModalDay.day}`)}
                  style={{
                    background: '#027A9B',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.4rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    alignSelf: isMobile ? 'flex-end' : 'auto',
                  }}
                >
                  {aiCopiedId === `gym-p-${aiGymModalDay.day}`
                    ? (aiLang === 'hindi' ? 'कॉपी हो गया ✓' : 'Copied ✓')
                    : (aiLang === 'hindi' ? 'कॉपी करें' : 'Copy')
                  }
                </button>
              </div>
            )}

            {isQuizType ? (
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>
                  {aiLang === 'hindi' ? 'सही विकल्प चुनें:' : 'Select the best option:'}
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {optionsList.map((optText, optIdx) => {
                    const isSelected = aiGymSelectedOption === optIdx;
                    const showCorrectBadge = aiGymModalDay.completed && optIdx === aiGymModalDay.correctIndex;
                    const showWrongBadge = aiGymModalDay.completed && isSelected && optIdx !== aiGymModalDay.correctIndex;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setAiGymSelectedOption(optIdx)}
                        style={{
                          textAlign: 'left',
                          padding: '0.85rem 1rem',
                          borderRadius: '12px',
                          border: showCorrectBadge
                            ? '2px solid #16a34a'
                            : showWrongBadge
                              ? '2px solid #dc2626'
                              : isSelected
                                ? '2px solid #027A9B'
                                : '1.5px solid #cbd5e1',
                          background: showCorrectBadge
                            ? '#f0fdf4'
                            : showWrongBadge
                              ? '#fef2f2'
                              : isSelected
                                ? '#e0f2fe'
                                : '#ffffff',
                          color: '#0f172a',
                          fontSize: '0.9rem',
                          fontWeight: isSelected ? 700 : 500,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                        }}
                      >
                        <span>{optText}</span>
                        {showCorrectBadge && <span style={{ color: '#16a34a', fontWeight: 800, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>✓ सही जवाब</span>}
                        {showWrongBadge && <span style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>आपकी पसंद</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem' }}>
                  {aiLang === 'hindi' ? 'आपका उत्तर / AI के साथ क्या अनुभव रहा:' : 'Your Answer / AI Discovery Notes:'}
                </label>
                <textarea
                  value={aiGymInput}
                  onChange={(e) => setAiGymInput(e.target.value)}
                  placeholder={aiLang === 'hindi' ? 'अपना उत्तर साझा करें या AI के साथ जो टेस्ट किया वह यहाँ लिखें...' : 'Share your response or paste what you discovered testing this challenge...'}
                  rows={4}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    border: '1.5px solid #cbd5e1',
                    borderRadius: '12px',
                    padding: '0.85rem',
                    fontSize: '16px',
                    fontFamily: 'inherit',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: isMobile ? '100px' : 'auto',
                  }}
                />
              </div>
            )}

            {aiGymModalDay.completed && (feedbackText || (rubricList && rubricList.length > 0)) && (
              <div style={{
                marginTop: '1rem',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '12px',
                padding: '0.9rem 1rem',
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#15803d', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  {aiLang === 'hindi' ? '💡 मुख्य सीख व Feedback' : '💡 Key Insights & Feedback'}
                </div>
                {rubricList && rubricList.length > 0 && (
                  <ul style={{ margin: '0 0 0.45rem 1.15rem', padding: 0, fontSize: '0.85rem', color: '#14532d', lineHeight: 1.5 }}>
                    {rubricList.map((pt, idx) => <li key={idx}>{pt}</li>)}
                  </ul>
                )}
                {feedbackText && (
                  <p style={{ margin: 0, fontSize: '0.86rem', color: '#166534', fontWeight: 600, lineHeight: 1.5 }}>
                    {feedbackText}
                  </p>
                )}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: isMobile ? 'column-reverse' : 'row', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setAiGymModalDay(null)}
              style={{
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#475569',
                borderRadius: '10px',
                padding: '0.75rem 1.25rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                width: isMobile ? '100%' : 'auto',
                minHeight: '44px',
              }}
            >
              {aiLang === 'hindi' ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleCompleteAiGymDay}
              style={{
                border: 'none',
                background: '#027A9B',
                color: '#ffffff',
                borderRadius: '10px',
                padding: '0.75rem 1.4rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(2, 122, 155, 0.25)',
                width: isMobile ? '100%' : 'auto',
                minHeight: '44px',
              }}
            >
              {aiLang === 'hindi' ? `उत्तर सबमिट करें (+${pointsAwarded} XP)` : `Submit & Claim +${pointsAwarded} XP`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  let viewEyebrow = 'Student Dashboard';
  let viewTitle = `Welcome back, ${displayName}`;
  let viewSubtitle = '';

  if (isAiCohort && activeView === 'dashboard') {
    viewEyebrow = 'STUDENT DASHBOARD';
    viewTitle = `Welcome back, ${displayName}`;
    viewSubtitle = '';
  }

  if (activeView === 'courses') {
    viewEyebrow = 'My Courses';
    viewTitle = activeCourse?.name || 'My Courses';
    viewSubtitle = gameBatch ? 'The Product Game' : isAiCohort
      ? 'Module 0: 14 Interactive Presentation Slides & Daily Hands-On Experiments'
      : (activeCourse?.description || 'Browse your course videos and live sessions grouped by week.');
  }

  if (activeView === 'gym') {
    viewEyebrow = 'AI Gym';
    viewTitle = 'AI Intuition Gym';
    viewSubtitle = aiLang === 'hindi'
      ? 'Roz ek naya AI micro-experiment karein aur apni AI intuition build karein.'
      : 'Daily micro-experiments to build your practical, real-world AI intuition.';
  }

  if (activeView === 'prompts') {
    viewEyebrow = 'Prompt Library';
    viewTitle = 'Curated Prompt Repository';
    viewSubtitle = 'Curated, tested bilingual prompts ready for 1-click copying.';
  }

  if (activeView === 'jobs') {
    viewEyebrow = 'Career Portal';
    viewTitle = 'PM Hidden Jobs Engine';
    viewSubtitle = 'Fresh curated PM, APM, and Analyst opportunities with direct recruiter emails and LinkedIn contacts.';
  }

  if (activeView === 'cohort') {
    viewEyebrow = 'Cohort';
    viewTitle = 'Cohort';
    viewSubtitle = '';
  }

  if (activeView === 'resources') {
    viewEyebrow = 'Resources';
    viewTitle = 'Course Resources';
    viewSubtitle = 'Find course-wide guidelines, syllabus sheets, and reference templates.';
  }

  if (activeView === 'scheduling') {
    viewEyebrow = 'Sessions & Networking';
    viewTitle = 'Peer Study & Mentoring Hub';
    viewSubtitle = 'Connect with classmates for 1-on-1 study sessions, mock interviews, and access mentor office hours.';
  }

  if (activeView === 'assignments') {
    viewEyebrow = 'Assignments';
    viewTitle = activeCourse?.name ? `${activeCourse.name} Assignments` : 'Assignments';
    viewSubtitle = 'Open an assignment card to upload your work from the dashboard sidebar.';
  }

  if (activeView === 'interview') {
    viewEyebrow = 'Interview Prep';
    viewTitle = 'Product Management Interview Questions';
    viewSubtitle = 'Practice 100+ real Product Management interview questions asked at top tech companies. All questions unlocked.';
  }

  if (activeView === 'settings') {
    viewEyebrow = 'Profile';
    viewTitle = 'Settings';
    viewSubtitle = '';
  }

  if (loading && !(gameBatch && activeView === 'courses')) {
    const isSidebarAdmin = user && (user.isAdmin || user.username === 'admin');
    return (
      <div style={s.page}>
        <div className="lms-dashboard-shell" style={shellStyle}>
          {isCompact ? (
            <header className="lms-mobile-header" style={{
              position: 'sticky',
              top: 0,
              zIndex: 1000,
              background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)',
              color: '#fff',
              padding: '0.85rem 1rem 0.65rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              boxShadow: '0 4px 12px rgba(15, 40, 80, 0.08)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 700 }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.9rem',
                  }}>S</div>
                  <span>StepSmart</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {isSidebarAdmin && (
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.78rem', fontWeight: 700, background: 'rgba(255,255,255,0.1)', padding: '0.35rem 0.65rem', borderRadius: '8px' }}>
                      Admin
                    </span>
                  )}
                  <span
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '8px',
                      color: 'rgba(255,255,255,0.6)',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      padding: '0.35rem 0.65rem',
                    }}
                  >
                    Sign Out
                  </span>
                </div>
              </div>
              
              <div className="mobile-scroll-tabs" style={{ margin: '0 -0.5rem -0.25rem -0.5rem', padding: '0.25rem 0.5rem 0.4rem 0.5rem' }}>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled
                      style={{
                        border: 'none',
                        background: isActive ? 'rgba(255, 255, 255, 0.22)' : 'transparent',
                        color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '999px',
                        fontSize: '0.8rem',
                        fontWeight: isActive ? 700 : 500,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        cursor: 'default',
                      }}
                    >
                      <SidebarIcon kind={item.icon} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </header>
          ) : (
            <aside className="lms-desktop-sidebar" style={sidebarStyle}>
              <div style={s.sidebarGlow} />

              <div style={s.brand}>
                <div style={s.brandMark}>S</div>
                <span>StepSmart</span>
              </div>

              <div style={s.navStack}>
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    style={{
                      ...s.navButton,
                      ...(activeView === item.id ? s.navButtonActive : {}),
                    }}
                    onClick={() => {}}
                    disabled
                  >
                    {activeView === item.id && <span style={s.navActiveRail} />}
                    <span style={s.navButtonIcon}>
                      <SidebarIcon kind={item.icon} />
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>

              <div style={s.sidebarSection}>
                <div style={s.sidebarDivider} />
                {isSidebarAdmin && (
                  <button type="button" style={{ ...s.adminLink, opacity: 0.7 }} disabled>
                    Open Admin
                  </button>
                )}

                <button type="button" style={{ ...s.signOutBtn, opacity: 0.7 }} disabled>
                  Sign Out
                </button>
              </div>
            </aside>
          )}

          <main className="lms-dashboard-main" style={mainStyle}>
            <div style={s.header}>
              <div>
                <div style={s.headerEyebrow}>{viewEyebrow}</div>
                <div style={s.headerTitle}>
                  <Skeleton width={220} height={28} />
                </div>
                {viewSubtitle && <div style={s.headerSub}>{viewSubtitle}</div>}
              </div>
            </div>

            {activeView === 'dashboard' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%' }}>
                {/* PM Gym Banner Skeleton */}
                <div style={{ height: '136px', borderRadius: '24px', background: '#e2e8f0', display: 'flex', alignItems: 'center', padding: '1.25rem 2rem', gap: '1.5rem' }}>
                  <div style={{ width: '96px', height: '96px', borderRadius: '50%', background: '#cbd5e1' }} />
                  <div style={{ flex: 1 }}>
                    <Skeleton width={120} height={24} style={{ marginBottom: '0.5rem' }} />
                    <Skeleton count={2} height={16} />
                  </div>
                </div>

                {/* Hero Section Skeleton */}
                <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : '3fr 1.2fr', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Metric Cards Skeleton */}
                    <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : 'repeat(4, 1fr)', gap: '1.25rem' }}>
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '1.25rem', minHeight: '145px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                          <div>
                            <Skeleton width={80} height={14} style={{ marginBottom: '0.5rem' }} />
                            <Skeleton width={50} height={28} />
                          </div>
                          <div>
                            <Skeleton height={6} style={{ marginBottom: '0.75rem' }} />
                            <Skeleton width={100} height={12} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Row 2 side-by-side: Continue Learning & Mini Calendar */}
                    <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : '1.6fr 1fr', gap: '1.25rem' }}>
                      {/* Continue learning skeleton */}
                      <div style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '24px', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px' }}>
                        <div>
                          <Skeleton width={140} height={14} style={{ marginBottom: '0.75rem' }} />
                          <Skeleton width={260} height={20} style={{ marginBottom: '1rem' }} />
                          <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div key={i} style={{ height: '6px', flex: 1, background: '#e2e8f0', borderRadius: '999px' }} />
                            ))}
                          </div>
                        </div>
                        <div>
                          <Skeleton width={150} height={36} borderRadius={999} style={{ marginBottom: '0.75rem' }} />
                          <Skeleton width={180} height={12} />
                        </div>
                      </div>

                      {/* Mini calendar skeleton */}
                      <div style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '1.35rem 1.5rem', display: 'flex', flexDirection: 'column', minHeight: '260px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
                          <Skeleton width={100} height={18} />
                          <Skeleton width={80} height={18} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', marginBottom: '0.75rem' }}>
                          {Array.from({ length: 7 }).map((_, i) => (
                            <Skeleton key={i} height={14} />
                          ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
                          {Array.from({ length: 31 }).map((_, i) => (
                            <Skeleton key={i} height={28} circle />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard skeleton */}
                  <div style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '24px', padding: '1.5rem 1.25rem', minHeight: '440px' }}>
                    <Skeleton width={100} height={20} style={{ marginBottom: '0.5rem' }} />
                    <Skeleton width={150} height={14} style={{ marginBottom: '1.5rem' }} />
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <Skeleton circle width={32} height={32} />
                        <div style={{ flex: 1 }}>
                          <Skeleton width={100} height={14} style={{ marginBottom: '0.25rem' }} />
                          <Skeleton width={60} height={10} />
                        </div>
                        <Skeleton width={40} height={16} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeView === 'courses' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Skeleton width={80} height={28} borderRadius={14} />
                  <Skeleton width={120} height={28} borderRadius={14} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '16px', padding: '1.25rem' }}>
                      <Skeleton width={180} height={20} style={{ marginBottom: '0.5rem' }} />
                      <Skeleton width={280} height={14} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === 'cohort' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '22px', padding: '1.75rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <Skeleton circle width={54} height={54} style={{ marginBottom: '1rem' }} />
                    <Skeleton width={120} height={16} style={{ marginBottom: '0.5rem' }} />
                    <Skeleton width={140} height={12} style={{ marginBottom: '1rem' }} />
                    <Skeleton width={100} height={24} borderRadius={12} />
                  </div>
                ))}
              </div>
            )}

            {activeView === 'scheduling' && (
              <div style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '2rem' }}>
                <Skeleton width={150} height={20} style={{ marginBottom: '0.5rem' }} />
                <Skeleton width={250} height={14} style={{ marginBottom: '2rem' }} />
                <Skeleton width={180} height={40} borderRadius={10} />
              </div>
            )}

            {activeView === 'assignments' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <Skeleton width={200} height={18} />
                      <Skeleton width={80} height={24} borderRadius={12} />
                    </div>
                    <Skeleton count={2} height={14} style={{ marginBottom: '1rem' }} />
                    <Skeleton width={120} height={32} borderRadius={8} />
                  </div>
                ))}
              </div>
            )}

            {activeView === 'resources' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <Skeleton width={200} height={18} />
                      <Skeleton width={80} height={24} borderRadius={12} />
                    </div>
                    <Skeleton count={1} height={14} style={{ marginBottom: '1rem' }} />
                    <Skeleton width={120} height={32} borderRadius={8} />
                  </div>
                ))}
              </div>
            )}

            {activeView === 'settings' && (
              <div style={{ background: '#ffffff', border: '1px solid rgba(20, 49, 86, 0.08)', borderRadius: '20px', padding: '2rem', maxWidth: '600px' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <Skeleton width={100} height={14} style={{ marginBottom: '0.5rem' }} />
                  <Skeleton height={40} borderRadius={8} />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <Skeleton width={120} height={14} style={{ marginBottom: '0.5rem' }} />
                  <Skeleton height={40} borderRadius={8} />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <Skeleton width={100} height={14} style={{ marginBottom: '0.5rem' }} />
                  <Skeleton height={40} borderRadius={8} />
                </div>
                <Skeleton width={120} height={40} borderRadius={10} />
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <div className="lms-dashboard-shell" style={shellStyle}>
        {isCompact ? (
          <header className="lms-mobile-header" style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)',
            color: '#fff',
            padding: '0.85rem 1rem 0.65rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            boxShadow: '0 4px 12px rgba(15, 40, 80, 0.08)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 700 }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.9rem',
                }}>S</div>
                <span>StepSmart</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {isAdmin && (
                  <Link to="/admin" style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none', background: 'rgba(255,255,255,0.15)', padding: '0.35rem 0.65rem', borderRadius: '8px' }}>
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    padding: '0.35rem 0.65rem',
                    cursor: 'pointer',
                  }}
                >
                  Sign Out
                </button>
              </div>
            </div>
            
            <div className="mobile-scroll-tabs" style={{ margin: '0 -0.5rem -0.25rem -0.5rem', padding: '0.25rem 0.5rem 0.4rem 0.5rem' }}>
              {(isAiCohort ? AI_NAV_ITEMS : NAV_ITEMS).map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTabClick(item.id)}
                    style={{
                      border: 'none',
                      background: isActive ? 'rgba(255, 255, 255, 0.22)' : 'transparent',
                      color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.78)',
                      padding: '0.4rem 0.85rem',
                      borderRadius: '999px',
                      fontSize: '0.8rem',
                      fontWeight: isActive ? 700 : 500,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <SidebarIcon kind={item.icon} />
                    <span>{isAiCohort && aiLang === 'hindi' ? (item.labelHi || item.label) : item.label}</span>
                  </button>
                );
              })}
            </div>
          </header>
        ) : (
          <aside className="lms-desktop-sidebar" style={sidebarStyle}>
            <div style={s.sidebarGlow} />

            <div style={s.brand}>
              <div style={s.brandMark}>S</div>
              <span>StepSmart</span>
            </div>

            <div style={s.navStack}>
              {(isAiCohort ? AI_NAV_ITEMS : NAV_ITEMS).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  style={{
                    ...s.navButton,
                    ...(activeView === item.id ? s.navButtonActive : {}),
                  }}
                  onClick={() => handleTabClick(item.id)}
                >
                  {activeView === item.id && <span style={s.navActiveRail} />}
                  <span style={s.navButtonIcon}>
                    <SidebarIcon kind={item.icon} />
                  </span>
                  {isAiCohort && aiLang === 'hindi' ? (item.labelHi || item.label) : item.label}
                </button>
              ))}
            </div>

            <div style={s.sidebarSection}>
              <div style={s.sidebarDivider} />
              {isAdmin && (
                <Link to="/admin" style={s.adminLink}>
                  Open Admin
                </Link>
              )}

              <button type="button" style={s.signOutBtn} onClick={handleSignOut}>
                Sign Out
              </button>
            </div>
          </aside>
        )}

        <main className="lms-dashboard-main" style={mainStyle}>
          <div className="lms-page-header" style={s.header}>
            <div style={{ minWidth: 0, flex: '1 1 260px' }}>
              <div style={s.headerEyebrow}>{viewEyebrow}</div>
              <div className="lms-header-title-row">
                <div style={{ ...s.headerTitle, marginBottom: viewSubtitle ? '0.35rem' : 0 }}>{viewTitle}</div>
                {gameBatch && activeView === 'dashboard' && (() => {
                  const badgeScore = showBoard && myLeaderboardEntry && Number.isFinite(myLeaderboardEntry.gamePoints)
                    ? myLeaderboardEntry.gamePoints
                    : productGameProgress.gamePoints;
                  return (
                    <ScoreBadge
                      score={badgeScore}
                      isLoading={gameBoard !== null && !showBoard && !Number.isFinite(badgeScore)}
                      isError={gameBoard === null && !Number.isFinite(badgeScore)}
                    />
                  );
                })()}
              </div>
              {viewSubtitle && <div style={s.headerSub}>{viewSubtitle}</div>}
            </div>

            {activeView === 'cohort' ? (
              <a
                href="https://chat.whatsapp.com/mock-invite-code"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.6rem 1.15rem',
                  borderRadius: '10px',
                  background: 'var(--primary)',
                  color: '#fff',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = 0.9; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = 1; }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Open WhatsApp Community</span>
              </a>
            ) : activeView === 'jobs' ? (
              <a
                href={`${process.env.PUBLIC_URL || ''}/jobs/index.html`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.55rem 1.1rem',
                  borderRadius: '10px',
                  background: 'var(--primary)',
                  color: '#fff',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                  boxShadow: 'var(--shadow-sm)',
                }}
                onMouseOver={(e) => { e.currentTarget.style.opacity = 0.9; }}
                onMouseOut={(e) => { e.currentTarget.style.opacity = 1; }}
              >
                <span>Open Full Portal ↗</span>
              </a>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginLeft: 'auto' }}>
                {isAiCohort && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: 'rgba(2, 122, 155, 0.08)',
                      border: '1.5px solid #027A9B',
                      borderRadius: '999px',
                      padding: '3px',
                      gap: '4px',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleAiLang('hindi')}
                      style={{
                        border: 'none',
                        background: aiLang === 'hindi' ? '#027A9B' : 'transparent',
                        color: aiLang === 'hindi' ? '#ffffff' : '#015D77',
                        fontWeight: aiLang === 'hindi' ? 700 : 600,
                        fontSize: '0.8rem',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '999px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      🇮🇳 Hindi
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleAiLang('english')}
                      style={{
                        border: 'none',
                        background: aiLang === 'english' ? '#027A9B' : 'transparent',
                        color: aiLang === 'english' ? '#ffffff' : '#015D77',
                        fontWeight: aiLang === 'english' ? 700 : 600,
                        fontSize: '0.8rem',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '999px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      🇬🇧 English
                    </button>
                  </div>
                )}
                {courses.length > 1 && (
                  <div style={{
                    ...s.courseTabs,
                    gap: isMobile ? '0.4rem' : '0.6rem',
                    flexWrap: isMobile ? 'nowrap' : 'wrap',
                    overflowX: isMobile ? 'auto' : 'visible',
                    maxWidth: '100%',
                    paddingBottom: isMobile ? '4px' : '0px',
                    WebkitOverflowScrolling: 'touch',
                  }}>
                    {courses.map((course) => (
                      <button
                        key={course.courseId}
                        type="button"
                        style={{
                          ...s.courseTab,
                          padding: isMobile ? '0.45rem 0.85rem' : '0.65rem 1rem',
                          fontSize: isMobile ? '0.78rem' : '0.85rem',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                          ...(activeCourse?.courseId === course.courseId ? s.courseTabActive : {}),
                        }}
                        onClick={() => handleSelectCourse(course)}
                      >
                        {course.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              <React.Suspense fallback={<p role="status">Loading…</p>}>
                {activeView === 'dashboard' && renderDashboardView()}
                {activeView === 'courses' && (isAiCohort && !gameBatch
                  ? <AiMaterials>{renderCoursesView}</AiMaterials>
                  : renderCoursesView())}
                {activeView === 'gym' && renderAiGymView()}
                {activeView === 'prompts' && <AiMaterials>{renderPromptLibraryView}</AiMaterials>}
                {activeView === 'jobs' && renderJobsView()}
                {activeView === 'cohort' && renderCohortView()}
                {activeView === 'scheduling' && renderSchedulingView()}
                {activeView === 'assignments' && renderAssignmentsView()}
                {activeView === 'resources' && renderResourcesView()}
                {activeView === 'interview' && <InterviewQuestions>{renderInterviewView}</InterviewQuestions>}
                {activeView === 'settings' && renderSettingsView()}
              </React.Suspense>
            </motion.div>
          </AnimatePresence>

          {aiGymModalDay && renderAiGymModal()}

        </main>
      </div>
    </div>
  );
}
