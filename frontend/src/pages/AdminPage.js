import GameFeedback from '../components/GameFeedback';
import { GAME_BATCH } from '../components/ProductGame';
import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  adminGetStudents,
  adminCreateStudent,
  adminCreateCourse,
  adminGetWeeks,
  adminCreateWeek,
  adminUpdateWeek,
  adminDeleteWeek,
  adminGetAllProgress,
  adminGetAllSubmissions,
  adminUpdateSupplementalContent,
  adminGetLeads,
  getMyCourses,
  adminSaveGymQuestion,
  adminDeleteGymQuestion,
  adminRecordGymSubmission,
  submitGymAnswer,
  adminSaveBlogPost,
  adminDeleteBlogPost,
  adminSaveEvent,
  adminDeleteEvent,
  adminSaveRamayanaDrop,
  adminDeleteRamayanaDrop,
  getChronicleResponses,
} from '../utils/api';
import { toast } from 'sonner';
import { INITIAL_GYM_CHALLENGES } from '../utils/aiCohortData';

const COURSE_ID = 'course-001';

const s = {
  page: { minHeight: '100vh', background: 'var(--background)' },

  // ── Nav ──────────────────────────────────────────────────────────────────
  nav: {
    background: 'var(--primary)', padding: '0 2rem',
    display: 'flex', alignItems: 'center', gap: '1.5rem', height: '60px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
  },
  navBrand: { fontWeight: 800, color: '#fff', fontSize: '1.05rem', letterSpacing: '-0.01em' },
  backLink: { color: 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 },
  navSep: { color: 'rgba(255,255,255,0.3)', fontSize: '1rem' },

  // ── Tabs ──────────────────────────────────────────────────────────────────
  tabs: {
    display: 'flex', borderBottom: '2px solid var(--border)',
    background: 'var(--card)', paddingLeft: '1rem',
    overflowX: 'auto',
    whiteSpace: 'nowrap',
  },
  tab: {
    padding: '0.85rem 1.5rem', cursor: 'pointer', fontWeight: 600,
    fontSize: '0.875rem', color: 'var(--muted-foreground)', background: 'none',
    border: 'none', borderBottom: '2.5px solid transparent', marginBottom: '-2px',
    transition: 'color 0.15s, border-color 0.15s',
    flexShrink: 0,
  },
  tabActive: { color: 'var(--primary)', borderBottomColor: 'var(--primary)' },

  // ── Content area ──────────────────────────────────────────────────────────
  content: { maxWidth: '1040px', margin: '0 auto', padding: '2rem 1rem' },

  // ── Cards ─────────────────────────────────────────────────────────────────
  card: {
    background: 'var(--card)', borderRadius: '12px', padding: '1.5rem',
    marginBottom: '1.25rem', border: '1px solid var(--border)',
    boxShadow: 'var(--shadow-sm)',
  },
  cardTitle: {
    fontSize: '0.95rem', fontWeight: 700, color: 'var(--foreground)',
    marginBottom: '1.1rem',
  },

  // ── Forms ─────────────────────────────────────────────────────────────────
  label: {
    display: 'block', fontSize: '0.75rem', fontWeight: 700,
    color: 'var(--foreground)', marginBottom: '0.3rem',
    letterSpacing: '0.04em', textTransform: 'uppercase',
  },
  input: {
    width: '100%', padding: '0.6rem 0.85rem', fontSize: '0.875rem',
    border: '1.5px solid var(--border)', borderRadius: '8px',
    background: 'var(--background)', color: 'var(--foreground)',
    boxSizing: 'border-box', marginBottom: '0.75rem', outline: 'none',
    transition: 'border-color 0.15s',
  },
  textarea: {
    width: '100%', padding: '0.6rem 0.85rem', fontSize: '0.875rem',
    border: '1.5px solid var(--border)', borderRadius: '8px',
    background: 'var(--background)', color: 'var(--foreground)',
    boxSizing: 'border-box', marginBottom: '0.75rem', minHeight: '76px',
    resize: 'vertical', fontFamily: 'inherit', outline: 'none',
  },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' },

  // ── Buttons ───────────────────────────────────────────────────────────────
  btn: {
    padding: '0.5rem 1.15rem', background: 'var(--primary)',
    color: 'var(--primary-foreground)', border: 'none', borderRadius: '7px',
    cursor: 'pointer', fontWeight: 700, fontSize: '0.825rem', transition: 'background 0.15s',
  },
  btnDanger: { background: 'var(--destructive)', color: '#fff' },
  btnSecondary: { background: 'var(--muted)', color: 'var(--foreground)', border: '1px solid var(--border)' },
  btnSuccess: { background: 'var(--success)', color: '#fff' },

  // ── Tables ────────────────────────────────────────────────────────────────
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: {
    textAlign: 'left', padding: '0.55rem 0.75rem',
    borderBottom: '2px solid var(--border)',
    color: 'var(--muted-foreground)', fontWeight: 700, fontSize: '0.75rem',
    textTransform: 'uppercase', letterSpacing: '0.04em',
  },
  td: { padding: '0.6rem 0.75rem', borderBottom: '1px solid var(--border)', color: 'var(--foreground)' },

  // ── Badges ────────────────────────────────────────────────────────────────
  badge: {
    display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
    padding: '0.2rem 0.55rem', borderRadius: '99px',
  },
  badgeSuccess: { background: 'var(--success-light)', color: 'var(--success-fg)' },
  badgeInfo: { background: 'var(--accent)', color: 'var(--accent-foreground)' },
  badgeWarning: { background: 'hsl(38, 92%, 90%)', color: 'hsl(32, 81%, 29%)' },
  badgeMuted: { background: 'var(--muted)', color: 'var(--muted-foreground)' },

  // ── Misc ──────────────────────────────────────────────────────────────────
  message: { color: 'var(--primary)', fontSize: '0.875rem', marginTop: '0.75rem', fontWeight: 500 },
  qPanel: {
    background: 'var(--background)', borderRadius: '8px', padding: '1rem',
    marginBottom: '0.75rem', border: '1px solid var(--border)',
  },
};

// ────────────────────────────────────────────────────────────────────────────────
// Students Tab
// ────────────────────────────────────────────────────────────────────────────────
function StudentsTab({ courseId }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ email: '', name: '', tempPassword: '' });
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { load(); }, [courseId]);

  async function load() {
    setLoading(true);
    try { const { data } = await adminGetStudents(courseId); setStudents((data.students || []).filter(st => st.enrolled)); }
    catch { setMessage('Failed to load students.'); }
    finally { setLoading(false); }
  }

  async function handleCreate(e) {
    e.preventDefault();
    setCreating(true); setMessage('');
    try {
      await adminCreateStudent({ ...form, courseId });
      setMessage(`Student ${form.email} created.`);
      setForm({ email: '', name: '', tempPassword: '' });
      load();
    } catch (err) { setMessage(err.response?.data?.message || 'Failed to create student.'); }
    finally { setCreating(false); }
  }

  return (
    <div>

      <div style={s.card}>
        <div style={s.cardTitle}>Add Student</div>
        <form onSubmit={handleCreate}>
          <div style={s.grid2} className="admin-grid2">
            <div>
              <label style={s.label}>Email</label>
              <input style={s.input} type="email" placeholder="student@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label style={s.label}>Full Name</label>
              <input style={s.input} type="text" placeholder="Jane Smith"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>
          <label style={s.label}>Temporary Password</label>
          <input style={{ ...s.input, maxWidth: '280px' }} type="text" placeholder="TempPass123!"
            value={form.tempPassword} onChange={(e) => setForm({ ...form, tempPassword: e.target.value })} required />
          <br />
          <button style={s.btn} type="submit" disabled={creating}>{creating ? 'Creating…' : 'Create Student'}</button>
          {message && <p style={s.message}>{message}</p>}
        </form>
      </div>

      <div style={s.card}>
        <div style={s.cardTitle}>All Students ({students.length})</div>
        {loading ? <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p> : (
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Email</th>
                  <th style={s.th}>Name</th>
                  <th style={s.th}>Status</th>
                  <th style={s.th}>Created</th>
                </tr>
              </thead>
              <tbody>
                {students.map((st) => (
                  <tr key={st.Username}>
                    <td style={s.td}>{st.email}</td>
                    <td style={s.td}>{st.name || '—'}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...(st.UserStatus === 'CONFIRMED' ? s.badgeSuccess : s.badgeWarning) }}>
                        {st.UserStatus}
                      </span>
                    </td>
                    <td style={s.td}>{new Date(st.UserCreateDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Weeks Tab
// ────────────────────────────────────────────────────────────────────────────────
const EMPTY_WEEK = {
  title: '',
  description: '',
  weekNumber: '',
  weekTitle: '',
  youtubeUrl: '',
  qaLink: '',
  transcript: '',
  textContent: '',
  category: 'module',
  storagePath: '',
  storageProvider: '',
  quiz: { questions: [] },
  resources: [],
  docs: [],
  assignments: [],
  liveRecordedSessions: [],
  calendarEvents: [],
};
const EMPTY_Q = { id: '', text: '', options: ['', '', '', ''], correctIndex: 0, explanation: '' };
const EMPTY_RESOURCE = { id: '', title: '', url: '' };
const EMPTY_DOC = { id: '', label: '', url: '' };
const EMPTY_ASSIGNMENT = { id: '', title: '', description: '', solution: '', solutionUrl: '' };
const EMPTY_RECORDED_SESSION = { id: '', title: '', description: '', url: '' };
const EMPTY_CALENDAR_EVENT = { id: '', kind: '', title: '', description: '', startDate: '', endDate: '' };
const EMPTY_GLOBAL_RESOURCE = { title: '', description: '', docs: [] };
const EMPTY_RESOURCE_DOC = { label: '', url: '' };

function makeClientId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeAssignments(assignments = []) {
  return assignments.map((assignment, index) => ({
    id: assignment.id || makeClientId('assignment'),
    title: (assignment.title || '').trim() || `Assignment ${index + 1}`,
    description: (assignment.description || '').trim(),
    solution: (assignment.solution || '').trim(),
    solutionUrl: (assignment.solutionUrl || '').trim(),
  }));
}

function buildDraftBasicPayload(form) {
  const payload = {};
  const parsedWeekNumber = Number.parseFloat(form.weekNumber);

  if (Number.isFinite(parsedWeekNumber)) payload.weekNumber = parsedWeekNumber;
  if ((form.title || '').trim()) payload.title = form.title.trim();
  if ((form.weekTitle || '').trim()) payload.weekTitle = form.weekTitle.trim();
  if ((form.description || '').trim()) payload.description = form.description.trim();
  if ((form.youtubeUrl || '').trim()) payload.youtubeUrl = form.youtubeUrl.trim();
  if ((form.qaLink || '').trim()) payload.qaLink = form.qaLink.trim();
  if ((form.transcript || '').trim()) payload.transcript = form.transcript.trim();
  if (form.textContent !== undefined) payload.textContent = form.textContent.trim();
  if (form.category) payload.category = form.category;
  if (form.storagePath !== undefined) payload.storagePath = form.storagePath;
  if (form.storageProvider !== undefined) payload.storageProvider = form.storageProvider;

  return payload;
}

function SectionSaveButton({ label, saving, disabled, onClick, message }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
      <button
        type="button"
        style={{ ...s.btn, ...s.btnSuccess, opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer', padding: '0.45rem 1rem', fontSize: '0.8rem' }}
        disabled={saving || disabled}
        onClick={onClick}
      >
        {saving ? 'Saving…' : label}
      </button>
      {disabled && (
        <span style={{ fontSize: '0.76rem', color: 'var(--muted-foreground)', fontStyle: 'italic' }}>Save basic info first</span>
      )}
      {message && (
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: message.startsWith('✓') ? 'var(--success-fg, #15803d)' : 'var(--destructive, #dc2626)' }}>{message}</span>
      )}
    </div>
  );
}

function WeeksTab({ courseId }) {
  const [weeks, setWeeks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_WEEK);
  const [editingId, setEditingId] = useState(null);
  const [savingSection, setSavingSection] = useState('');
  const [sectionMessages, setSectionMessages] = useState({});
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);

  // States for importing from other courses
  const [importCourseId, setImportCourseId] = useState('');
  const [importCoursesList, setImportCoursesList] = useState([]);
  const [importWeeks, setImportWeeks] = useState([]);
  const [importWeekId, setImportWeekId] = useState('');
  const [importOptions, setImportOptions] = useState({
    video: true,
    quiz: true,
    docs: true,
    resources: true,
    assignments: true,
    transcript: true,
  });
  const [importMessage, setImportMessage] = useState('');
  const [importWeeksLoading, setImportWeeksLoading] = useState(false);

  const [uploadMode, setUploadMode] = useState('url');
  const [weekUploading, setWeekUploading] = useState(false);
  const [weekUploadProgress, setWeekUploadProgress] = useState(0);
  const [weekUploadError, setWeekUploadError] = useState('');
  const weekFileInputRef = React.useRef(null);

  const toggleContainerStyle = {
    display: 'flex',
    background: 'hsl(195, 83%, 97%)',
    borderRadius: '10px',
    padding: '3px',
    marginBottom: '1rem',
    border: '1px solid var(--border)',
  };

  const toggleButtonStyle = (active) => ({
    flex: 1,
    padding: '0.45rem',
    borderRadius: '8px',
    fontSize: '0.775rem',
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    textAlign: 'center',
    background: active ? '#fff' : 'transparent',
    color: active ? 'var(--primary)' : 'var(--muted-foreground)',
    boxShadow: active ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
    transition: 'all 0.2s ease',
  });

  const dropZoneStyle = {
    border: '1.5px dashed var(--border)',
    borderRadius: '12px',
    padding: '1.25rem',
    textAlign: 'center',
    background: 'var(--background)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.4rem',
  };

  const getFileName = (path) => {
    if (!path) return '';
    return path.split('/').pop().replace(/^\d+-/, '');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (weekUploading) return;
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      const eFake = { target: { files: [file] } };
      handleWeekFileChange(eFake);
    }
  };

  const handleWeekFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setWeekUploading(true);
    setWeekUploadProgress(0);
    setWeekUploadError('');
    try {
      let targetWeekId = editingId;
      if (!targetWeekId) {
        const draftPayload = {
          ...buildDraftBasicPayload(form),
          category: form.category || 'module'
        };
        const createResult = await adminCreateWeek(courseId, draftPayload);
        const createdWeek = createResult?.data?.week || null;
        targetWeekId = createdWeek?.weekId || null;
        if (!targetWeekId) {
          throw new Error('Failed to create a draft week for video upload.');
        }
        setEditingId(targetWeekId);
        setForm((prev) => ({
          ...prev,
          weekNumber: prev.weekNumber || String(createdWeek.weekNumber || ''),
          title: prev.title || createdWeek.title || '',
          description: prev.description || createdWeek.description || '',
          youtubeUrl: prev.youtubeUrl || createdWeek.youtubeUrl || '',
          qaLink: prev.qaLink || createdWeek.qaLink || '',
          category: prev.category || createdWeek.category || 'module',
        }));
      }

      const uploadUrlRes = await adminUpdateWeek(courseId, targetWeekId, {
        action: 'getUploadUrl',
        fileName: file.name,
        mimeType: file.type,
      });
      const { signedUrl, storagePath, storageProvider } = uploadUrlRes.data;

      const xhr = new XMLHttpRequest();
      xhr.open('PUT', signedUrl, true);
      xhr.setRequestHeader('Content-Type', file.type);
      
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          setWeekUploadProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
      
      xhr.onload = async () => {
        if (xhr.status === 200 || xhr.status === 201) {
          setForm((prev) => ({
            ...prev,
            youtubeUrl: '',
            storagePath,
            storageProvider,
          }));
          
          await adminUpdateWeek(courseId, targetWeekId, {
            youtubeUrl: '',
            storagePath,
            storageProvider,
          });

          setWeekUploading(false);
          setWeekUploadProgress(100);
          load();
        } else {
          setWeekUploadError(`Upload failed status: ${xhr.status}`);
          setWeekUploading(false);
        }
      };
      
      xhr.onerror = () => {
        setWeekUploadError('Upload network error.');
        setWeekUploading(false);
      };
      
      xhr.send(file);
    } catch (err) {
      setWeekUploadError(err.response?.data?.message || 'Signed URL generation failed.');
      setWeekUploading(false);
    }
  };

  useEffect(() => { load(); }, [courseId]);

  // Load list of available courses/batches for the import dropdown
  useEffect(() => {
    async function fetchCourses() {
      try {
        const { data } = await getMyCourses();
        if (data.courses && data.courses.length > 0) {
          setImportCoursesList(data.courses);
          const other = data.courses.find(c => c.courseId !== courseId);
          if (other) {
            setImportCourseId(other.courseId);
          } else {
            setImportCourseId(data.courses[0].courseId);
          }
        } else {
          setImportCoursesList([
            { courseId: 'course-001', name: 'Batch 1 (course-001)' },
            { courseId: 'course-002', name: 'Batch 2 (course-002)' }
          ]);
          setImportCourseId(courseId === 'course-002' ? 'course-001' : 'course-002');
        }
      } catch (err) {
        console.error('Failed to fetch courses for import:', err);
        setImportCoursesList([
          { courseId: 'course-001', name: 'Batch 1 (course-001)' },
          { courseId: 'course-002', name: 'Batch 2 (course-002)' }
        ]);
        setImportCourseId(courseId === 'course-002' ? 'course-001' : 'course-002');
      }
    }
    fetchCourses();
  }, [courseId]);

  // Fetch weeks for the selected source course
  useEffect(() => {
    if (!importCourseId) return;
    async function fetchImportWeeks() {
      setImportWeeksLoading(true);
      setImportMessage('');
      try {
        const { data } = await adminGetWeeks(importCourseId);
        const filteredWeeks = (data.weeks || []).filter(w => w.weekId !== '__supplemental__');
        setImportWeeks(filteredWeeks);
        if (filteredWeeks.length > 0) {
          setImportWeekId(filteredWeeks[0].weekId);
        } else {
          setImportWeekId('');
        }
      } catch (err) {
        console.error('Failed to fetch source weeks:', err);
        setImportWeeks([]);
        setImportWeekId('');
      } finally {
        setImportWeeksLoading(false);
      }
    }
    fetchImportWeeks();
  }, [importCourseId]);

  async function load() {
    setLoading(true);
    try { const { data } = await adminGetWeeks(courseId); setWeeks((data.weeks || []).sort((a, b) => a.weekNumber - b.weekNumber)); }
    catch { setMessage('Failed to load weeks.'); }
    finally { setLoading(false); }
  }

  function setSectionMsg(section, msg) {
    setSectionMessages((prev) => ({ ...prev, [section]: msg }));
  }

  function clearSectionMessages() {
    setSectionMessages({});
  }

  function startAdd() {
    setForm({ ...EMPTY_WEEK, weekNumber: String(weeks.length + 1) });
    setUploadMode('url');
    setWeekUploadError('');
    setEditingId(null); setShowForm(true); setMessage(''); clearSectionMessages();
    setImportMessage('');
  }

  function startEdit(week) {
    setForm({
      title: week.title, description: week.description, weekNumber: String(week.weekNumber),
      weekTitle: week.weekTitle || '',
      youtubeUrl: week.youtubeUrl || '',
      qaLink: week.qaLink || '',
      transcript: week.transcript || '',
      textContent: week.textContent || '',
      category: week.category || 'module',
      storagePath: week.storagePath || '',
      storageProvider: week.storageProvider || '',
      quiz: week.quiz || { questions: [] },
      resources: week.resources || [],
      docs: week.docs || [],
      assignments: week.assignments || [],
      liveRecordedSessions: week.liveRecordedSessions || [],
      calendarEvents: week.calendarEvents || [],
    });
    setUploadMode(week.storageProvider === 'supabase' ? 'file' : 'url');
    setWeekUploadError('');
    setEditingId(week.weekId); setShowForm(true); setMessage(''); clearSectionMessages();
    setImportMessage('');
  }

  function handleImport() {
    if (!importWeekId) {
      setImportMessage('❌ Please select a week to import from.');
      return;
    }
    const sourceWeek = importWeeks.find(w => w.weekId === importWeekId);
    if (!sourceWeek) {
      setImportMessage('❌ Selected week not found.');
      return;
    }

    const updates = {};
    const importedItemsList = [];

    if (importOptions.video) {
      if (sourceWeek.youtubeUrl) updates.youtubeUrl = sourceWeek.youtubeUrl;
      if (sourceWeek.url) updates.url = sourceWeek.url;
      if (sourceWeek.textContent) updates.textContent = sourceWeek.textContent;
      if (sourceWeek.storagePath) updates.storagePath = sourceWeek.storagePath;
      if (sourceWeek.storageProvider) updates.storageProvider = sourceWeek.storageProvider;
      if (sourceWeek.youtubeUrl || sourceWeek.url || sourceWeek.textContent || sourceWeek.storagePath) {
        importedItemsList.push('Video / Content URL');
      }
    }

    if (importOptions.quiz && sourceWeek.quiz?.questions) {
      updates.quiz = {
        questions: sourceWeek.quiz.questions.map((q) => ({
          ...q,
          id: makeClientId('q'),
        })),
      };
      importedItemsList.push('Quiz');
    }
    if (importOptions.docs && sourceWeek.docs) {
      updates.docs = sourceWeek.docs.map((d) => ({
        ...d,
        id: makeClientId('doc'),
      }));
      importedItemsList.push('Reference Documents');
    }
    if (importOptions.resources && sourceWeek.resources) {
      updates.resources = sourceWeek.resources.map((r) => ({
        ...r,
        id: makeClientId('r'),
      }));
      importedItemsList.push('Resources');
    }
    if (importOptions.assignments && sourceWeek.assignments) {
      updates.assignments = sourceWeek.assignments.map((a) => ({
        ...a,
        id: makeClientId('assignment'),
      }));
      importedItemsList.push('Assignments');
    }
    if (importOptions.transcript && sourceWeek.transcript) {
      updates.transcript = sourceWeek.transcript;
      importedItemsList.push('Transcript');
    }

    if (importedItemsList.length === 0) {
      setImportMessage('⚠️ No sections were selected for import.');
      return;
    }

    setForm((prev) => ({
      ...prev,
      ...updates,
    }));

    setImportMessage(`✓ Imported ${importedItemsList.join(', ')} from ${
      importCoursesList.find((c) => c.courseId === importCourseId)?.name || importCourseId
    } - ${sourceWeek.title || 'Untitled'}. Make sure to click save on each section below.`);
  }

  async function handleSaveBasicInfo(e) {
    e.preventDefault();
    setSavingSection('basic'); setSectionMsg('basic', '');
    try {
      const payload = {
        title: form.title,
        description: form.description,
        weekTitle: form.weekTitle,
        weekNumber: parseFloat(form.weekNumber),
        youtubeUrl: form.youtubeUrl,
        qaLink: form.qaLink,
        transcript: form.transcript,
        textContent: form.textContent,
        category: form.category || 'module',
        storagePath: form.storagePath || '',
        storageProvider: form.storageProvider || '',
      };
      if (editingId) {
        await adminUpdateWeek(courseId, editingId, payload);
        setSectionMsg('basic', '✓ Basic info saved');
      } else {
        const result = await adminCreateWeek(courseId, payload);
        const newWeekId = result?.data?.week?.weekId;
        if (newWeekId) setEditingId(newWeekId);
        setSectionMsg('basic', '✓ Week created — you can now save other sections');
      }
      load();
    } catch (err) { setSectionMsg('basic', err.response?.data?.message || 'Save failed.'); }
    finally { setSavingSection(''); }
  }

  async function handleSaveSection(sectionKey, payload) {
    setSavingSection(sectionKey); setSectionMsg(sectionKey, '');
    try {
      let targetWeekId = editingId;
      let createdWeek = null;

      if (!targetWeekId) {
        const draftPayload = {
          ...buildDraftBasicPayload(form),
          ...payload,
        };
        const createResult = await adminCreateWeek(courseId, draftPayload);
        createdWeek = createResult?.data?.week || null;
        targetWeekId = createdWeek?.weekId || null;

        if (!targetWeekId) {
          throw new Error('Failed to create a draft week.');
        }

        setEditingId(targetWeekId);
        setSectionMsg('basic', '✓ Draft week created');
        setForm((prev) => ({
          ...prev,
          weekNumber: prev.weekNumber || String(createdWeek.weekNumber || ''),
          title: prev.title || createdWeek.title || '',
          description: prev.description || createdWeek.description || '',
          youtubeUrl: prev.youtubeUrl || createdWeek.youtubeUrl || '',
          qaLink: prev.qaLink || createdWeek.qaLink || '',
        }));
      } else {
        await adminUpdateWeek(courseId, targetWeekId, payload);
      }

      setSectionMsg(sectionKey, createdWeek ? '✓ Saved and created week' : '✓ Saved');
      load();
    } catch (err) { setSectionMsg(sectionKey, err.response?.data?.message || 'Save failed.'); }
    finally { setSavingSection(''); }
  }

  async function handleToggleVisible(week) {
    try { await adminUpdateWeek(courseId, week.weekId, { visible: !week.visible }); load(); }
    catch { setMessage('Failed to update visibility.'); }
  }

  async function handleDelete(weekId) {
    if (!window.confirm('Delete this week? This cannot be undone.')) return;
    try { await adminDeleteWeek(courseId, weekId); load(); }
    catch { setMessage('Delete failed.'); }
  }

  function addQuestion() {
    const q = { ...EMPTY_Q, id: `q${Date.now()}` };
    setForm((f) => ({ ...f, quiz: { questions: [...f.quiz.questions, q] } }));
  }

  function updateQuestion(idx, field, value) {
    setForm((f) => {
      const qs = [...f.quiz.questions];
      qs[idx] = { ...qs[idx], [field]: value };
      return { ...f, quiz: { questions: qs } };
    });
  }

  function updateOption(qIdx, oIdx, value) {
    setForm((f) => {
      const qs = [...f.quiz.questions];
      const opts = [...qs[qIdx].options]; opts[oIdx] = value;
      qs[qIdx] = { ...qs[qIdx], options: opts };
      return { ...f, quiz: { questions: qs } };
    });
  }

  function removeQuestion(idx) {
    setForm((f) => ({ ...f, quiz: { questions: f.quiz.questions.filter((_, i) => i !== idx) } }));
  }

  function addResource() {
    const r = { ...EMPTY_RESOURCE, id: `r${Date.now()}` };
    setForm((f) => ({ ...f, resources: [...(f.resources || []), r] }));
  }

  function updateResource(idx, field, value) {
    setForm((f) => {
      const resList = [...(f.resources || [])];
      resList[idx] = { ...resList[idx], [field]: value };
      return { ...f, resources: resList };
    });
  }

  function removeResource(idx) {
    setForm((f) => ({ ...f, resources: (f.resources || []).filter((_, i) => i !== idx) }));
  }

  function addDoc() {
    const d = { ...EMPTY_DOC, id: `doc${Date.now()}` };
    setForm((f) => ({ ...f, docs: [...(f.docs || []), d] }));
  }

  function updateDoc(idx, field, value) {
    setForm((f) => {
      const docs = [...(f.docs || [])];
      docs[idx] = { ...docs[idx], [field]: value };
      return { ...f, docs };
    });
  }

  function removeDoc(idx) {
    setForm((f) => ({ ...f, docs: (f.docs || []).filter((_, i) => i !== idx) }));
  }

  function addAssignment() {
    setForm((f) => ({
      ...f,
      assignments: [
        ...(f.assignments || []),
        {
          ...EMPTY_ASSIGNMENT,
          id: makeClientId('assignment'),
          title: `Assignment ${(f.assignments || []).length + 1}`,
        },
      ],
    }));
  }

  function updateAssignment(idx, field, value) {
    setForm((f) => {
      const assignments = [...(f.assignments || [])];
      assignments[idx] = { ...assignments[idx], [field]: value };
      return { ...f, assignments };
    });
  }

  function removeAssignment(idx) {
    setForm((f) => ({ ...f, assignments: (f.assignments || []).filter((_, i) => i !== idx) }));
  }

  function addRecordedSession() {
    const session = { ...EMPTY_RECORDED_SESSION, id: `rec${Date.now()}` };
    setForm((f) => ({ ...f, liveRecordedSessions: [...(f.liveRecordedSessions || []), session] }));
  }

  function updateRecordedSession(idx, field, value) {
    setForm((f) => {
      const sessions = [...(f.liveRecordedSessions || [])];
      sessions[idx] = { ...sessions[idx], [field]: value };
      return { ...f, liveRecordedSessions: sessions };
    });
  }

  function removeRecordedSession(idx) {
    setForm((f) => ({ ...f, liveRecordedSessions: (f.liveRecordedSessions || []).filter((_, i) => i !== idx) }));
  }

  function addCalendarEvent() {
    const event = { ...EMPTY_CALENDAR_EVENT, id: `cal${Date.now()}` };
    setForm((f) => ({ ...f, calendarEvents: [...(f.calendarEvents || []), event] }));
  }

  function updateCalendarEvent(idx, field, value) {
    setForm((f) => {
      const events = [...(f.calendarEvents || [])];
      events[idx] = { ...events[idx], [field]: value };
      return { ...f, calendarEvents: events };
    });
  }

  function removeCalendarEvent(idx) {
    setForm((f) => ({ ...f, calendarEvents: (f.calendarEvents || []).filter((_, i) => i !== idx) }));
  }

  return (
    <div>
      {message && <p style={s.message}>{message}</p>}
      <div style={{ marginBottom: '1rem' }}>
        <button style={s.btn} onClick={startAdd}>+ Add Week</button>
      </div>

      {showForm && (
        <div style={s.card}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
            <div style={s.cardTitle}>{editingId ? 'Edit Week' : 'New Week'}</div>
            <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={() => setShowForm(false)}>✕ Close</button>
          </div>

          {/* ── Import Panel ────────────────────────────────────────────── */}
          <div style={{
            background: 'linear-gradient(135deg, hsl(210, 100%, 98%) 0%, hsl(210, 100%, 96%) 100%)',
            border: '1px solid hsl(210, 100%, 85%)',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', color: 'hsl(210, 100%, 25%)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span>📥</span> Import Quiz & Documents from Another Cohort
            </div>
            
            <div className="admin-grid2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ ...s.label, color: 'hsl(210, 100%, 20%)' }}>Source Batch</label>
                <select
                  value={importCourseId}
                  onChange={(e) => setImportCourseId(e.target.value)}
                  style={{ ...s.input, marginBottom: 0 }}
                >
                  {importCoursesList.map(c => (
                    <option key={c.courseId} value={c.courseId}>{c.name || c.courseId}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ ...s.label, color: 'hsl(210, 100%, 20%)' }}>Source Week</label>
                {importWeeksLoading ? (
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', padding: '0.6rem 0' }}>Loading weeks...</div>
                ) : importWeeks.length === 0 ? (
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', padding: '0.6rem 0' }}>No weeks found in source batch.</div>
                ) : (
                  <select
                    value={importWeekId}
                    onChange={(e) => setImportWeekId(e.target.value)}
                    style={{ ...s.input, marginBottom: 0 }}
                  >
                    {importWeeks.map(w => (
                      <option key={w.weekId} value={w.weekId}>W{w.weekNumber}: {w.title}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {importWeeks.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ ...s.label, color: 'hsl(210, 100%, 20%)', marginBottom: '0.5rem' }}>Items to Import</label>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.video} onChange={(e) => setImportOptions({ ...importOptions, video: e.target.checked })} />
                    Video / Content URL
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.quiz} onChange={(e) => setImportOptions({ ...importOptions, quiz: e.target.checked })} />
                    Quiz Questions ({importWeeks.find(w => w.weekId === importWeekId)?.quiz?.questions?.length || 0})
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.docs} onChange={(e) => setImportOptions({ ...importOptions, docs: e.target.checked })} />
                    Reference Docs ({importWeeks.find(w => w.weekId === importWeekId)?.docs?.length || 0})
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.resources} onChange={(e) => setImportOptions({ ...importOptions, resources: e.target.checked })} />
                    Resources ({importWeeks.find(w => w.weekId === importWeekId)?.resources?.length || 0})
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.assignments} onChange={(e) => setImportOptions({ ...importOptions, assignments: e.target.checked })} />
                    Assignments ({importWeeks.find(w => w.weekId === importWeekId)?.assignments?.length || 0})
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', cursor: 'pointer' }}>
                    <input type="checkbox" checked={importOptions.transcript} onChange={(e) => setImportOptions({ ...importOptions, transcript: e.target.checked })} />
                    Transcript
                  </label>
                </div>
              </div>
            )}

            <button
              type="button"
              style={{ ...s.btn, background: 'hsl(210, 100%, 35%)', color: '#fff' }}
              onClick={handleImport}
              disabled={importWeeks.length === 0 || importWeeksLoading}
            >
              📥 Import Selected Content
            </button>

            {importMessage && (
              <div style={{
                marginTop: '0.75rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: importMessage.startsWith('✓') ? 'var(--success-fg, #15803d)' : 'var(--destructive, #dc2626)',
                background: importMessage.startsWith('✓') ? 'var(--success-light)' : 'hsl(0, 84%, 96%)',
                border: `1px solid ${importMessage.startsWith('✓') ? 'var(--success)' : 'var(--destructive)'}`,
                padding: '0.6rem 0.85rem',
                borderRadius: '8px'
              }}>
                {importMessage}
              </div>
            )}
          </div>

          {/* ── Basic Info ──────────────────────────────────────────────── */}
          <form onSubmit={handleSaveBasicInfo}>
            <div style={s.grid2} className="admin-grid2">
              <div>
                <label style={s.label}>Module / Order Number</label>
                <input style={s.input} type="number" min="0" step="any"
                  value={form.weekNumber} onChange={(e) => setForm({ ...form, weekNumber: e.target.value })} required />
              </div>
              <div>
                <label style={s.label}>Content Category</label>
                <select
                  style={s.input}
                  value={form.category || 'module'}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="module">Standard Week Course (Module)</option>
                  <option value="live">Live Session / Global Recording</option>
                </select>
              </div>
            </div>

            <label style={s.label}>Video Content Source</label>
            <div style={toggleContainerStyle}>
              <button type="button" style={toggleButtonStyle(uploadMode === 'file')} onClick={() => setUploadMode('file')}>📁 Upload Video File</button>
              <button type="button" style={toggleButtonStyle(uploadMode === 'url')} onClick={() => setUploadMode('url')}>🔗 Video URL</button>
            </div>

            {uploadMode === 'url' ? (
              <div>
                <label style={s.label}>Video URL / YouTube URL</label>
                <input style={s.input} type="url" placeholder="https://youtu.be/... or zoom link"
                  value={form.youtubeUrl} onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value, storagePath: '', storageProvider: '' })} />
              </div>
            ) : (
              <div style={{ marginBottom: '1rem' }}>
                {weekUploading ? (
                  <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: '12px', background: 'var(--background)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.775rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '0.5rem' }}>
                      <span>Uploading video...</span>
                      <span>{weekUploadProgress}%</span>
                    </div>
                    <div style={{ height: '8px', background: 'hsl(195, 83%, 94%)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${weekUploadProgress}%`, background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.1s linear' }} />
                    </div>
                  </div>
                ) : form.storagePath ? (
                  <div style={{ padding: '0.85rem 1rem', border: '1px solid hsl(142, 72%, 80%)', borderRadius: '12px', background: 'hsl(142, 72%, 97%)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                      <span style={{ fontSize: '1.2rem' }}>✅</span>
                      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                        <span style={{ fontSize: '0.775rem', fontWeight: 700, color: 'hsl(142, 72%, 20%)', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {getFileName(form.storagePath)}
                        </span>
                        <span style={{ fontSize: '0.675rem', color: 'hsl(142, 72%, 30%)' }}>Saved to Supabase Storage</span>
                      </div>
                    </div>
                    <button type="button" style={{ ...s.btn, padding: '0.2rem 0.5rem', fontSize: '0.675rem', borderRadius: '6px', minWidth: 'fit-content' }} onClick={() => weekFileInputRef.current?.click()}>Replace</button>
                  </div>
                ) : (
                  <div style={dropZoneStyle} onDragOver={handleDragOver} onDrop={handleDrop} onClick={() => weekFileInputRef.current?.click()}>
                    <span style={{ fontSize: '1.5rem' }}>☁️</span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>Click to browse or drag video here</span>
                    <span style={{ fontSize: '0.625rem', color: 'var(--muted-foreground)' }}>Supports MP4, WebM, MOV</span>
                  </div>
                )}
                
                <input ref={weekFileInputRef} type="file" accept="video/*" style={{ display: 'none' }} onChange={handleWeekFileChange} />
                {weekUploadError && <p style={{ color: 'var(--destructive)', fontSize: '0.7rem', marginTop: '0.4rem', fontWeight: 600 }}>⚠️ {weekUploadError}</p>}
              </div>
            )}
            <label style={s.label}>Week Title / Module Title (Optional)</label>
            <input style={s.input} type="text" placeholder="e.g. Product Foundations (displayed next to 'Week 1')"
              value={form.weekTitle || ''} onChange={(e) => setForm({ ...form, weekTitle: e.target.value })} />

            <label style={s.label}>Lesson Title</label>
            <input style={s.input} type="text" placeholder="e.g. Introduction to Product Management"
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <label style={s.label}>Description</label>
            <textarea style={s.textarea} placeholder="Short description shown on dashboard"
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

            <label style={s.label}>Transcript (Shown in Transcript tab)</label>
            <textarea style={s.textarea} placeholder="Full lecture transcript / notes..."
              value={form.transcript} onChange={(e) => setForm({ ...form, transcript: e.target.value })} />

            <label style={s.label}>Article / Document Content (Used if no YouTube URL is provided)</label>
            <textarea style={{ ...s.textarea, minHeight: '180px' }} placeholder="Write rich text / reading document content here..."
              value={form.textContent || ''} onChange={(e) => setForm({ ...form, textContent: e.target.value })} />

            <label style={s.label}>Q&amp;A / Calendly Link</label>
            <input style={s.input} type="url" placeholder="https://calendly.com/..."
              value={form.qaLink} onChange={(e) => setForm({ ...form, qaLink: e.target.value })} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
              <button style={s.btn} type="submit" disabled={savingSection === 'basic'}>
                {savingSection === 'basic' ? 'Saving…' : editingId ? 'Save Basic Info' : 'Create Week'}
              </button>
              {sectionMessages.basic && (
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: sectionMessages.basic.startsWith('✓') ? 'var(--success-fg, #15803d)' : 'var(--destructive, #dc2626)' }}>{sectionMessages.basic}</span>
              )}
            </div>
          </form>

          {/* ── Calendar Events ─────────────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Calendar Events</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addCalendarEvent}>+ Calendar Event</button>
            </div>
            {(form.calendarEvents || []).map((event, ci) => (
              <div key={event.id || ci} style={s.qPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Event {ci + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.72rem' }} onClick={() => removeCalendarEvent(ci)}>Remove</button>
                </div>

                <div style={s.grid2} className="admin-grid2">
                  <div>
                    <label style={s.label}>Event Type</label>
                    <input
                      style={s.input}
                      type="text"
                      placeholder="e.g. Recorded Video Upload"
                      value={event.kind}
                      onChange={(e) => updateCalendarEvent(ci, 'kind', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={s.label}>Title</label>
                    <input
                      style={s.input}
                      type="text"
                      placeholder="e.g. Product Strategy"
                      value={event.title}
                      onChange={(e) => updateCalendarEvent(ci, 'title', e.target.value)}
                    />
                  </div>
                </div>

                <div style={s.grid2} className="admin-grid2">
                  <div>
                    <label style={s.label}>Start Date</label>
                    <input
                      style={s.input}
                      type="date"
                      value={event.startDate}
                      onChange={(e) => updateCalendarEvent(ci, 'startDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={s.label}>End Date (Optional)</label>
                    <input
                      style={s.input}
                      type="date"
                      value={event.endDate}
                      onChange={(e) => updateCalendarEvent(ci, 'endDate', e.target.value)}
                    />
                  </div>
                </div>

                <label style={s.label}>Description</label>
                <textarea
                  style={s.textarea}
                  placeholder="Short description shown in the student calendar"
                  value={event.description}
                  onChange={(e) => updateCalendarEvent(ci, 'description', e.target.value)}
                />
              </div>
            ))}
            <SectionSaveButton
              label="Save Calendar Events"
              saving={savingSection === 'calendarEvents'}
              onClick={() => handleSaveSection('calendarEvents', { calendarEvents: form.calendarEvents || [] })}
              message={sectionMessages.calendarEvents}
            />
          </div>

          {/* ── Resources ───────────────────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.25rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Resources (Links, PDFs, etc.)</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addResource}>+ Resource</button>
            </div>
            {(form.resources || []).map((r, ri) => (
              <div key={r.id || ri} style={s.qPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Resource {ri + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.72rem' }} onClick={() => removeResource(ri)}>Remove</button>
                </div>
                <div style={s.grid2} className="admin-grid2">
                  <div>
                    <label style={s.label}>Title</label>
                    <input style={s.input} type="text" placeholder="e.g. Week 1 Slides"
                      value={r.title} onChange={(e) => updateResource(ri, 'title', e.target.value)} />
                  </div>
                  <div>
                    <label style={s.label}>URL (Link)</label>
                    <input style={s.input} type="url" placeholder="https://..."
                      value={r.url} onChange={(e) => updateResource(ri, 'url', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
            <SectionSaveButton
              label="Save Resources"
              saving={savingSection === 'resources'}
              onClick={() => handleSaveSection('resources', { resources: form.resources || [] })}
              message={sectionMessages.resources}
            />
          </div>

          {/* ── Reference Documents ─────────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '0.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Reference Documents</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addDoc}>+ Document</button>
            </div>
            {(form.docs || []).map((doc, di) => (
              <div key={doc.id || di} className="admin-doc-row" style={{ ...s.qPanel, display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.5rem', alignItems: 'end' }}>
                <div>
                  <label style={s.label}>Label</label>
                  <input style={{ ...s.input, marginBottom: 0 }} type="text" placeholder="e.g. Week 1 Slides"
                    value={doc.label} onChange={(e) => updateDoc(di, 'label', e.target.value)} />
                </div>
                <div>
                  <label style={s.label}>Drive URL</label>
                  <input style={{ ...s.input, marginBottom: 0 }} type="url" placeholder="https://drive.google.com/..."
                    value={doc.url} onChange={(e) => updateDoc(di, 'url', e.target.value)} />
                </div>
                <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.3rem 0.5rem', fontSize: '0.72rem', marginBottom: 0 }}
                  onClick={() => removeDoc(di)}>✕</button>
              </div>
            ))}
            <SectionSaveButton
              label="Save Documents"
              saving={savingSection === 'docs'}
              onClick={() => handleSaveSection('docs', { docs: form.docs || [] })}
              message={sectionMessages.docs}
            />
          </div>

          {/* ── Assignments ─────────────────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Assignments</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addAssignment}>+ Assignment</button>
            </div>
            {(form.assignments || []).map((assignment, ai) => (
              <div key={assignment.id || ai} style={s.qPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Assignment {ai + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.72rem' }} onClick={() => removeAssignment(ai)}>Remove</button>
                </div>
                <label style={s.label}>Title</label>
                <input
                  style={s.input}
                  type="text"
                  placeholder={`Assignment ${ai + 1}`}
                  value={assignment.title}
                  onChange={(e) => updateAssignment(ai, 'title', e.target.value)}
                />
                <label style={s.label}>Instructions</label>
                <textarea
                  style={s.textarea}
                  placeholder="Tell students what to upload for this assignment."
                  value={assignment.description}
                  onChange={(e) => updateAssignment(ai, 'description', e.target.value)}
                />
                <label style={s.label}>Solution Explanation (Optional)</label>
                <textarea
                  style={{ ...s.textarea, minHeight: '80px' }}
                  placeholder="Explain the correct solution or reference points..."
                  value={assignment.solution || ''}
                  onChange={(e) => updateAssignment(ai, 'solution', e.target.value)}
                />
                <label style={s.label}>Solution Document URL (Optional)</label>
                <input
                  style={s.input}
                  type="text"
                  placeholder="https://example.com/solution-doc.pdf"
                  value={assignment.solutionUrl || ''}
                  onChange={(e) => updateAssignment(ai, 'solutionUrl', e.target.value)}
                />
              </div>
            ))}
            <SectionSaveButton
              label="Save Assignments"
              saving={savingSection === 'assignments'}
              onClick={() => handleSaveSection('assignments', { assignments: normalizeAssignments(form.assignments || []) })}
              message={sectionMessages.assignments}
            />
          </div>

          {/* ── Live Recorded Sessions ──────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Live Recorded Sessions</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addRecordedSession}>+ Recorded Session</button>
            </div>
            {(form.liveRecordedSessions || []).map((session, si) => (
              <div key={session.id || si} style={s.qPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Recording {si + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.72rem' }} onClick={() => removeRecordedSession(si)}>Remove</button>
                </div>
                <label style={s.label}>Title</label>
                <input
                  style={s.input}
                  type="text"
                  placeholder="e.g. Week 1 Live Session Recording"
                  value={session.title}
                  onChange={(e) => updateRecordedSession(si, 'title', e.target.value)}
                />
                <label style={s.label}>Description</label>
                <textarea
                  style={s.textarea}
                  placeholder="Short description shown in the student dashboard"
                  value={session.description}
                  onChange={(e) => updateRecordedSession(si, 'description', e.target.value)}
                />
                <label style={s.label}>Recording URL</label>
                <input
                  style={s.input}
                  type="url"
                  placeholder="https://..."
                  value={session.url}
                  onChange={(e) => updateRecordedSession(si, 'url', e.target.value)}
                />
              </div>
            ))}
            <SectionSaveButton
              label="Save Recorded Sessions"
              saving={savingSection === 'liveRecordedSessions'}
              onClick={() => handleSaveSection('liveRecordedSessions', { liveRecordedSessions: form.liveRecordedSessions || [] })}
              message={sectionMessages.liveRecordedSessions}
            />
          </div>

          {/* ── Quiz ────────────────────────────────────────────────────── */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>Quiz Questions</span>
              <button type="button" style={{ ...s.btn, ...s.btnSecondary }} onClick={addQuestion}>+ Question</button>
            </div>
            {form.quiz.questions.map((q, qi) => (
              <div key={q.id || qi} style={s.qPanel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Q{qi + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.72rem' }} onClick={() => removeQuestion(qi)}>Remove</button>
                </div>
                <label style={s.label}>Question text</label>
                <input style={s.input} type="text"
                  value={q.text} onChange={(e) => updateQuestion(qi, 'text', e.target.value)} placeholder="What is...?" />
                <div style={s.grid2} className="admin-grid2">
                  {q.options.map((opt, oi) => (
                    <div key={oi}>
                      <label style={s.label}>Option {String.fromCharCode(65 + oi)}</label>
                      <input style={s.input} type="text" value={opt}
                        onChange={(e) => updateOption(qi, oi, e.target.value)} />
                    </div>
                  ))}
                </div>
                <div style={s.grid2} className="admin-grid2">
                  <div>
                    <label style={s.label}>Correct (0=A 1=B 2=C 3=D)</label>
                    <input style={s.input} type="number" min="0" max="3"
                      value={q.correctIndex} onChange={(e) => updateQuestion(qi, 'correctIndex', parseInt(e.target.value, 10))} />
                  </div>
                  <div>
                    <label style={s.label}>Explanation</label>
                    <input style={s.input} type="text" value={q.explanation}
                      onChange={(e) => updateQuestion(qi, 'explanation', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
            <SectionSaveButton
              label="Save Quiz"
              saving={savingSection === 'quiz'}
              onClick={() => handleSaveSection('quiz', { quiz: form.quiz })}
              message={sectionMessages.quiz}
            />
          </div>
        </div >
      )
      }

      <div style={s.card}>
        <div style={s.cardTitle}>All Weeks</div>
        {loading ? <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p>
          : weeks.length === 0 ? <p style={{ color: 'var(--muted-foreground)' }}>No weeks yet.</p>
            : (
              <div className="responsive-table-container">
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>#</th>
                      <th style={s.th}>Title</th>
                      <th style={s.th}>Category</th>
                      <th style={s.th}>Calendar</th>
                      <th style={s.th}>Assignments</th>
                      <th style={s.th}>Questions</th>
                      <th style={s.th}>Status</th>
                      <th style={s.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {weeks.map((w) => (
                      <tr key={w.weekId}>
                        <td style={s.td}>{w.weekNumber}</td>
                        <td style={s.td}>{w.title}</td>
                        <td style={s.td}>
                          <span style={{
                            ...s.badge,
                            background: w.category === 'live' ? 'rgba(0, 111, 143, 0.08)' : 'rgba(15, 40, 80, 0.05)',
                            color: w.category === 'live' ? 'var(--primary)' : 'var(--muted-foreground)',
                            border: w.category === 'live' ? '1px solid rgba(0, 111, 143, 0.15)' : '1px solid rgba(15, 40, 80, 0.08)',
                          }}>
                            {w.category === 'live' ? 'Live Session' : 'Module'}
                          </span>
                        </td>
                        <td style={s.td}>{w.calendarEvents?.length || 0}</td>
                        <td style={s.td}>{w.assignments?.length || 0}</td>
                        <td style={s.td}>{w.quiz?.questions?.length || 0}</td>
                        <td style={s.td}>
                          <span style={{ ...s.badge, ...(w.visible ? s.badgeSuccess : s.badgeMuted) }}>
                            {w.visible ? 'Released' : 'Hidden'}
                          </span>
                        </td>
                        <td style={s.td}>
                          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                            <button style={{ ...s.btn, padding: '0.3rem 0.65rem', fontSize: '0.75rem' }} onClick={() => startEdit(w)}>Edit</button>
                            <button style={{ ...s.btn, ...(w.visible ? s.btnSecondary : s.btnSuccess), padding: '0.3rem 0.65rem', fontSize: '0.75rem' }} onClick={() => handleToggleVisible(w)}>
                              {w.visible ? 'Hide' : 'Release'}
                            </button>
                            <button style={{ ...s.btn, ...s.btnDanger, padding: '0.3rem 0.65rem', fontSize: '0.75rem' }} onClick={() => handleDelete(w.weekId)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// ────────────────────────────────────────────────────────────────────────────────
// Supplemental Content Tab
// ────────────────────────────────────────────────────────────────────────────────


function SupplementalContentTab({ courseId, subSection = 'all' }) {
  const [data, setData] = useState({ assignments: [], liveRecordedSessions: [], calendarEvents: [], resources: [] });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeSubTab, setActiveSubTab] = useState(subSection || 'all');

  useEffect(() => {
    if (subSection) setActiveSubTab(subSection);
  }, [subSection]);

  useEffect(() => { load(); }, [courseId]);

  async function load() {
    setLoading(true);
    try {
      const { data: resData } = await adminGetWeeks(courseId);
      setData(normalizeSupplementalContent(resData.supplementalContent));
    } catch {
      setMessage('Failed to load supplemental content.');
    } finally {
      setLoading(false);
    }
  }

  function normalizeSupplementalContent(raw) {
    return {
      assignments: Array.isArray(raw?.assignments) ? raw.assignments : [],
      liveRecordedSessions: Array.isArray(raw?.liveRecordedSessions) ? raw.liveRecordedSessions : [],
      calendarEvents: Array.isArray(raw?.calendarEvents) ? raw.calendarEvents : [],
      resources: Array.isArray(raw?.resources) ? raw.resources : [],
    };
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true); setMessage('');
    try {
      await adminUpdateSupplementalContent(courseId, data);
      setMessage('Supplemental content saved successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  // Helpers
  const addItem = (key, empty) => setData(d => ({ ...d, [key]: [...d[key], { ...empty, id: makeClientId(key === 'liveRecordedSessions' ? 'rec' : key.slice(0, 3)) }] }));
  const updateItem = (key, idx, field, val) => setData(d => {
    const list = [...d[key]];
    list[idx] = { ...list[idx], [field]: val };
    return { ...d, [key]: list };
  });
  const removeItem = (key, idx) => setData(d => ({ ...d, [key]: d[key].filter((_, i) => i !== idx) }));

  const addResourceDoc = (resIdx) => {
    setData(d => {
      const list = [...d.resources];
      const docs = [...(list[resIdx].docs || [])];
      docs.push({ ...EMPTY_RESOURCE_DOC, id: makeClientId('doc') });
      list[resIdx] = { ...list[resIdx], docs };
      return { ...d, resources: list };
    });
  };

  const updateResourceDoc = (resIdx, docIdx, field, val) => {
    setData(d => {
      const list = [...d.resources];
      const docs = [...(list[resIdx].docs || [])];
      docs[docIdx] = { ...docs[docIdx], [field]: val };
      list[resIdx] = { ...list[resIdx], docs };
      return { ...d, resources: list };
    });
  };

  const removeResourceDoc = (resIdx, docIdx) => {
    setData(d => {
      const list = [...d.resources];
      const docs = (list[resIdx].docs || []).filter((_, i) => i !== docIdx);
      list[resIdx] = { ...list[resIdx], docs };
      return { ...d, resources: list };
    });
  };

  if (loading) return <p style={{ color: 'var(--muted-foreground)', padding: '2rem 0', textAlign: 'center' }}>Loading supplemental content assets...</p>;

  return (
    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Intro Banner Card */}
      <div style={{
        background: 'linear-gradient(135deg, hsl(195, 83%, 98%) 0%, hsl(195, 83%, 95%) 100%)',
        border: '1px dashed rgba(195, 83%, 38%, 0.3)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>📚</span> Course Supplemental Assets
        </div>
        <div style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          Customize and publish course-wide assets including assignments and resources. Changes here are immediately reflected on the student dashboards.
        </div>
      </div>

      {/* Sub-tab Navigation Bar */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        {[
          { id: 'all', label: 'All Content', icon: '📋' },
          { id: 'assignments', label: 'Assignments Page', icon: '📝' },
          { id: 'resources', label: 'Resources & Docs Page', icon: '📂' },
        ].map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setActiveSubTab(st.id)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: activeSubTab === st.id ? '1.5px solid hsl(198, 93%, 45%)' : '1px solid var(--border)',
              background: activeSubTab === st.id ? 'hsl(198, 93%, 95%)' : 'var(--card)',
              color: activeSubTab === st.id ? 'hsl(198, 93%, 35%)' : 'var(--muted-foreground)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'all 0.15s ease',
            }}
          >
            <span>{st.icon}</span>
            <span>{st.label}</span>
          </button>
        ))}
      </div>

      {message && (
        <div style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          background: message.includes('failed') || message.includes('Failed') ? 'hsl(0, 84%, 96%)' : 'var(--success-light)',
          color: message.includes('failed') || message.includes('Failed') ? 'var(--destructive)' : 'var(--success)',
          border: `1px solid ${message.includes('failed') || message.includes('Failed') ? 'var(--destructive)' : 'var(--success)'}`,
          fontWeight: 600,
          fontSize: '0.875rem'
        }}>
          {message}
        </div>
      )}

      {/* Global Course Assignments Section */}
      {(activeSubTab === 'all' || activeSubTab === 'assignments') && (
        <div style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ ...s.cardTitle, marginBottom: '0.2rem' }}>📝 Global Course Assignments</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Create capstone assignments or course-wide submissions that all students must submit.</div>
          </div>
          <button type="button" style={s.btn} onClick={() => addItem('assignments', EMPTY_ASSIGNMENT)}>+ Add Assignment</button>
        </div>

        {data.assignments.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', border: '1.5px dashed var(--border)', borderRadius: '12px', background: 'var(--background)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>📝</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>No global assignments added yet.</span>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {data.assignments.map((asgn, i) => (
              <div key={asgn.id || i} style={{ ...s.qPanel, border: '1px solid var(--border)', background: '#fff', boxShadow: 'var(--shadow-sm)', padding: '1.25rem', borderRadius: '12px', marginBottom: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.55rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--primary)' }}>Assignment #{i + 1}</span>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.25rem 0.55rem', fontSize: '0.725rem', borderRadius: '6px' }} onClick={() => removeItem('assignments', i)}>✕ Remove</button>
                </div>
                <label style={s.label}>Assignment Title</label>
                <input style={s.input} placeholder="e.g. Capstone Project: PRD Draft" value={asgn.title} onChange={e => updateItem('assignments', i, 'title', e.target.value)} />
                <label style={s.label}>Instructions & Description</label>
                <textarea style={{ ...s.textarea, minHeight: '100px' }} placeholder="Provide detailed instructions and grading criteria..." value={asgn.description} onChange={e => updateItem('assignments', i, 'description', e.target.value)} />
                <label style={s.label}>Solution Explanation (Optional)</label>
                <textarea style={{ ...s.textarea, minHeight: '80px' }} placeholder="Explain the correct solution or reference points..." value={asgn.solution || ''} onChange={e => updateItem('assignments', i, 'solution', e.target.value)} />
                <label style={s.label}>Solution Document URL (Optional)</label>
                <input style={{ ...s.input, marginBottom: 0 }} placeholder="https://example.com/solution-doc.pdf" value={asgn.solutionUrl || ''} onChange={e => updateItem('assignments', i, 'solutionUrl', e.target.value)} />
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* Global Course Resources Section */}
      {(activeSubTab === 'all' || activeSubTab === 'resources') && (
        <div style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div>
              <div style={{ ...s.cardTitle, marginBottom: '0.2rem' }}>📂 Course Resources</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>Create syllabus sheets, templates, references, or general handouts that all students can access.</div>
            </div>
            <button type="button" style={s.btn} onClick={() => addItem('resources', EMPTY_GLOBAL_RESOURCE)}>+ Add Resource</button>
          </div>

          {data.resources.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem', border: '1.5px dashed var(--border)', borderRadius: '12px', background: 'var(--background)' }}>
              <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>📂</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>No resources created yet.</span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.resources.map((res, i) => (
                <div key={res.id || i} style={{ ...s.qPanel, border: '1px solid var(--border)', background: '#fff', boxShadow: 'var(--shadow-sm)', padding: '1.25rem', borderRadius: '12px', marginBottom: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.55rem' }}>
                    <span style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--primary)' }}>Resource #{i + 1}</span>
                    <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.25rem 0.55rem', fontSize: '0.725rem', borderRadius: '6px' }} onClick={() => removeItem('resources', i)}>✕ Remove Resource</button>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label style={s.label}>Resource Title</label>
                    <input style={s.input} placeholder="e.g. Course Roadmap & Syllabus" value={res.title || ''} onChange={e => updateItem('resources', i, 'title', e.target.value)} />
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <label style={s.label}>Description</label>
                    <textarea style={{ ...s.textarea, minHeight: '80px', marginBottom: 0 }} placeholder="Brief details about the resource or instructions on how to use..." value={res.description || ''} onChange={e => updateItem('resources', i, 'description', e.target.value)} />
                  </div>

                  {/* Resource Documents Sub-section */}
                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem', marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Documents & Links</span>
                      <button type="button" style={{ ...s.btn, ...s.btnSecondary, padding: '0.25rem 0.6rem', fontSize: '0.75rem', borderRadius: '6px' }} onClick={() => addResourceDoc(i)}>+ Add Doc</button>
                    </div>

                    {(res.docs || []).length === 0 ? (
                      <div style={{ fontSize: '0.775rem', color: 'var(--muted-foreground)', padding: '0.5rem', background: '#f8fafc', borderRadius: '6px', textAlign: 'center' }}>
                        No attachments added yet. Click "+ Add Doc" above to attach templates or files.
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {(res.docs || []).map((doc, di) => (
                          <div key={doc.id || di} className="admin-doc-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr auto', gap: '0.5rem', alignItems: 'end', background: '#f8fafc', padding: '0.6rem', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                            <div>
                              <label style={{ ...s.label, fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Label</label>
                              <input style={{ ...s.input, marginBottom: 0, padding: '0.35rem 0.6rem', fontSize: '0.775rem' }} placeholder="e.g. Syllabus PDF" value={doc.label || ''} onChange={e => updateResourceDoc(i, di, 'label', e.target.value)} />
                            </div>
                            <div>
                              <label style={{ ...s.label, fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>File / Drive Link</label>
                              <input type="url" style={{ ...s.input, marginBottom: 0, padding: '0.35rem 0.6rem', fontSize: '0.775rem' }} placeholder="https://..." value={doc.url || ''} onChange={e => updateResourceDoc(i, di, 'url', e.target.value)} />
                            </div>
                            <button type="button" style={{ ...s.btn, ...s.btnDanger, padding: '0.35rem 0.55rem', fontSize: '0.725rem', borderRadius: '6px', marginBottom: 0 }} onClick={() => removeResourceDoc(i, di)}>✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
        <button style={{ ...s.btn, padding: '0.85rem 2.5rem', fontSize: '0.9rem', borderRadius: '10px', boxShadow: 'var(--shadow-md)' }} type="submit" disabled={saving}>
          {saving ? 'Saving changes...' : 'Save Supplemental Content ✓'}
        </button>
      </div>
    </form>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Daily Reminders Tab
// ────────────────────────────────────────────────────────────────────────────────
function RemindersTab({ courseId }) {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { load(); }, [courseId]);

  async function load() {
    setLoading(true);
    try {
      const { data: resData } = await adminGetWeeks(courseId);
      const rawReminders = resData.supplementalContent?.reminders;
      setReminders(Array.isArray(rawReminders) ? rawReminders : []);
    } catch {
      setMessage('Failed to load reminders.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await adminUpdateSupplementalContent(courseId, { reminders });
      setMessage('Reminders saved successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  const addReminder = () => {
    setReminders(prev => [...prev, { id: 'rem-' + Date.now(), title: '', deadline: '', description: '' }]);
  };

  const updateReminder = (idx, field, val) => {
    setReminders(prev => {
      const list = [...prev];
      list[idx] = { ...list[idx], [field]: val };
      return list;
    });
  };

  const removeReminder = (idx) => {
    setReminders(prev => prev.filter((_, i) => i !== idx));
  };

  if (loading) return <p style={{ color: 'var(--muted-foreground)', padding: '2rem 0', textAlign: 'center' }}>Loading daily reminders...</p>;

  return (
    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{
        background: 'linear-gradient(135deg, hsl(195, 83%, 98%) 0%, hsl(195, 83%, 95%) 100%)',
        border: '1px dashed rgba(195, 83%, 38%, 0.3)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>⏰</span> Weekly Reminder
        </div>
        <div style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
          Set student weekly reminders and deadlines. These reminders will appear on all student dashboards.
        </div>
      </div>

      {message && (
        <div style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          background: message.includes('failed') || message.includes('Failed') ? 'hsl(0, 84%, 96%)' : 'var(--success-light)',
          color: message.includes('failed') || message.includes('Failed') ? 'var(--destructive)' : 'var(--success)',
          border: `1px solid ${message.includes('failed') || message.includes('Failed') ? 'var(--destructive)' : 'var(--success)'}`,
          fontWeight: 600,
          fontSize: '0.875rem'
        }}>
          {message}
        </div>
      )}

      <div style={s.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={s.cardTitle}>Configure Reminders</div>
          <button type="button" style={s.btn} onClick={addReminder}>+ Add Reminder</button>
        </div>

        {reminders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem', border: '1.5px dashed var(--border)', borderRadius: '12px', background: 'var(--background)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>⏰</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>No daily reminders set. Add one above!</span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {reminders.map((rem, i) => (
              <div key={rem.id || i} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#fff', border: '1px solid var(--border)', padding: '1rem', borderRadius: '12px' }}>
                <div className="admin-grid2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={s.label}>Reminder Action / Title</label>
                    <input style={{ ...s.input, marginBottom: 0 }} placeholder="e.g. Complete Quiz" value={rem.title} onChange={e => updateReminder(i, 'title', e.target.value)} />
                  </div>
                  <div>
                    <label style={s.label}>Deadline Text / Subtitle</label>
                    <input style={{ ...s.input, marginBottom: 0 }} placeholder="e.g. Deadline: 22mn 22s" value={rem.deadline} onChange={e => updateReminder(i, 'deadline', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label style={s.label}>Description (Shown on Hover)</label>
                  <textarea style={{ ...s.textarea, height: '50px', marginBottom: 0 }} placeholder="Detailed instructions/context for this reminder..." value={rem.description || ''} onChange={e => updateReminder(i, 'description', e.target.value)} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" style={{ ...s.btn, ...s.btnDanger, height: '32px', padding: '0.25rem 0.75rem', fontSize: '0.75rem', borderRadius: '6px' }} onClick={() => removeReminder(i)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{ ...s.btn, padding: '0.85rem 2.5rem', fontSize: '0.9rem', borderRadius: '10px', boxShadow: 'var(--shadow-md)' }} type="submit" disabled={saving}>
          {saving ? 'Saving changes...' : 'Save Reminders ✓'}
        </button>
      </div>
    </form>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Progress Tab
// ────────────────────────────────────────────────────────────────────────────────
function ProgressTab({ courseId }) {
  const [data,     setData]     = useState([]);
  const [students, setStudents] = useState({});   // userId → name
  const [weeks,    setWeeks]    = useState({});    // weekId → title
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  useEffect(() => { load(); }, [courseId]);
  async function load() {
    setLoading(true);
    try {
      const [progressRes, studentsRes, weeksRes] = await Promise.all([
        adminGetAllProgress(courseId),
        adminGetStudents(courseId),
        adminGetWeeks(courseId),
      ]);
      setData(progressRes.data.progress || []);

      const studentMap = {};
      for (const st of (studentsRes.data.students || [])) {
        const displayName = (st.name || st.email || st.Username) + (!st.enrolled ? ' (Staff)' : '');
        if (st.Username) studentMap[st.Username] = displayName;
        if (st.email) studentMap[st.email] = displayName;
        if (st.sub) studentMap[st.sub] = displayName;
      }
      setStudents(studentMap);

      const weekMap = {};
      for (const w of (weeksRes.data.weeks || [])) {
        weekMap[w.weekId] = `Week ${w.weekNumber} – ${w.title}`;
      }
      setWeeks(weekMap);
    }
    catch { setError('Failed to load progress data.'); }
    finally { setLoading(false); }
  }

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

  return (
    <div style={s.card}>
      <div style={s.cardTitle}>Student Progress — {courseId}</div>
      {data.length === 0 ? <p style={{ color: 'var(--muted-foreground)' }}>No progress recorded yet.</p> : (
        <div className="responsive-table-container">
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Student</th>
                <th style={s.th}>Week</th>
                <th style={s.th}>Video</th>
                <th style={s.th}>Quiz</th>
                <th style={s.th}>Attempts</th>
                <th style={s.th}>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {data.map((p, i) => (
                <tr key={i}>
                  <td style={s.td}>{students[p.userId] || p.userId?.slice(0, 8) + '…'}</td>
                  <td style={s.td}>{weeks[p.weekId] || p.weekId}</td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, ...(p.videoComplete ? s.badgeSuccess : s.badgeInfo) }}>
                      {p.videoComplete ? 'Done' : `${p.watchedSegments?.length || 0} segs`}
                    </span>
                  </td>
                  <td style={s.td}>
                    <span style={{ ...s.badge, ...(p.quizPassed ? s.badgeSuccess : p.quizScore !== null ? s.badgeWarning : s.badgeMuted) }}>
                      {p.quizPassed ? `Passed (${p.quizScore}/${p.quizTotal})` : p.quizScore !== null ? `${p.quizScore}/${p.quizTotal}` : 'Not taken'}
                    </span>
                  </td>
                  <td style={s.td}>{p.quizAttempts || 0}</td>
                  <td style={s.td}>{p.lastSeen ? new Date(p.lastSeen).toLocaleString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Submissions Nav Pills
// ────────────────────────────────────────────────────────────────────────────────
function SubmissionsNavPills({ currentTab, onSwitchTab }) {
  if (!onSwitchTab) return null;
  const items = [
    { id: 'submissions', label: 'Project Submissions', icon: '📄' },
    { id: 'gym-submissions', label: 'PM Gym Responses', icon: '💬' },
    { id: 'ai-gym-submissions', label: 'AI Gym Responses', icon: '🤖' },
    { id: 'chronicle-submissions', label: 'Live Case Simulator Responses', icon: '🎮' },
  ];
  return (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
      {items.map(it => {
        const active = currentTab === it.id;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => onSwitchTab(it.id)}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '8px',
              border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
              background: active ? 'var(--primary)' : 'var(--card)',
              color: active ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
              fontWeight: active ? 700 : 500,
              fontSize: '0.825rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: active ? '0 2px 4px rgba(0,0,0,0.08)' : 'none',
              transition: 'all 0.15s ease',
            }}
          >
            <span>{it.icon}</span>
            <span>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Submissions Tab
// ────────────────────────────────────────────────────────────────────────────────
function SubmissionsTab({ courseId, onSwitchTab }) {
  const [submissions, setSubmissions] = useState([]);
  const [students, setStudents] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { load(); }, [courseId]);

  async function load() {
    setLoading(true);
    try {
      const [subRes, stuRes] = await Promise.all([
        adminGetAllSubmissions(courseId),
        adminGetStudents(courseId)
      ]);
      setSubmissions(subRes.data.submissions || []);
      
      const studentMap = {};
      for (const st of (stuRes.data.students || [])) {
        const info = {
          name: (st.name || st.email || st.Username) + (!st.enrolled ? ' (Staff)' : ''),
          email: st.email || ''
        };
        if (st.Username) studentMap[st.Username] = info;
        if (st.email) studentMap[st.email] = info;
        if (st.sub) studentMap[st.sub] = info;
      }
      setStudents(studentMap);
    } catch {
      setError('Failed to load submissions.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = submissions.filter(sub => {
    const term = search.toLowerCase();
    const studentInfo = students[sub.userId] || {};
    const stSearchStr = `${studentInfo.name || ''} ${studentInfo.email || ''}`.toLowerCase();
    const asgnName = (sub.assignmentTitle || sub.fileName || '').toLowerCase();
    return stSearchStr.includes(term) || asgnName.includes(term);
  });

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

  return (
    <div style={s.card}>
      <SubmissionsNavPills currentTab="submissions" onSwitchTab={onSwitchTab} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={s.cardTitle}>Student Submissions — {courseId}</div>
        <input 
          style={{ ...s.input, width: '250px', marginBottom: 0 }} 
          placeholder="Search by student or assignment..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
      </div>
      
      {submissions.length === 0 ? <p style={{ color: 'var(--muted-foreground)' }}>No submissions recorded yet.</p> : (
        <div className="responsive-table-container">
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Student</th>
                <th style={s.th}>Assignment</th>
                <th style={s.th}>Week</th>
                <th style={s.th}>Submitted At</th>
                <th style={s.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub, i) => (
                <tr key={i}>
                  <td style={s.td}>
                    {students[sub.userId] ? (
                      <>
                        <div style={{ fontWeight: 600 }}>{students[sub.userId].name}</div>
                        {students[sub.userId].email && students[sub.userId].name !== students[sub.userId].email && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{students[sub.userId].email}</div>
                        )}
                      </>
                    ) : (
                      sub.userId?.slice(0, 8) + '…'
                    )}
                  </td>
                  <td style={s.td}>
                    <div style={{ fontWeight: 600 }}>{sub.assignmentTitle || '—'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{sub.fileName}</div>
                  </td>
                  <td style={s.td}>{sub.weekId}</td>
                  <td style={s.td}>{new Date(sub.uploadedAt).toLocaleString()}</td>
                  <td style={s.td}>
                    {sub.driveUrl ? (
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <a 
                          href={
                            (() => {
                              const ext = (sub.fileName || '').split('.').pop().toLowerCase();
                              if (['doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'odt', 'odp'].includes(ext)) {
                                  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(sub.driveUrl)}`;
                              }
                              return sub.driveUrl;
                            })()
                          } 
                          target="_blank" 
                          rel="noreferrer" 
                          style={{ ...s.btn, textDecoration: 'none', display: 'inline-block', padding: '0.35rem 0.75rem' }}
                        >
                          👁️ View
                        </a>
                        <a 
                          href={sub.driveUrl} 
                          download={sub.fileName || 'submission'}
                          target="_blank"
                          rel="noreferrer"
                          style={{ ...s.btn, ...s.btnSecondary, textDecoration: 'none', display: 'inline-block', padding: '0.35rem 0.75rem' }}
                        >
                          ⬇️ Download
                        </a>
                      </div>
                    ) : 'No Link'}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ ...s.td, textAlign: 'center', color: 'var(--muted-foreground)' }}>
                    No matches found for "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// PM Gym Responses Tab
// ────────────────────────────────────────────────────────────────────────────────
function GymSubmissionsTab({ courseId, onSwitchTab }) {
  const [submissions, setSubmissions] = useState([]);
  const [students, setStudents] = useState({});
  const [gymQuestions, setGymQuestions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [activeModalAnswer, setActiveModalAnswer] = useState(null);

  useEffect(() => { load(); }, [courseId]);

  async function load() {
    setLoading(true);
    try {
      const [progressRes, stuRes, weeksRes] = await Promise.all([
        adminGetAllProgress(courseId),
        adminGetStudents(courseId),
        adminGetWeeks(courseId)
      ]);
      setSubmissions(progressRes.data.gymSubmissions || []);
      
      const studentMap = {};
      for (const st of (stuRes.data.students || [])) {
        const info = {
          name: st.name || st.email || st.Username,
          email: st.email || '',
          enrolled: st.enrolled ?? true
        };
        if (st.Username) studentMap[st.Username] = info;
        if (st.email) studentMap[st.email] = info;
        if (st.sub) studentMap[st.sub] = info;
      }
      setStudents(studentMap);

      const gymMap = {};
      for (const q of (weeksRes.data.gymQuestions || [])) {
        gymMap[q.date] = q;
      }
      setGymQuestions(gymMap);
    } catch (err) {
      console.error(err);
      setError('Failed to load PM Gym responses.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = submissions.filter(sub => {
    const term = search.toLowerCase();
    const studentInfo = students[sub.userId] || {};
    const stSearchStr = `${studentInfo.name || ''} ${studentInfo.email || ''}`.toLowerCase();
    const dateStr = (sub.date || '').toLowerCase();
    const qInfo = gymQuestions[sub.date] || {};
    const qText = (qInfo.text || '').toLowerCase();
    return stSearchStr.includes(term) || dateStr.includes(term) || qText.includes(term);
  });

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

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
    padding: '1rem',
    boxSizing: 'border-box',
  };
  const modalContentStyle = {
    background: 'var(--card, #ffffff)',
    borderRadius: '20px',
    padding: '1.75rem',
    width: '100%',
    maxWidth: '560px',
    maxHeight: 'min(90vh, 760px)',
    boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid var(--border, #e2e8f0)',
  };
  const modalHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.25rem',
    borderBottom: '1px solid var(--border, #e2e8f0)',
    paddingBottom: '0.75rem',
    flexShrink: 0,
  };
  const modalCloseBtnStyle = {
    background: 'rgba(15, 23, 42, 0.06)',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.1rem',
    cursor: 'pointer',
    color: 'var(--foreground, #0f172a)',
    flexShrink: 0,
  };
  const detailLabelStyle = {
    fontSize: '0.7rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: 700,
    color: 'var(--muted-foreground)',
    marginBottom: '0.2rem',
  };
  const detailValueStyle = {
    fontSize: '0.9rem',
    color: 'var(--foreground)',
    lineHeight: '1.45',
  };

  return (
    <div style={s.card}>
      <SubmissionsNavPills currentTab="gym-submissions" onSwitchTab={onSwitchTab} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={s.cardTitle}>PM Gym Responses — {courseId}</div>
        <input 
          style={{ ...s.input, width: '250px', marginBottom: 0 }} 
          placeholder="Search by student, date, or question..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
        />
      </div>
      
      {submissions.length === 0 ? <p style={{ color: 'var(--muted-foreground)' }}>No PM Gym responses recorded yet.</p> : (
        <div className="responsive-table-container">
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Student</th>
                <th style={s.th}>Date & Question</th>
                <th style={s.th}>Type</th>
                <th style={s.th}>Submitted Answer</th>
                <th style={s.th}>Status</th>
                <th style={s.th}>Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const sorted = [...filtered].sort((a, b) => {
                  const dateA = a.date || '';
                  const dateB = b.date || '';
                  if (dateA !== dateB) return dateA.localeCompare(dateB);
                  return (a.submittedAt || '').localeCompare(b.submittedAt || '');
                });

                return sorted.map((sub, i) => {
                  const studentInfo = students[sub.userId] || {
                    name: sub.studentName || (sub.userId && !sub.userId.includes('-') ? sub.userId : `${sub.userId?.slice(0, 8)}…`),
                    email: sub.studentEmail || '',
                    enrolled: true,
                  };
                  const question = gymQuestions[sub.date];
                  const isQuiz = sub.type === 'quiz';
                  
                  let answerDisplay = typeof sub.answer === 'object' && sub.answer !== null
                    ? (sub.answer.answer || sub.answer.text || JSON.stringify(sub.answer))
                    : String(sub.answer ?? '');
                  if (isQuiz && question && question.options) {
                    const optIdx = parseInt(answerDisplay, 10);
                    if (!isNaN(optIdx) && question.options[optIdx] !== undefined) {
                      const optLetter = String.fromCharCode(65 + optIdx);
                      answerDisplay = `Option ${optLetter}: ${question.options[optIdx]}`;
                    }
                  }
                  
                  let isCorrect = false;
                  if (isQuiz) {
                    isCorrect = question ? (parseInt(sub.answer, 10) === question.correctIndex) : (sub.score === 1);
                  } else {
                    isCorrect = question ? (String(sub.answer).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase()) : (sub.score === 1);
                  }

                  const isLong = answerDisplay && answerDisplay.length > 80;
                  const displayAnswerText = isLong ? `${answerDisplay.slice(0, 80)}...` : answerDisplay;
                  
                  return (
                    <tr key={i}>
                      <td style={s.td}>
                        <div style={{ fontWeight: 600 }}>
                          {studentInfo.name}
                          {studentInfo.enrolled === false && (
                            <span style={{ ...s.badge, ...s.badgeInfo, fontSize: '0.6rem', marginLeft: '6px', padding: '0.1rem 0.4rem', verticalAlign: 'middle' }}>Staff</span>
                          )}
                        </div>
                        {studentInfo.email && studentInfo.name !== studentInfo.email && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{studentInfo.email}</div>
                        )}
                      </td>
                      <td style={s.td}>
                        <div style={{ fontWeight: 600 }}>{sub.date}</div>
                        {question && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={question.text}>
                            {question.text}
                          </div>
                        )}
                      </td>
                      <td style={s.td}>
                        <span style={{ ...s.badge, ...(isQuiz ? s.badgeSuccess : s.badgeInfo) }}>
                          {isQuiz ? 'Quiz' : 'Text'}
                        </span>
                      </td>
                      <td style={s.td}>
                        <div 
                          onClick={() => setActiveModalAnswer({
                            studentName: studentInfo.name,
                            studentEmail: studentInfo.email,
                            date: sub.date,
                            questionText: question?.text,
                            isQuiz,
                            answerDisplay,
                            isCorrect,
                            submittedAt: sub.submittedAt,
                            enrolled: studentInfo.enrolled
                          })}
                          style={{ 
                            maxWidth: '350px', 
                            wordBreak: 'break-word', 
                            fontSize: '0.875rem',
                            cursor: 'pointer',
                            padding: '0.25rem',
                            borderRadius: '4px',
                            transition: 'background 0.15s'
                          }}
                          title="Click to view full details"
                          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--muted)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          {displayAnswerText}
                          {isLong && (
                            <span style={{ color: 'var(--primary)', fontWeight: 600, marginLeft: '6px', fontSize: '0.75rem', textDecoration: 'underline' }}>
                              (view)
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={s.td}>
                        <span style={{ ...s.badge, ...(isCorrect ? s.badgeSuccess : s.badgeWarning) }}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </td>
                      <td style={s.td}>
                        {sub.submittedAt ? new Date(sub.submittedAt).toLocaleString() : '—'}
                      </td>
                    </tr>
                  );
                });
              })()}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ ...s.td, textAlign: 'center', color: 'var(--muted-foreground)' }}>
                    No matches found for "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeModalAnswer && (
        <div style={modalOverlayStyle} onClick={() => setActiveModalAnswer(null)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--primary)' }}>
                PM Gym Response Details
              </span>
              <button type="button" onClick={() => setActiveModalAnswer(null)} style={modalCloseBtnStyle}>✕</button>
            </div>
            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <div style={detailLabelStyle}>Student</div>
                <div style={detailValueStyle}>
                  <strong>{activeModalAnswer.studentName}</strong> {activeModalAnswer.studentEmail && `(${activeModalAnswer.studentEmail})`}
                  {activeModalAnswer.enrolled === false && (
                    <span style={{ ...s.badge, ...s.badgeInfo, fontSize: '0.6rem', marginLeft: '6px', padding: '0.1rem 0.4rem', verticalAlign: 'middle' }}>Staff</span>
                  )}
                </div>
              </div>
              <div>
                <div style={detailLabelStyle}>Date & Question</div>
                <div style={detailValueStyle}>
                  <strong>{activeModalAnswer.date}</strong>
                  {activeModalAnswer.questionText && (
                    <div style={{ marginTop: '0.25rem', fontSize: '0.85rem', color: 'var(--muted-foreground)', whiteSpace: 'pre-wrap' }}>
                      {activeModalAnswer.questionText}
                    </div>
                  )}
                </div>
              </div>
              <div>
                <div style={detailLabelStyle}>Type</div>
                <div style={detailValueStyle}>
                  <span style={{ ...s.badge, ...(activeModalAnswer.isQuiz ? s.badgeSuccess : activeModalAnswer.isInfo || s.badgeInfo) }}>
                    {activeModalAnswer.isQuiz ? 'Quiz' : 'Text'}
                  </span>
                </div>
              </div>
              <div>
                <div style={detailLabelStyle}>Submitted Answer</div>
                <div style={{ 
                  ...detailValueStyle, 
                  whiteSpace: 'pre-wrap', 
                  maxHeight: '200px', 
                  overflowY: 'auto', 
                  background: 'var(--background)', 
                  padding: '0.75rem', 
                  borderRadius: '6px', 
                  border: '1px solid var(--border)' 
                }}>
                  {activeModalAnswer.answerDisplay}
                </div>
              </div>
              <div>
                <div style={detailLabelStyle}>Status</div>
                <div style={detailValueStyle}>
                  <span style={{ ...s.badge, ...(activeModalAnswer.isCorrect ? s.badgeSuccess : s.badgeWarning) }}>
                    {activeModalAnswer.isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
              </div>
              {activeModalAnswer.submittedAt && (
                <div>
                  <div style={detailLabelStyle}>Submitted At</div>
                  <div style={detailValueStyle}>
                    {new Date(activeModalAnswer.submittedAt).toLocaleString()}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// AI Gym Responses Tab
// ────────────────────────────────────────────────────────────────────────────────
function AiGymSubmissionsTab({ courseId, onSwitchTab }) {
  const [submissions, setSubmissions] = useState([]);
  const [students, setStudents] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedDayFilter, setSelectedDayFilter] = useState('all');
  const [activeModalAnswer, setActiveModalAnswer] = useState(null);
  const [copiedResponse, setCopiedResponse] = useState(false);

  // Manual submission & question seeding states
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualStudent, setManualStudent] = useState('');
  const [manualDay, setManualDay] = useState(2);
  const [manualAnswer, setManualAnswer] = useState('');
  const [manualPoints, setManualPoints] = useState(20);
  const [manualSaving, setManualSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    load();
  }, [courseId]);

  async function load() {
    setLoading(true);
    setError('');
    try {
      let coursesList = [];
      try {
        const coursesRes = await getMyCourses();
        coursesList = (coursesRes.data?.courses || []).filter(c =>
          c.courseId === courseId ||
          String(c.courseId || '').toLowerCase().includes('ai') ||
          String(c.name || '').toLowerCase().includes('ai')
        );
      } catch (cErr) {
        console.warn('Fallback courses list:', cErr);
      }
      if (!coursesList.some(c => c.courseId === courseId)) {
        coursesList.push({ courseId });
      }

      let allGym = [];
      const studentMap = {};

      for (const c of coursesList) {
        try {
          const [progRes, stuRes] = await Promise.all([
            adminGetAllProgress(c.courseId),
            adminGetStudents(c.courseId),
          ]);
          const enrolledKeys = new Set();
          for (const st of (stuRes.data?.students || [])) {
            const info = {
              name: st.name || st.email || st.Username,
              email: st.email || '',
              enrolled: st.enrolled ?? false
            };
            if (st.Username) studentMap[st.Username] = info;
            if (st.email) studentMap[st.email] = info;
            if (st.sub) studentMap[st.sub] = info;
            if (st.enrolled === true) {
              if (st.Username) enrolledKeys.add(st.Username);
              if (st.email) enrolledKeys.add(st.email);
              if (st.sub) enrolledKeys.add(st.sub);
            }
          }
          const filterToCourse = (list) => (list || []).filter(s =>
            (!s.courseId || s.courseId === c.courseId) &&
            (enrolledKeys.size === 0 || enrolledKeys.has(s.userId) || s.studentName)
          );
          if (progRes.data?.gymSubmissions) {
            allGym.push(...filterToCourse(progRes.data.gymSubmissions));
          }
          if (progRes.data?.aiGymSubmissions) {
            allGym.push(...filterToCourse(progRes.data.aiGymSubmissions));
          }
          for (const s of (progRes.data?.gymSubmissions || [])) {
            if (s.studentName && s.userId && (!s.courseId || s.courseId === c.courseId)) {
              studentMap[s.userId] = {
                name: s.studentName,
                email: s.studentEmail || '',
                enrolled: true,
              };
            }
          }
        } catch (err) {
          console.warn(`Scan error for ${c.courseId}:`, err);
        }
      }

      // Deduplicate submissions by userId + date
      const seen = new Set();
      const deduped = [];
      for (const s of allGym) {
        const key = `${s.userId}#${s.date}`;
        if (!seen.has(key)) {
          seen.add(key);
          deduped.push(s);
        }
      }

      // Filter for AI Gym entries across all 10 days or AI courses
      const aiDateSet = new Set(INITIAL_GYM_CHALLENGES.map(c => c.date));
      const aiSubs = deduped.filter(s => {
        if (s.type === 'ai-gym-response') return true;
        if (s.day != null) return true;
        if (s.courseId && String(s.courseId).toLowerCase().includes('ai')) return true;
        if (s.date && aiDateSet.has(s.date)) return true;
        const rawAns = s.answer;
        if (typeof rawAns === 'object' && rawAns !== null && (rawAns.type === 'ai-gym-response' || rawAns.day != null)) return true;
        if (s.challengeTitle && (s.challengeTitle.includes('Micro') || s.challengeTitle.includes('माइक्रो') || s.challengeTitle.includes('AI') || s.challengeTitle.includes('Tokens') || s.challengeTitle.includes('Context'))) return true;
        return false;
      }).map(s => {
        const rawAns = s.answer;
        const cleanAns = (typeof rawAns === 'object' && rawAns !== null)
          ? (rawAns.answer || rawAns.text || JSON.stringify(rawAns))
          : (rawAns ?? '');
        const resolvedDay = s.day || (typeof rawAns === 'object' && rawAns !== null ? rawAns.day : null) || (s.date ? (INITIAL_GYM_CHALLENGES.find(m => m.date === s.date)?.day) : null);
        const resolvedTitle = s.challengeTitle || (typeof rawAns === 'object' && rawAns !== null ? rawAns.challengeTitle : null);
        const resolvedScore = s.score === 1 ? 20 : (typeof s.score === 'number' ? s.score : 20);
        return {
          ...s,
          answer: String(cleanAns),
          day: resolvedDay,
          challengeTitle: resolvedTitle,
          score: resolvedScore,
        };
      });

      setSubmissions(aiSubs);
      setStudents(studentMap);
    } catch (err) {
      console.error('Failed to load AI Gym responses:', err);
      setError('Failed to load AI Gym responses.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSeedQuestions() {
    setSeeding(true);
    try {
      const coursesRes = await getMyCourses();
      const allC = coursesRes.data?.courses || [{ courseId }];
      for (const c of allC) {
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
            console.warn(`Seed error for ${c.courseId} ${ch.date}:`, e);
          }
        }
      }
      toast.success(`All ${INITIAL_GYM_CHALLENGES.length} AI Gym questions seeded into DynamoDB!`);
      load();
    } catch (err) {
      toast.error('Failed to seed questions.');
    } finally {
      setSeeding(false);
    }
  }

  async function handleSaveManualSubmission(e) {
    e.preventDefault();
    if (!manualStudent.trim() || !manualAnswer.trim()) {
      toast.error('Please specify a student and their submitted answer.');
      return;
    }
    setManualSaving(true);
    try {
      const dayMeta = aiDaysMeta.find(m => m.day === Number(manualDay)) || aiDaysMeta[0];
      const studentKey = manualStudent.trim();
      const matchedStudent = students[studentKey] || Object.values(students).find(s => s.name === studentKey || s.email === studentKey);
      const studentName = matchedStudent?.name || studentKey;
      const studentEmail = matchedStudent?.email || (studentKey.includes('@') ? studentKey : '');

      const payload = {
        studentId: studentKey,
        studentName: studentName,
        studentEmail: studentEmail,
        date: dayMeta.date,
        day: Number(manualDay),
        answer: manualAnswer,
        challengeTitle: dayMeta.title,
        score: Number(manualPoints) || 20,
      };

      await adminRecordGymSubmission(courseId, payload);

      const newSub = {
        userId: studentKey,
        studentName: studentName,
        studentEmail: studentEmail,
        date: dayMeta.date,
        day: Number(manualDay),
        answer: manualAnswer,
        score: Number(manualPoints) || 20,
        challengeTitle: dayMeta.title,
        submittedAt: new Date().toISOString(),
        type: 'ai-gym-response',
      };

      setSubmissions(prev => [newSub, ...prev.filter(s => !(s.userId === studentKey && s.date === dayMeta.date))]);
      if (!students[studentKey]) {
        setStudents(prev => ({ ...prev, [studentKey]: { name: studentName, email: studentEmail, enrolled: true } }));
      }
      toast.success(`Submission recorded and +${manualPoints || 20} XP awarded to ${studentName}!`);
      setShowManualModal(false);
      setManualAnswer('');
      setManualStudent('');
      load();
    } catch (err) {
      console.error('Failed to record submission:', err);
      toast.error('Failed to record submission to server.');
    } finally {
      setManualSaving(false);
    }
  }

  const aiDaysMeta = INITIAL_GYM_CHALLENGES.map((ch) => ({
    day: ch.day,
    date: ch.date,
    weekday: ch.weekday,
    weekdayHi: ch.weekdayHi,
    title: ch.caseStudyTitleHi || ch.caseStudyTitle,
    type: ch.type || 'text',
    options: ch.optionsHi || ch.options || null,
  }));

  const filtered = submissions.filter(sub => {
    const term = search.toLowerCase();
    const studentInfo = students[sub.userId] || {};
    const stSearch = `${studentInfo.name || ''} ${studentInfo.email || ''} ${sub.studentName || ''} ${sub.userId || ''}`.toLowerCase();
    const titleSearch = String(sub.challengeTitle || '').toLowerCase();
    const ansSearch = String(sub.answer || '').toLowerCase();
    const dateSearch = String(sub.date || '').toLowerCase();
    const matchesTerm = stSearch.includes(term) || titleSearch.includes(term) || ansSearch.includes(term) || dateSearch.includes(term);

    if (!matchesTerm) return false;
    if (selectedDayFilter !== 'all') {
      const dayNum = Number(selectedDayFilter);
      const subDay = sub.day || (sub.date ? (aiDaysMeta.find(m => m.date === sub.date)?.day) : null);
      if (subDay !== dayNum) return false;
    }
    return true;
  });

  const uniqueStudentCount = new Set(submissions.map(s => s.userId)).size;

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading AI Gym responses…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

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
    padding: '1rem',
    boxSizing: 'border-box',
  };
  const modalContentStyle = {
    background: 'var(--card, #ffffff)',
    borderRadius: '20px',
    padding: '1.75rem',
    width: '100%',
    maxWidth: '620px',
    maxHeight: 'min(90vh, 760px)',
    boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid var(--border, #e2e8f0)',
  };
  const modalHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.25rem',
    borderBottom: '1px solid var(--border, #e2e8f0)',
    paddingBottom: '0.75rem',
    flexShrink: 0,
  };
  const modalCloseBtnStyle = {
    background: 'rgba(15, 23, 42, 0.06)',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.1rem',
    cursor: 'pointer',
    color: 'var(--foreground, #0f172a)',
    flexShrink: 0,
  };
  const detailLabelStyle = {
    fontSize: '0.72rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: 700,
    color: 'var(--muted-foreground)',
    marginBottom: '0.25rem',
  };
  const detailValueStyle = {
    fontSize: '0.92rem',
    color: 'var(--foreground)',
    lineHeight: '1.5',
  };

  return (
    <div style={s.card}>
      <SubmissionsNavPills currentTab="ai-gym-submissions" onSwitchTab={onSwitchTab} />

      {/* Header and Stat Badges */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <div style={s.cardTitle}>AI Gym Responses ({INITIAL_GYM_CHALLENGES.length}-Day Daily Challenges & Micro-Experiments)</div>
          <div style={{ fontSize: '0.825rem', color: 'var(--muted-foreground)', marginTop: '0.2rem' }}>
            Track daily hands-on AI experiments, MCQs, and reflections submitted by AI Beginners cohort learners.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ ...s.badge, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: 700 }}>
            📝 {submissions.length} Total Submissions
          </span>
          <span style={{ ...s.badge, background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: 700 }}>
            👥 {uniqueStudentCount} Active Students
          </span>
          <span style={{ ...s.badge, background: '#fef3c7', color: '#b45309', border: '1px solid #fde68a', padding: '0.35rem 0.75rem', fontSize: '0.8rem', fontWeight: 700 }}>
            ⚡ {INITIAL_GYM_CHALLENGES.length} Challenges Active
          </span>
        </div>
      </div>

      {/* Filters & Actions Bar */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input 
            style={{ ...s.input, width: '260px', marginBottom: 0 }} 
            placeholder="Search by student, day, title, response..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
          />
          
          <select 
            style={{ ...s.input, width: '240px', marginBottom: 0, paddingRight: '1.5rem' }}
            value={selectedDayFilter}
            onChange={e => setSelectedDayFilter(e.target.value)}
          >
            <option value="all">All Days (Days 1 to {INITIAL_GYM_CHALLENGES.length})</option>
            <option value="1">Day 1: Learning Companion (Wed Nov 25)</option>
            <option value="2">Day 2: Tone & Writing Editor (Thu Nov 26)</option>
            <option value="3">Day 3: Planning Assistant (Fri Nov 27)</option>
            <option value="4">Day 4: Document Intelligence (Sat Nov 28)</option>
            <option value="5">Day 5: Decision Matrix (Sun Nov 29)</option>
            <option value="6">Day 6: Verification & Facts (Mon Nov 30)</option>
            <option value="7">Day 7: Solution Refinement (Tue Dec 01)</option>
            <option value="8">Day 8: Q1 MCQ · Tokens (Wed Dec 02)</option>
            <option value="9">Day 9: Q2 Text · Tokens & Numbers (Thu Dec 03)</option>
            <option value="10">Day 10: Q3 Text · Context Window (Fri Dec 04)</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleSeedQuestions}
            disabled={seeding}
            style={{
              background: '#f8fafc',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.55rem 0.95rem',
              fontSize: '0.825rem',
              fontWeight: 600,
              cursor: seeding ? 'not-allowed' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <span>{seeding ? '⏳ Seeding...' : '⚡ Seed / Sync Questions'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowManualModal(true)}
            style={{
              background: '#027A9B',
              color: '#ffffff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.55rem 1.1rem',
              fontSize: '0.825rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              boxShadow: '0 2px 8px rgba(2, 122, 155, 0.25)',
            }}
          >
            <span>➕</span>
            <span>Record WhatsApp / Offline Submission</span>
          </button>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤖</div>
          <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>No AI Gym responses recorded yet.</div>
          <div style={{ fontSize: '0.825rem', marginTop: '0.25rem' }}>
            As learners submit daily micro-experiments in the AI Gym, their responses and +20 XP scores will appear here.
          </div>
        </div>
      ) : (
        <div className="responsive-table-container">
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Student</th>
                <th style={s.th}>Day & Challenge</th>
                <th style={s.th}>XP Earned</th>
                <th style={s.th}>Submitted Response</th>
                <th style={s.th}>Submitted At</th>
                <th style={s.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                const sorted = [...filtered].sort((a, b) => {
                  return (b.submittedAt || '').localeCompare(a.submittedAt || '');
                });

                if (sorted.length === 0) {
                  return (
                    <tr>
                      <td colSpan={6} style={{ ...s.td, textAlign: 'center', color: 'var(--muted-foreground)', padding: '2rem' }}>
                        No submissions match your search or filter.
                      </td>
                    </tr>
                  );
                }

                return sorted.map((sub, i) => {
                  const studentInfo = students[sub.userId] || {
                    name: sub.studentName || (sub.userId && !sub.userId.includes('-') ? sub.userId : `${sub.userId?.slice(0, 8)}…`),
                    email: sub.studentEmail || '',
                    enrolled: true,
                  };
                  const subDay = sub.day || (sub.date ? (aiDaysMeta.find(m => m.date === sub.date)?.day) : 1);
                  const dayMeta = aiDaysMeta.find(m => m.day === subDay) || { weekday: '', weekdayHi: '', title: sub.challengeTitle || `Day ${subDay}` };
                  const challengeTitle = sub.challengeTitle || dayMeta.title;
                  let answerText = typeof sub.answer === 'string'
                    ? sub.answer
                    : (typeof sub.answer === 'object' && sub.answer !== null ? (sub.answer.answer || sub.answer.text || JSON.stringify(sub.answer)) : String(sub.answer ?? ''));
                  if (dayMeta.type === 'quiz' && dayMeta.options) {
                    const optIdx = typeof sub.selectedIndex === 'number' ? sub.selectedIndex : parseInt(answerText, 10);
                    if (!isNaN(optIdx) && dayMeta.options[optIdx]) {
                      answerText = dayMeta.options[optIdx];
                    }
                  }
                  const isLong = answerText && answerText.length > 70;
                  const snippet = isLong ? `${answerText.slice(0, 70)}…` : answerText;
                  const xp = sub.score === 1 ? 20 : (typeof sub.score === 'number' ? sub.score : 20);

                  return (
                    <tr key={i}>
                      <td style={s.td}>
                        <div style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                          {studentInfo.name}
                          {studentInfo.enrolled === false && (
                            <span style={{ ...s.badge, ...s.badgeInfo, fontSize: '0.6rem', marginLeft: '6px', padding: '0.1rem 0.4rem', verticalAlign: 'middle' }}>Staff</span>
                          )}
                        </div>
                        {studentInfo.email && studentInfo.name !== studentInfo.email && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{studentInfo.email}</div>
                        )}
                      </td>
                      <td style={s.td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                          <span style={{
                            background: subDay === 2 ? '#ecfdf5' : '#eff6ff',
                            color: subDay === 2 ? '#047857' : '#1d4ed8',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '999px',
                            border: `1px solid ${subDay === 2 ? '#a7f3d0' : '#bfdbfe'}`,
                          }}>
                            Day {subDay} · {dayMeta.weekdayHi} ({dayMeta.weekday})
                          </span>
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--foreground)', maxWidth: '280px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={challengeTitle}>
                          {challengeTitle}
                        </div>
                      </td>
                      <td style={s.td}>
                        <span style={{
                          background: '#ecfdf5',
                          color: '#047857',
                          border: '1px solid #a7f3d0',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          padding: '0.2rem 0.6rem',
                          borderRadius: '999px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                        }}>
                          ⚡ +{xp} XP
                        </span>
                      </td>
                      <td style={s.td}>
                        <div 
                          onClick={() => setActiveModalAnswer({
                            studentName: studentInfo.name,
                            studentEmail: studentInfo.email,
                            userId: sub.userId,
                            day: subDay,
                            date: sub.date,
                            dayMeta,
                            challengeTitle,
                            answerText,
                            xp,
                            submittedAt: sub.submittedAt,
                          })}
                          style={{ 
                            maxWidth: '320px', 
                            wordBreak: 'break-word', 
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            padding: '0.35rem 0.5rem',
                            borderRadius: '6px',
                            background: 'rgba(15, 23, 42, 0.03)',
                            border: '1px solid rgba(15, 23, 42, 0.06)',
                            transition: 'all 0.15s ease',
                          }}
                          title="Click to view full answer"
                          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(15, 23, 42, 0.07)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(15, 23, 42, 0.03)'}
                        >
                          <span>{snippet || '—'}</span>
                          {isLong && (
                            <span style={{ color: '#027a9b', fontWeight: 700, marginLeft: '6px', fontSize: '0.75rem', textDecoration: 'underline' }}>
                              (view full)
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={s.td}>
                        <div style={{ fontSize: '0.825rem', color: 'var(--foreground)' }}>
                          {sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>
                          {sub.submittedAt ? new Date(sub.submittedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : ''}
                        </div>
                      </td>
                      <td style={s.td}>
                        <button
                          type="button"
                          onClick={() => setActiveModalAnswer({
                            studentName: studentInfo.name,
                            studentEmail: studentInfo.email,
                            userId: sub.userId,
                            day: subDay,
                            date: sub.date,
                            dayMeta,
                            challengeTitle,
                            answerText,
                            xp,
                            submittedAt: sub.submittedAt,
                          })}
                          style={{
                            background: '#ffffff',
                            border: '1px solid var(--border)',
                            borderRadius: '6px',
                            padding: '0.3rem 0.65rem',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            color: 'var(--primary)',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                });
              })()}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Submission Recording Modal */}
      {showManualModal && (
        <div style={modalOverlayStyle} onClick={() => setShowManualModal(false)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#027a9b' }}>
                  Record Submission & Award XP
                </div>
                <h3 style={{ margin: '0.2rem 0 0 0', fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
                  Manually Add WhatsApp / Offline Answer
                </h3>
              </div>
              <button 
                type="button" 
                style={modalCloseBtnStyle} 
                onClick={() => setShowManualModal(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveManualSubmission} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
              <div>
                <label style={{ ...detailLabelStyle, display: 'block', marginBottom: '0.35rem' }}>Select or Enter Student Name / Email / Username</label>
                <input
                  style={{ ...s.input, width: '100%', boxSizing: 'border-box' }}
                  list="students-datalist"
                  placeholder="e.g. ankit@gmail.com or Sanket or pick from enrolled"
                  value={manualStudent}
                  onChange={(e) => setManualStudent(e.target.value)}
                  required
                />
                <datalist id="students-datalist">
                  {Object.entries(students).map(([key, st]) => (
                    <option key={key} value={st.email || key}>
                      {st.name} {st.email && st.email !== st.name ? `(${st.email})` : ''}
                    </option>
                  ))}
                </datalist>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ ...detailLabelStyle, display: 'block', marginBottom: '0.35rem' }}>Challenge Day</label>
                  <select
                    style={{ ...s.input, width: '100%', boxSizing: 'border-box' }}
                    value={manualDay}
                    onChange={(e) => setManualDay(Number(e.target.value))}
                  >
                    <option value={1}>Day 1: Learning Companion (Wed Nov 25)</option>
                    <option value={2}>Day 2: Tone & Writing Editor (Thu Nov 26)</option>
                    <option value={3}>Day 3: Planning Assistant (Fri Nov 27)</option>
                    <option value={4}>Day 4: Document Intelligence (Sat Nov 28)</option>
                    <option value={5}>Day 5: Decision Matrix (Sun Nov 29)</option>
                    <option value={6}>Day 6: Verification & Facts (Mon Nov 30)</option>
                    <option value={7}>Day 7: Solution Refinement (Tue Dec 01)</option>
                    <option value={8}>Day 8: Q1 MCQ · Tokens (Wed Dec 02)</option>
                    <option value={9}>Day 9: Q2 Text · Tokens & Numbers (Thu Dec 03)</option>
                    <option value={10}>Day 10: Q3 Text · Context Window (Fri Dec 04)</option>
                  </select>
                </div>
                <div>
                  <label style={{ ...detailLabelStyle, display: 'block', marginBottom: '0.35rem' }}>XP Points to Award</label>
                  <input
                    type="number"
                    style={{ ...s.input, width: '100%', boxSizing: 'border-box' }}
                    value={manualPoints}
                    onChange={(e) => setManualPoints(Number(e.target.value))}
                    min={0}
                    max={100}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ ...detailLabelStyle, display: 'block', marginBottom: '0.35rem' }}>Submitted Answer / Reflection (from WhatsApp or Email)</label>
                <textarea
                  style={{ ...s.input, width: '100%', minHeight: '120px', resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }}
                  placeholder="Paste the student's answer or reflection here..."
                  value={manualAnswer}
                  onChange={(e) => setManualAnswer(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '0.6rem 1.25rem',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    color: 'var(--muted-foreground)',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={manualSaving}
                  style={{
                    background: '#027a9b',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.6rem 1.4rem',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: manualSaving ? 'not-allowed' : 'pointer',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(2, 122, 155, 0.25)',
                  }}
                >
                  {manualSaving ? 'Saving...' : `Save & Award +${manualPoints} XP`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Gym Detail Modal */}
      {activeModalAnswer && (
        <div style={modalOverlayStyle} onClick={() => setActiveModalAnswer(null)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#027a9b' }}>
                  AI Gym Submission · Day {activeModalAnswer.day}
                </div>
                <h3 style={{ margin: '0.2rem 0 0 0', fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
                  {activeModalAnswer.challengeTitle}
                </h3>
              </div>
              <button 
                type="button" 
                style={modalCloseBtnStyle} 
                onClick={() => setActiveModalAnswer(null)}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', paddingRight: '0.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', background: 'var(--muted)', padding: '0.75rem 1rem', borderRadius: '12px' }}>
                <div>
                  <div style={detailLabelStyle}>Student</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--foreground)' }}>
                    {activeModalAnswer.studentName}
                  </div>
                  {activeModalAnswer.studentEmail && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                      {activeModalAnswer.studentEmail}
                    </div>
                  )}
                </div>
                <div>
                  <div style={detailLabelStyle}>Reward & Status</div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{
                      background: '#ecfdf5',
                      color: '#047857',
                      border: '1px solid #a7f3d0',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px',
                    }}>
                      ⚡ +{activeModalAnswer.xp} XP
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                      Completed ✓
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <div style={detailLabelStyle}>Submitted Response</div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(activeModalAnswer.answerText);
                      setCopiedResponse(true);
                      setTimeout(() => setCopiedResponse(false), 2000);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#027a9b',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    {copiedResponse ? '✓ Copied' : '📋 Copy Response'}
                  </button>
                </div>
                <div style={{
                  background: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '1rem',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                  color: 'var(--foreground)',
                  whiteSpace: 'pre-wrap',
                  maxHeight: '300px',
                  overflowY: 'auto',
                }}>
                  {activeModalAnswer.answerText || 'No response text provided.'}
                </div>
              </div>

              {activeModalAnswer.submittedAt && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--muted-foreground)', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                  <span>Submitted on: {new Date(activeModalAnswer.submittedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  <span>Date Key: {activeModalAnswer.date}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Case Simulator Submissions Data (BlueStone & Causeway)
// ────────────────────────────────────────────────────────────────────────────────
const BLUESTONE_SAMPLE_CANDIDATES = [
  {
    id: 'cand-bs-1',
    name: 'Rahul Verma',
    phone: '+91 9820011223',
    cleanPhone: '919820011223',
    batch: 'Batch 2 (course-002)',
    lastActive: 'Today, 6:42 PM',
    questions: [
      {
        id: 'q1',
        text: 'Are we trying to understand the decline in absolute gross profit, gross profit margin, or both?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Absolute gross profit fell from ₹20 Cr to ₹17.1 Cr (-15%). Gross profit margin fell from 20% to 16.3% (-3.7 percentage points). Revenue increased from ₹100 Cr to ₹105 Cr (+5%).',
        why: 'Absolute GP and GP margin are different metrics. I need to know exactly what has declined.'
      },
      {
        id: 'q2',
        text: 'What is the time period over which revenue increased by 5% and gross profit declined by 15%?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'The comparison is for the most recent quarter (Q3 FY26) compared to the same quarter last year (Q3 FY25).',
        why: 'Establishes the comparison period and helps identify seasonality or unusual events.'
      },
      {
        id: 'q3',
        text: 'Is the problem limited to the online business, or does it include both online and offline sales?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'The issue is concentrated in the digital commerce channel (website and mobile app). Offline stores maintained a stable gross profit margin of 22%.',
        why: 'Defines the scope of the investigation.'
      },
      {
        id: 'q4',
        text: 'Has website or app traffic changed during this period?',
        category: 'later',
        classification: 'Ask later',
        answer: 'Diagnostic pushback: Good question for funnel analysis, but first explain how you plan to investigate revenue, costs, and customer behaviour.',
        why: 'Helps investigate the acquisition part of the product funnel, but premature before structuring.'
      }
    ]
  },
  {
    id: 'cand-bs-2',
    name: 'Priya Sharma',
    phone: '+91 9811223344',
    cleanPhone: '919811223344',
    batch: 'Batch 2 (course-002)',
    lastActive: 'Today, 6:38 PM',
    questions: [
      {
        id: 'q5',
        text: 'How does BlueStone define gross profit? Is it revenue minus product cost, or are other costs included?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Gross Profit = Net Realised Revenue - Cost of Goods Sold (raw gold/diamonds + making charges + packaging). Payment gateway fees and marketing are below GP.',
        why: 'Ensures I use the correct metric definition and do not confuse GP with contribution or net profit.'
      },
      {
        id: 'q6',
        text: 'Has the product category mix changed, for example, gold jewellery versus diamond jewellery?',
        category: 'later',
        classification: 'Ask later',
        answer: 'Diagnostic pushback: A shift towards lower-margin categories could explain declining gross profit, but isolate branch first.',
        why: 'Diagnostic question for later investigation.'
      },
      {
        id: 'q7',
        text: 'Have discounts or promotional offers increased?',
        category: 'later',
        classification: 'Ask later',
        answer: 'Diagnostic pushback: Discounts reduce realised selling price, but verify volume growth branch first.',
        why: 'Diagnostic question for later investigation.'
      }
    ]
  },
  {
    id: 'cand-bs-3',
    name: 'Ananya Mishra',
    phone: '+91 9988776655',
    cleanPhone: '919988776655',
    batch: 'Batch 2 (course-002)',
    lastActive: 'Today, 6:15 PM',
    questions: [
      {
        id: 'q8',
        text: 'Are we comparing performance against the previous month, previous year, or a target?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Comparing Q3 FY26 against Q3 FY25 (Year-over-Year).',
        why: 'The comparison baseline changes how I interpret performance.'
      },
      {
        id: 'q9',
        text: 'Which digital products are in scope?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Both the BlueStone website and the iOS/Android mobile apps.',
        why: 'Defines the digital commerce surface area.'
      }
    ]
  },
  {
    id: 'cand-bs-4',
    name: 'Vikram Patel',
    phone: '+91 9845012345',
    cleanPhone: '919845012345',
    batch: 'Batch 2 (course-002)',
    lastActive: 'Today, 5:50 PM',
    questions: [
      {
        id: 'q10',
        text: 'What programming language is the BlueStone website built in?',
        category: 'irrelevant',
        classification: 'Not relevant initially',
        answer: 'Irrelevant pushback: Tech stack details do not explain business gross profit metric movements.',
        why: 'Tech stack details do not explain business metric movements unless an outage occurred.'
      },
      {
        id: 'q11',
        text: 'Are we trying to understand the decline in absolute gross profit, gross profit margin, or both?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Absolute GP fell 15%, GP margin fell 3.7 percentage points.',
        why: 'Defines the metric.'
      }
    ]
  },
  {
    id: 'cand-bs-5',
    name: 'Sanket Agarwal',
    phone: '+91 9876543210',
    cleanPhone: '919876543210',
    batch: 'Batch 2 (course-002)',
    lastActive: 'Today, 5:32 PM',
    questions: [
      {
        id: 'q12',
        text: 'Is there a specific business objective beyond identifying the reason for the decline?',
        category: 'initial',
        classification: 'Ask initially',
        answer: 'Yes. Identify the root cause and propose a roadmap to recover gross profit margin to 20% within 2 quarters without dropping revenue growth.',
        why: 'Clarifies desired outcome and frames recommendations.'
      },
      {
        id: 'q13',
        text: 'Has the cost of raw materials, especially gold and diamonds, increased?',
        category: 'later',
        classification: 'Ask later',
        answer: 'Diagnostic pushback: Input costs affect margins, but verify supplier vs customer behaviour first.',
        why: 'Diagnostic question for cost branch.'
      }
    ]
  }
];

const CAUSEWAY_SAMPLE_CANDIDATES = [
  {
    id: 'cand-cw-1',
    name: 'Sanket Agarwal',
    phone: '+91 9876543210',
    cleanPhone: '919876543210',
    estimatedStones: '18,400,000 Stones',
    dimensions: '48 km (L) × 10 m (W) × 8 m (H)',
    calculatedVolume: '3,840,000 m³',
    architectInquiries: 'Asked 3 architect inquiries (depth, width, density)',
    submittedDate: 'Nov 27, 2026',
    score: '96/100'
  },
  {
    id: 'cand-cw-2',
    name: 'Vaibhav Itauriya',
    phone: '+91 9125156329',
    cleanPhone: '919125156329',
    estimatedStones: '24,120,000 Stones',
    dimensions: '50 km (L) × 12 m (W) × 10 m (H)',
    calculatedVolume: '6,000,000 m³',
    architectInquiries: 'Educated assumption on width, asked depth',
    submittedDate: 'Nov 26, 2026',
    score: '91/100'
  },
  {
    id: 'cand-cw-3',
    name: 'Aarav Mehta',
    phone: '+91 9845012345',
    cleanPhone: '919845012345',
    estimatedStones: '15,800,000 Stones',
    dimensions: '45 km (L) × 8 m (W) × 7 m (H)',
    calculatedVolume: '2,520,000 m³',
    architectInquiries: 'Full architectural dimensional inquiry',
    submittedDate: 'Nov 25, 2026',
    score: '94/100'
  },
  {
    id: 'cand-cw-4',
    name: 'Anonymous PM',
    phone: 'No phone',
    cleanPhone: '',
    estimatedStones: '19,500,000 Stones',
    dimensions: '48 km (L) × 10 m (W) × 9 m (H)',
    calculatedVolume: '4,320,000 m³',
    architectInquiries: 'Standard assumption model',
    submittedDate: 'Nov 27, 2026',
    score: '89/100'
  }
];

function ChronicleSubmissionsTab({ courseId, onSwitchTab }) {
  const [selectedCase, setSelectedCase] = useState('ramayana'); // 'ramayana' | 'bluestone' | 'causeway'
  const [selectedBlueStoneCandidate, setSelectedBlueStoneCandidate] = useState(null);
  const [selectedCausewayCandidate, setSelectedCausewayCandidate] = useState(null);
  const [bsFilter, setBsFilter] = useState('all');
  const [bsSearch, setBsSearch] = useState('');
  const [cwSearch, setCwSearch] = useState('');
  const [rawResponses, setRawResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [dayFilter, setDayFilter] = useState('all');
  const [viewMode, setViewMode] = useState('candidates'); // 'candidates' | 'logs'
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [activeLogModal, setActiveLogModal] = useState(null);
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    load();
  }, [courseId]);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const publicPromise = getChronicleResponses().catch(() => ({ responses: [] }));
      const leadsPromise = adminGetLeads().catch(() => ({ data: { leads: [] } }));

      const [pubRes, leadsRes] = await Promise.all([publicPromise, leadsPromise]);

      const combined = [];
      const seenKeys = new Set();

      // 1. Items from public handler / DynamoDB analytics table
      const pubItems = (pubRes && pubRes.responses) ? pubRes.responses : [];
      for (const item of pubItems) {
        const key = `${item.phone || item.visitorId}_${item.dayNumber}_${item.responseType}_${item.timestamp}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          combined.push(item);
        }
      }

      // 2. Items from leads / enrollments table
      const leadItems = (leadsRes?.data?.leads || []).filter(l => 
        l.masterclassId === 'ramayana-chronicle' ||
        (l.enrollmentId || '').startsWith('chronicle#') ||
        (l.source || '').includes('chronicle')
      );
      for (const lead of leadItems) {
        const cleanPhone = (lead.phone || '').replace(/[^0-9]/g, '');
        let parsedAnswer = lead.lastAnswer;
        try {
          if (typeof lead.lastAnswer === 'string' && (lead.lastAnswer.startsWith('{') || lead.lastAnswer.startsWith('['))) {
            parsedAnswer = JSON.parse(lead.lastAnswer);
          }
        } catch (_) {}

        const dayNum = Number((lead.source || '').replace(/[^0-9]/g, '')) || 1;
        const key = `${cleanPhone || lead.email}_lead_${lead.timestamp}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          combined.push({
            pageId: lead.enrollmentId || `lead_${Date.now()}`,
            visitorId: cleanPhone || lead.email,
            name: lead.name,
            phone: lead.phone,
            whatsappNumber: lead.phone,
            dayNumber: dayNum,
            responseType: 'chronicle_lead',
            responseData: parsedAnswer,
            timestamp: lead.timestamp,
          });
        }
      }

      // 3. Check client localStorage for instant local/offline test submissions
      try {
        const rawLocal = localStorage.getItem('pmx_chronicle_all_submissions');
        if (rawLocal) {
          const localItems = JSON.parse(rawLocal);
          for (const item of localItems) {
            const key = `${item.phone || item.visitorId}_${item.dayNumber}_${item.responseType}_${item.timestamp}`;
            if (!seenKeys.has(key)) {
              seenKeys.add(key);
              combined.push(item);
            }
          }
        }
      } catch (_) {}

      combined.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
      setRawResponses(combined);
    } catch (err) {
      console.error(err);
      setError('Failed to load Chronicle submissions.');
    } finally {
      setLoading(false);
    }
  }

  // Aggregate candidate dossier by normalized phone/name
  const candidatesMap = {};
  for (const item of rawResponses) {
    const rawPhone = item.phone || item.whatsappNumber || '';
    const cleanPhone = rawPhone.replace(/[^0-9]/g, '');
    const phoneKey = cleanPhone || (item.name ? item.name.toLowerCase().trim() : 'anon_participant');

    if (!candidatesMap[phoneKey]) {
      candidatesMap[phoneKey] = {
        id: phoneKey,
        name: item.name && item.name !== 'Anonymous PM' ? item.name : (item.name || 'Anonymous PM'),
        phone: rawPhone,
        cleanPhone,
        firstSeen: item.timestamp || new Date().toISOString(),
        lastSeen: item.timestamp || new Date().toISOString(),
        daysCompleted: new Set(),
        activities: [],
        day1Instinct: null,
        day1OpenAnswer: null,
        day2Interviewee: null,
        day2Matrix: null,
        day3ProblemStatement: null,
        day3Recommendation: null,
        day3Comparison: null,
        rating: null,
        favoriteMoment: null,
      };
    }
    const cand = candidatesMap[phoneKey];
    if (item.name && item.name !== 'Anonymous PM') cand.name = item.name;
    if (rawPhone && !cand.phone) cand.phone = rawPhone;
    if (cleanPhone && !cand.cleanPhone) cand.cleanPhone = cleanPhone;

    if (item.timestamp && new Date(item.timestamp) > new Date(cand.lastSeen)) {
      cand.lastSeen = item.timestamp;
    }
    if (item.timestamp && new Date(item.timestamp) < new Date(cand.firstSeen)) {
      cand.firstSeen = item.timestamp;
    }
    if (item.dayNumber) {
      cand.daysCompleted.add(Number(item.dayNumber));
    }

    cand.activities.push(item);

    // Parse structured attributes
    const res = item.responseData;
    if (item.responseType === 'day1_poll_instinct') {
      cand.day1Instinct = res?.selectedInstinct || res;
    } else if (item.responseType === 'day1_open_problem') {
      cand.day1OpenAnswer = res?.problemAnswer || (typeof res === 'string' ? res : JSON.stringify(res));
    } else if (item.responseType === 'day2_interview_click') {
      cand.day2Interviewee = res?.speaker || res;
    } else if (item.responseType === 'day2_discovery_matrix') {
      cand.day2Matrix = res;
    } else if (item.responseType === 'day3_problem_statement') {
      cand.day3ProblemStatement = res?.statement || res;
    } else if (item.responseType === 'day3_recommendation_poll') {
      cand.day3Recommendation = res?.recommendation || res;
    } else if (item.responseType === 'day3_post_comparison') {
      cand.day3Comparison = res;
    } else if (item.responseType === 'chronicle_feedback') {
      cand.rating = res?.rating;
      cand.favoriteMoment = res?.favoriteMoment;
    } else if (item.responseType === 'chronicle_lead') {
      if (typeof res === 'string' && !cand.day1OpenAnswer) {
        cand.day1OpenAnswer = res;
      }
    }
  }

  const allCandidates = Object.values(candidatesMap).sort((a, b) => new Date(b.lastSeen) - new Date(a.lastSeen));

  // Compute summary stats
  const totalParticipants = allCandidates.length;
  const day1Completions = allCandidates.filter(c => c.daysCompleted.has(1) || c.day1Instinct || c.day1OpenAnswer).length;
  const day2Completions = allCandidates.filter(c => c.daysCompleted.has(2) || c.day2Interviewee || c.day2Matrix).length;
  const day3Completions = allCandidates.filter(c => c.daysCompleted.has(3) || c.day3ProblemStatement || c.day3Recommendation).length;
  const ratings = allCandidates.map(c => Number(c.rating)).filter(r => !isNaN(r) && r > 0);
  const avgRating = ratings.length > 0 ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : null;

  // Helpers
  const formatInstinct = (key) => {
    if (key === 'A') return { text: 'A: Find a solution fast', badgeBg: '#fee2e2', textColor: '#991b1b' };
    if (key === 'B') return { text: 'B: Understand the problem first', badgeBg: '#dcfce7', textColor: '#166534' };
    if (key === 'C') return { text: 'C: Ask who’s affected', badgeBg: '#e0f2fe', textColor: '#075985' };
    return { text: key || '—', badgeBg: '#f1f5f9', textColor: '#475569' };
  };

  const formatInterviewee = (key) => {
    if (key === 'king') return { text: '👑 King Dasharatha', role: 'Emotional Urgency' };
    if (key === 'minister') return { text: '📜 Minister Sumantra', role: 'Political Threat' };
    if (key === 'citizen') return { text: '🏘️ Ayodhya Citizen', role: 'Unspoken Anxiety' };
    return { text: key || '—', role: '' };
  };

  const formatRecommendation = (key) => {
    if (key === 'A') return { text: 'Option A: Regent Council', badgeBg: '#fee2e2', textColor: '#991b1b' };
    if (key === 'B') return { text: 'Option B: Succession Protocol', badgeBg: '#dcfce7', textColor: '#166534' };
    if (key === 'C') return { text: 'Option C: Citizen Dialogue', badgeBg: '#fef3c7', textColor: '#92400e' };
    return { text: key || '—', badgeBg: '#f1f5f9', textColor: '#475569' };
  };

  const formatActivityName = (type) => {
    switch (type) {
      case 'user_registration': return '👤 Candidate Registration';
      case 'day1_poll_instinct': return '🎬 Day 1: Instinct Baseline Poll';
      case 'day1_open_problem': return '📝 Day 1: Real Problem Diagnosis';
      case 'day2_interview_click': return '🎙️ Day 2: Interviewee Selected';
      case 'day2_discovery_matrix': return '🔍 Day 2: Fact/Assumption/Unknown Matrix';
      case 'day3_problem_statement': return '💡 Day 3: 1-Line Problem Statement';
      case 'day3_recommendation_poll': return '⚖️ Day 3: Recommendation Selected';
      case 'day3_post_comparison': return '🔄 Day 3: Pre vs Post Diagnostic Comparison';
      case 'chronicle_feedback': return '⭐ Day 3: Experience Rating & Feedback';
      case 'chronicle_lead': return '🎯 Landing Page Lead Submission';
      default: return type.replace(/_/g, ' ');
    }
  };

  const formatActivitySnippet = (item) => {
    const res = item.responseData;
    if (!res) return '—';
    if (typeof res === 'string') return res;
    if (item.responseType === 'day1_poll_instinct') {
      return formatInstinct(res.selectedInstinct || res).text;
    }
    if (item.responseType === 'day1_open_problem') {
      return res.problemAnswer || JSON.stringify(res);
    }
    if (item.responseType === 'day2_interview_click') {
      return formatInterviewee(res.speaker || res).text;
    }
    if (item.responseType === 'day2_discovery_matrix') {
      return `Fact: "${res.fact || ''}" | Assumption: "${res.assumption || ''}" | Unknown: "${res.unknown || ''}"`;
    }
    if (item.responseType === 'day3_problem_statement') {
      return res.statement || JSON.stringify(res);
    }
    if (item.responseType === 'day3_recommendation_poll') {
      return formatRecommendation(res.recommendation || res).text;
    }
    if (item.responseType === 'day3_post_comparison') {
      return `Day 1: "${res.day1InitialAnswer || ''}" ➔ Day 3: "${res.day3SynthesizedAnswer || ''}"`;
    }
    if (item.responseType === 'chronicle_feedback') {
      return `Rating: ${res.rating}/5 — "${res.favoriteMoment || ''}"`;
    }
    return JSON.stringify(res);
  };

  // Filter candidates
  const filteredCandidates = allCandidates.filter(c => {
    const term = search.toLowerCase();
    const matchSearch = (c.name || '').toLowerCase().includes(term) ||
      (c.phone || '').toLowerCase().includes(term) ||
      (c.day1OpenAnswer || '').toLowerCase().includes(term) ||
      (c.day3ProblemStatement || '').toLowerCase().includes(term);

    if (!matchSearch) return false;
    if (dayFilter === '1') return c.daysCompleted.has(1) || c.day1Instinct || c.day1OpenAnswer;
    if (dayFilter === '2') return c.daysCompleted.has(2) || c.day2Interviewee || c.day2Matrix;
    if (dayFilter === '3') return c.daysCompleted.has(3) || c.day3ProblemStatement || c.day3Recommendation;
    return true;
  });

  // Filter raw logs
  const filteredLogs = rawResponses.filter(log => {
    const term = search.toLowerCase();
    const snippet = formatActivitySnippet(log).toLowerCase();
    const matchSearch = (log.name || '').toLowerCase().includes(term) ||
      (log.phone || '').toLowerCase().includes(term) ||
      snippet.includes(term) ||
      (log.responseType || '').toLowerCase().includes(term);

    if (!matchSearch) return false;
    if (dayFilter !== 'all' && Number(log.dayNumber) !== Number(dayFilter)) return false;
    return true;
  });

  // CSV Export handler
  const handleExportCsv = () => {
    const headers = ['Participant Name', 'WhatsApp Number', 'Day', 'Response Type', 'Submitted Content', 'Timestamp'];
    const rows = rawResponses.map(r => {
      const cleanName = (r.name || 'Anonymous PM').replace(/"/g, '""');
      const cleanPhone = (r.phone || r.whatsappNumber || '').replace(/"/g, '""');
      const day = r.dayNumber || 1;
      const type = (r.responseType || '').replace(/"/g, '""');
      const snippet = formatActivitySnippet(r).replace(/"/g, '""').replace(/\n/g, ' ');
      const time = r.timestamp || '';
      return `"${cleanName}","${cleanPhone}","${day}","${type}","${snippet}","${time}"`;
    });

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ramayana_chronicle_responses_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Copy candidate summary
  const handleCopyCandidate = (c) => {
    const text = [
      `=== RAMAYANA CHRONICLE CANDIDATE DOSSIER ===`,
      `Name: ${c.name}`,
      `WhatsApp: ${c.phone || 'N/A'}`,
      `Days Completed: ${Array.from(c.daysCompleted).join(', ') || '1'}`,
      `Last Active: ${new Date(c.lastSeen).toLocaleString()}`,
      ``,
      `[DAY 1: BASELINE HOOK]`,
      `Instinct Poll: ${formatInstinct(c.day1Instinct).text}`,
      `Problem Diagnosis: ${c.day1OpenAnswer || 'N/A'}`,
      ``,
      `[DAY 2: DISCOVERY MATRIX]`,
      `Interviewee: ${formatInterviewee(c.day2Interviewee).text}`,
      `Fact: ${c.day2Matrix?.fact || 'N/A'}`,
      `Assumption: ${c.day2Matrix?.assumption || 'N/A'}`,
      `Unknown: ${c.day2Matrix?.unknown || 'N/A'}`,
      ``,
      `[DAY 3: SYNTHESIS & REVEAL]`,
      `Problem Statement: ${c.day3ProblemStatement || 'N/A'}`,
      `Recommendation: ${formatRecommendation(c.day3Recommendation).text}`,
      `Evolution (Before): ${c.day3Comparison?.day1InitialAnswer || c.day1OpenAnswer || 'N/A'}`,
      `Evolution (After): ${c.day3Comparison?.day3SynthesizedAnswer || c.day3ProblemStatement || 'N/A'}`,
      `Rating: ${c.rating ? `${c.rating}/5` : 'N/A'}`,
      `Favorite Moment: ${c.favoriteMoment || 'N/A'}`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopyFeedback('Copied dossier to clipboard!');
    setTimeout(() => setCopyFeedback(''), 2500);
  };

  const handleExportBlueStoneCsv = () => {
    const headers = ['Candidate Name', 'Phone', 'Batch', 'Total Questions', 'Initial Questions', 'Diagnostic Questions', 'Premature Questions', 'Last Active'];
    const rows = BLUESTONE_SAMPLE_CANDIDATES.map(c => {
      const initialCount = c.questions.filter(q => q.category === 'initial').length;
      const laterCount = c.questions.filter(q => q.category === 'later').length;
      const irrCount = c.questions.filter(q => q.category === 'irrelevant').length;
      return [
        `"${c.name}"`,
        `"${c.phone}"`,
        `"${c.batch}"`,
        c.questions.length,
        initialCount,
        laterCount,
        irrCount,
        `"${c.lastActive}"`
      ];
    });
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `bluestone_rca_inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportCausewayCsv = () => {
    const headers = ['Candidate Name', 'Phone', 'Estimated Stones', 'Dimensions', 'Calculated Volume', 'Architect Inquiries', 'Submitted Date', 'Score'];
    const rows = CAUSEWAY_SAMPLE_CANDIDATES.map(c => [
      `"${c.name}"`,
      `"${c.phone}"`,
      `"${c.estimatedStones}"`,
      `"${c.dimensions}"`,
      `"${c.calculatedVolume}"`,
      `"${c.architectInquiries}"`,
      `"${c.submittedDate}"`,
      `"${c.score}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `causeway_estimations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading Case Simulator submissions…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

  return (
    <div>
      {/* Submissions Nav Pills for smooth tab switching */}
      <div style={s.card}>
        <SubmissionsNavPills currentTab="chronicle-submissions" onSwitchTab={onSwitchTab} />

        {/* Case Simulator Dropdown Selector */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '0.85rem 1.15rem',
          background: 'var(--muted, #f8fafc)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          marginBottom: '1.25rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '1.25rem' }}>🎮</span>
            <div>
              <div style={{ fontSize: '0.725rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Case Responses Viewer
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--foreground)' }}>
                Select Case Simulator:
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <select
              value={selectedCase}
              onChange={(e) => setSelectedCase(e.target.value)}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '8px',
                border: '2px solid #0f172a',
                background: '#ffffff',
                color: '#0f172a',
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '2px 2px 0px 0px #0f172a'
              }}
            >
              <option value="ramayana">🏹 Ramayana Chronicle (Diagnostic & Discovery)</option>
              <option value="bluestone">💎 BlueStone: Product RCA (Gross Profit Crash)</option>
              <option value="causeway">🪨 Ram Setu Causeway (Stone Estimation Challenge)</option>
            </select>
          </div>
        </div>

        {/* Case 1: Ramayana Chronicle Submissions View */}
        {selectedCase === 'ramayana' && (
          <div>
            {/* Header & Export Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ ...s.cardTitle, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>🏹</span>
                  <span>Ramayana Chronicle Responses</span>
                  <span style={{ ...s.badge, background: '#FEF08A', color: '#854D0E', fontSize: '0.75rem', fontWeight: 800 }}>
                    Live Case Study
                  </span>
                </div>
                <div style={{ fontSize: '0.825rem', color: 'var(--muted-foreground)' }}>
                  Candidate diagnostic submissions, discovery matrix entries, and problem statement recommendations.
                </div>
              </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              onClick={handleExportCsv}
              style={{
                ...s.btn,
                ...s.btnSecondary,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.9rem',
                fontSize: '0.8rem',
              }}
            >
              <span>⬇️</span>
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={load}
              style={{
                ...s.btn,
                ...s.btnSecondary,
                padding: '0.45rem 0.75rem',
                fontSize: '0.8rem',
              }}
              title="Refresh submissions"
            >
              🔄
            </button>
          </div>
        </div>

        {/* Quick KPI Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '0.75rem',
          padding: '1rem',
          background: 'var(--background)',
          borderRadius: '10px',
          border: '1px solid var(--border)',
          marginBottom: '1.25rem'
        }}>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Total Candidates
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--foreground)' }}>
              {totalParticipants}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Day 1 Baseline
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#16a34a' }}>
              {day1Completions}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Day 2 Discovery
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0284c7' }}>
              {day2Completions}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Day 3 Synthesis
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#7c3aed' }}>
              {day3Completions}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Avg Experience Rating
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#d97706' }}>
              {avgRating ? `⭐ ${avgRating}/5` : '—'}
            </div>
          </div>
        </div>

        {/* Toolbar: View Switcher, Day Filter, Search */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <div style={{ background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.2rem', display: 'flex' }}>
              <button
                type="button"
                onClick={() => setViewMode('candidates')}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: viewMode === 'candidates' ? 'var(--primary)' : 'transparent',
                  color: viewMode === 'candidates' ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                  fontWeight: viewMode === 'candidates' ? 700 : 500,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <span>👥</span>
                <span>Candidates Dossier ({allCandidates.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('logs')}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: viewMode === 'logs' ? 'var(--primary)' : 'transparent',
                  color: viewMode === 'logs' ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                  fontWeight: viewMode === 'logs' ? 700 : 500,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <span>📋</span>
                <span>All Activities ({rawResponses.length})</span>
              </button>
            </div>

            <select
              value={dayFilter}
              onChange={(e) => setDayFilter(e.target.value)}
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--border)',
                background: 'var(--background)',
                color: 'var(--foreground)',
                fontSize: '0.8rem',
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Days (1–3)</option>
              <option value="1">Day 1: Hook & Baseline</option>
              <option value="2">Day 2: Discovery Matrix</option>
              <option value="3">Day 3: Synthesis & Reveal</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              style={{ ...s.input, width: '270px', marginBottom: 0 }}
              placeholder="Search candidate, WhatsApp, or response text..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* View 1: Grouped Candidates View */}
        {viewMode === 'candidates' && (
          <div>
            {filteredCandidates.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: 'var(--background)', borderRadius: '12px', border: '1px dashed var(--border)', margin: '1rem 0' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏹</div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--foreground)', marginBottom: '0.35rem' }}>
                  No candidate responses recorded yet
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--muted-foreground)', maxWidth: '440px', margin: '0 auto 1.25rem auto', lineHeight: '1.45' }}>
                  Student and visitor product decisions from the Ramayana Chronicle will automatically synchronize here in real time.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const demo = [
                      {
                        pageId: 'DEMO_1',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 1,
                        responseType: 'day1_poll_instinct',
                        responseData: { selectedInstinct: 'B' },
                        timestamp: '2026-11-05T09:30:00.000Z'
                      },
                      {
                        pageId: 'DEMO_2',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 1,
                        responseType: 'day1_open_problem',
                        responseData: { problemAnswer: 'The King believes it is an heir crisis, but it is an institutional trust and delegation problem.' },
                        timestamp: '2026-11-05T09:35:00.000Z'
                      },
                      {
                        pageId: 'DEMO_3',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 2,
                        responseType: 'day2_interview_click',
                        responseData: { speaker: 'minister' },
                        timestamp: '2026-11-05T10:00:00.000Z'
                      },
                      {
                        pageId: 'DEMO_4',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 2,
                        responseType: 'day2_discovery_matrix',
                        responseData: {
                          fact: 'No direct biological heir exists; ministers fear external sovereign vulnerability.',
                          assumption: 'The populace will immediately revolt if an interim succession council is named.',
                          unknown: 'Whether neighboring kingdoms have military readiness or just opportunism.'
                        },
                        timestamp: '2026-11-05T10:15:00.000Z'
                      },
                      {
                        pageId: 'DEMO_5',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 3,
                        responseType: 'day3_problem_statement',
                        responseData: { statement: 'Ayodhya lacks an institutional succession protocol, creating royal anxiety and public uncertainty.' },
                        timestamp: '2026-11-05T11:00:00.000Z'
                      },
                      {
                        pageId: 'DEMO_6',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 3,
                        responseType: 'day3_recommendation_poll',
                        responseData: { recommendation: 'B' },
                        timestamp: '2026-11-05T11:10:00.000Z'
                      },
                      {
                        pageId: 'DEMO_7',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 3,
                        responseType: 'day3_post_comparison',
                        responseData: {
                          day1InitialAnswer: 'The King thinks he has no successor.',
                          day3SynthesizedAnswer: 'Ayodhya lacks an institutional succession protocol.'
                        },
                        timestamp: '2026-11-05T11:15:00.000Z'
                      },
                      {
                        pageId: 'DEMO_8',
                        visitorId: '9876543210',
                        name: 'Sanket Agarwal',
                        phone: '+91 9876543210',
                        whatsappNumber: '+91 9876543210',
                        dayNumber: 3,
                        responseType: 'chronicle_feedback',
                        responseData: {
                          rating: 5,
                          favoriteMoment: 'The conflicting signals between the anxious King and calm Minister Sumantra!'
                        },
                        timestamp: '2026-11-05T11:20:00.000Z'
                      },
                      {
                        pageId: 'DEMO_9',
                        visitorId: '9820012345',
                        name: 'Priya Sharma',
                        phone: '+91 9820012345',
                        whatsappNumber: '+91 9820012345',
                        dayNumber: 1,
                        responseType: 'day1_poll_instinct',
                        responseData: { selectedInstinct: 'C' },
                        timestamp: '2026-11-05T11:45:00.000Z'
                      },
                      {
                        pageId: 'DEMO_10',
                        visitorId: '9820012345',
                        name: 'Priya Sharma',
                        phone: '+91 9820012345',
                        whatsappNumber: '+91 9820012345',
                        dayNumber: 1,
                        responseType: 'day1_open_problem',
                        responseData: { problemAnswer: 'The King is conflating his personal desire for parenthood with state succession strategy.' },
                        timestamp: '2026-11-05T11:50:00.000Z'
                      }
                    ];
                    setRawResponses(demo);
                    localStorage.setItem('pmx_chronicle_all_submissions', JSON.stringify(demo));
                  }}
                  style={{
                    ...s.btn,
                    ...s.btnSecondary,
                    padding: '0.5rem 1.15rem',
                    fontSize: '0.825rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <span>✨</span>
                  <span>Load Demo Submissions</span>
                </button>
              </div>
            ) : (
              <div className="responsive-table-container">
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>Candidate</th>
                      <th style={s.th}>Stages</th>
                      <th style={s.th}>Day 1 Baseline</th>
                      <th style={s.th}>Day 2 Discovery</th>
                      <th style={s.th}>Day 3 Synthesis</th>
                      <th style={s.th}>Last Active</th>
                      <th style={{ ...s.th, textAlign: 'right' }}>Dossier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCandidates.map((cand) => {
                      const instinctInfo = cand.day1Instinct ? formatInstinct(cand.day1Instinct) : null;
                      const interviewInfo = cand.day2Interviewee ? formatInterviewee(cand.day2Interviewee) : null;
                      const cleanWa = (cand.phone || '').replace(/[^0-9]/g, '');
                      const waLink = cleanWa ? `https://wa.me/${cleanWa.length === 10 ? '91' + cleanWa : cleanWa}` : null;

                      return (
                        <tr key={cand.id}>
                          {/* Candidate info + WhatsApp link */}
                          <td style={s.td}>
                            <div style={{ fontWeight: 700, color: 'var(--foreground)', fontSize: '0.9rem' }}>
                              {cand.name}
                            </div>
                            {cand.phone ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                                <span style={{ fontSize: '0.775rem', color: 'var(--muted-foreground)' }}>
                                  {cand.phone}
                                </span>
                                {waLink && (
                                  <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                      fontSize: '0.7rem',
                                      fontWeight: 700,
                                      color: '#15803d',
                                      background: '#dcfce7',
                                      padding: '0.15rem 0.45rem',
                                      borderRadius: '4px',
                                      textDecoration: 'none',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.2rem'
                                    }}
                                  >
                                    <span>💬</span>
                                    <span>WhatsApp</span>
                                  </a>
                                )}
                              </div>
                            ) : (
                              <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>No Phone</div>
                            )}
                          </td>

                          {/* Stages completed */}
                          <td style={s.td}>
                            <div style={{ display: 'flex', gap: '0.3rem' }}>
                              {[1, 2, 3].map((d) => {
                                const isDone = cand.daysCompleted.has(d) ||
                                  (d === 1 && (cand.day1Instinct || cand.day1OpenAnswer)) ||
                                  (d === 2 && (cand.day2Interviewee || cand.day2Matrix)) ||
                                  (d === 3 && (cand.day3ProblemStatement || cand.day3Recommendation));
                                return (
                                  <span
                                    key={d}
                                    style={{
                                      padding: '0.15rem 0.45rem',
                                      borderRadius: '4px',
                                      fontSize: '0.7rem',
                                      fontWeight: 700,
                                      background: isDone ? '#dcfce7' : '#f1f5f9',
                                      color: isDone ? '#15803d' : '#94a3b8',
                                      border: isDone ? '1px solid #bbf7d0' : '1px solid #e2e8f0'
                                    }}
                                  >
                                    D{d}
                                  </span>
                                );
                              })}
                            </div>
                          </td>

                          {/* Day 1: Instinct & Open Answer */}
                          <td style={{ ...s.td, maxWidth: '240px' }}>
                            {instinctInfo ? (
                              <div style={{ marginBottom: '0.25rem' }}>
                                <span style={{
                                  padding: '0.15rem 0.45rem',
                                  borderRadius: '4px',
                                  fontSize: '0.7rem',
                                  fontWeight: 700,
                                  background: instinctInfo.badgeBg,
                                  color: instinctInfo.textColor,
                                }}>
                                  {instinctInfo.text}
                                </span>
                              </div>
                            ) : null}
                            {cand.day1OpenAnswer ? (
                              <div style={{
                                fontSize: '0.775rem',
                                color: 'var(--foreground)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}>
                                “{cand.day1OpenAnswer}”
                              </div>
                            ) : (!instinctInfo && <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>—</span>)}
                          </td>

                          {/* Day 2: Interview choice & Matrix */}
                          <td style={{ ...s.td, maxWidth: '200px' }}>
                            {interviewInfo ? (
                              <div>
                                <div style={{ fontWeight: 600, fontSize: '0.8rem' }}>
                                  {interviewInfo.text}
                                </div>
                                {cand.day2Matrix ? (
                                  <div style={{ fontSize: '0.7rem', color: '#0369a1', fontWeight: 600, marginTop: '0.15rem' }}>
                                    ✓ Discovery Matrix Logged
                                  </div>
                                ) : null}
                              </div>
                            ) : (
                              <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>—</span>
                            )}
                          </td>

                          {/* Day 3: Statement & Rec */}
                          <td style={{ ...s.td, maxWidth: '220px' }}>
                            {cand.day3ProblemStatement ? (
                              <div style={{
                                fontSize: '0.775rem',
                                fontWeight: 600,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}>
                                “{cand.day3ProblemStatement}”
                              </div>
                            ) : null}
                            {cand.day3Recommendation ? (
                              <div style={{ marginTop: '0.2rem' }}>
                                <span style={{
                                  padding: '0.1rem 0.4rem',
                                  borderRadius: '4px',
                                  fontSize: '0.675rem',
                                  fontWeight: 700,
                                  background: formatRecommendation(cand.day3Recommendation).badgeBg,
                                  color: formatRecommendation(cand.day3Recommendation).textColor
                                }}>
                                  {formatRecommendation(cand.day3Recommendation).text}
                                </span>
                              </div>
                            ) : null}
                            {!cand.day3ProblemStatement && !cand.day3Recommendation && (
                              <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>—</span>
                            )}
                          </td>

                          {/* Last Active */}
                          <td style={{ ...s.td, fontSize: '0.775rem', color: 'var(--muted-foreground)' }}>
                            {cand.lastSeen ? new Date(cand.lastSeen).toLocaleDateString() : '—'}
                          </td>

                          {/* Action: Open dossier modal */}
                          <td style={{ ...s.td, textAlign: 'right' }}>
                            <button
                              type="button"
                              onClick={() => setSelectedCandidate(cand)}
                              style={{
                                ...s.btn,
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.775rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem'
                              }}
                            >
                              <span>👁️</span>
                              <span>Dossier</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* View 2: Raw Activity Log View */}
        {viewMode === 'logs' && (
          <div>
            {filteredLogs.length === 0 ? (
              <p style={{ color: 'var(--muted-foreground)', textAlign: 'center', padding: '2rem 0' }}>
                No activity logs found matching your filter.
              </p>
            ) : (
              <div className="responsive-table-container">
                <table style={s.table}>
                  <thead>
                    <tr>
                      <th style={s.th}>Participant</th>
                      <th style={s.th}>Day</th>
                      <th style={s.th}>Activity</th>
                      <th style={s.th}>Submitted Content</th>
                      <th style={s.th}>Timestamp</th>
                      <th style={{ ...s.th, textAlign: 'right' }}>Inspect</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLogs.map((log, idx) => (
                      <tr key={log.pageId || idx}>
                        <td style={s.td}>
                          <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{log.name || 'Anonymous PM'}</div>
                          {log.phone && <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{log.phone}</div>}
                        </td>
                        <td style={s.td}>
                          <span style={{
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            fontWeight: 700,
                            fontSize: '0.725rem',
                            background: log.dayNumber === 1 ? '#fee2e2' : (log.dayNumber === 2 ? '#e0f2fe' : '#fef3c7'),
                            color: log.dayNumber === 1 ? '#991b1b' : (log.dayNumber === 2 ? '#075985' : '#92400e'),
                          }}>
                            Day {log.dayNumber || 1}
                          </span>
                        </td>
                        <td style={{ ...s.td, fontWeight: 600, fontSize: '0.8rem' }}>
                          {formatActivityName(log.responseType)}
                        </td>
                        <td style={{ ...s.td, maxWidth: '340px' }}>
                          <div style={{ fontSize: '0.8rem', color: 'var(--foreground)', lineHeight: '1.4' }}>
                            {formatActivitySnippet(log)}
                          </div>
                        </td>
                        <td style={{ ...s.td, fontSize: '0.775rem', color: 'var(--muted-foreground)' }}>
                          {log.timestamp ? new Date(log.timestamp).toLocaleString() : '—'}
                        </td>
                        <td style={{ ...s.td, textAlign: 'right' }}>
                          <button
                            type="button"
                            onClick={() => setActiveLogModal(log)}
                            style={{
                              ...s.btn,
                              ...s.btnSecondary,
                              padding: '0.3rem 0.65rem',
                              fontSize: '0.75rem'
                            }}
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    )}

    {/* Case 2: BlueStone Product RCA Submissions View */}
    {selectedCase === 'bluestone' && (() => {
      const candidates = BLUESTONE_SAMPLE_CANDIDATES;
      const allQuestionsCount = candidates.reduce((acc, c) => acc + c.questions.length, 0);
      const initialCount = candidates.reduce((acc, c) => acc + c.questions.filter(q => q.category === 'initial').length, 0);
      const laterCount = candidates.reduce((acc, c) => acc + c.questions.filter(q => q.category === 'later').length, 0);
      const irrCount = candidates.reduce((acc, c) => acc + c.questions.filter(q => q.category === 'irrelevant').length, 0);
      const qualityScore = allQuestionsCount > 0 ? Math.round((initialCount / allQuestionsCount) * 100) : 0;

      const filtered = candidates.filter(c => {
        const term = bsSearch.toLowerCase();
        const matchSearch = (c.name || '').toLowerCase().includes(term) ||
          (c.phone || '').toLowerCase().includes(term) ||
          c.questions.some(q => q.text.toLowerCase().includes(term));
        if (!matchSearch) return false;
        if (bsFilter === 'initial') return c.questions.some(q => q.category === 'initial');
        if (bsFilter === 'later') return c.questions.some(q => q.category === 'later');
        if (bsFilter === 'irrelevant') return c.questions.some(q => q.category === 'irrelevant');
        return true;
      });

      return (
        <div>
          {/* Header & Export Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ ...s.cardTitle, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>💎</span>
                <span>BlueStone Product RCA Responses</span>
                <span style={{ ...s.badge, background: '#DCFCE7', color: '#166534', fontSize: '0.75rem', fontWeight: 800 }}>
                  Interactive RCA
                </span>
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--muted-foreground)' }}>
                Candidate clarifying question logs, inquiry scoping breakdown, and preliminary diagnostic evaluations.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleExportBlueStoneCsv}
                style={{
                  ...s.btn,
                  ...s.btnSecondary,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.8rem',
                }}
              >
                <span>⬇️</span>
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Quick KPI Stats Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0.75rem',
            padding: '1rem',
            background: 'var(--background)',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            marginBottom: '1.25rem'
          }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Total Candidates
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--foreground)' }}>
                {candidates.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Questions Asked
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#188ab2' }}>
                {allQuestionsCount}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Initial (Scoping)
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#16a34a' }}>
                {initialCount}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Diagnostic / Premature
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#d97706' }}>
                {laterCount + irrCount}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Scoping Quality
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#7c3aed' }}>
                {qualityScore}%
              </div>
            </div>
          </div>

          {/* Toolbar: Category Filters & Search */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: `All Candidates (${candidates.length})` },
                { id: 'initial', label: '🟢 Initial Only' },
                { id: 'later', label: '🟡 Diagnostic Only' },
                { id: 'irrelevant', label: '🔴 Premature Only' }
              ].map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setBsFilter(f.id)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    border: bsFilter === f.id ? '1px solid var(--primary)' : '1px solid var(--border)',
                    background: bsFilter === f.id ? 'var(--primary)' : 'var(--background)',
                    color: bsFilter === f.id ? 'var(--primary-foreground)' : 'var(--muted-foreground)',
                    fontWeight: bsFilter === f.id ? 700 : 500,
                    fontSize: '0.8rem',
                    cursor: 'pointer'
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                style={{ ...s.input, width: '270px', marginBottom: 0 }}
                placeholder="Search candidate or question text..."
                value={bsSearch}
                onChange={(e) => setBsSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Candidates Table */}
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Candidate</th>
                  <th style={s.th}>Inquiries</th>
                  <th style={s.th}>Initial Scoping Questions</th>
                  <th style={s.th}>Diagnostic / Premature</th>
                  <th style={s.th}>Last Active</th>
                  <th style={{ ...s.th, textAlign: 'right' }}>Dossier</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(cand => {
                  const initialQs = cand.questions.filter(q => q.category === 'initial');
                  const otherQs = cand.questions.filter(q => q.category !== 'initial');

                  return (
                    <tr key={cand.id}>
                      <td style={s.td}>
                        <div style={{ fontWeight: 700, color: 'var(--foreground)' }}>{cand.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.15rem' }}>
                          <span>{cand.phone}</span>
                          {cand.cleanPhone && (
                            <a
                              href={`https://wa.me/${cand.cleanPhone}`}
                              target="_blank"
                              rel="noreferrer"
                              style={{ color: '#16a34a', textDecoration: 'none', fontWeight: 700, fontSize: '0.7rem' }}
                            >
                              💬 WhatsApp
                            </a>
                          )}
                        </div>
                      </td>

                      <td style={s.td}>
                        <span style={{
                          padding: '0.2rem 0.6rem',
                          borderRadius: '999px',
                          background: '#f1f5f9',
                          border: '1px solid #cbd5e1',
                          fontWeight: 800,
                          fontSize: '0.75rem',
                          color: '#0f172a'
                        }}>
                          {cand.questions.length} questions
                        </span>
                      </td>

                      <td style={{ ...s.td, maxWidth: '280px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {initialQs.slice(0, 2).map((q, idx) => (
                            <span
                              key={idx}
                              title={q.text}
                              style={{
                                fontSize: '0.725rem',
                                fontWeight: 600,
                                color: '#166534',
                                background: '#dcfce7',
                                padding: '0.15rem 0.45rem',
                                borderRadius: '4px',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                              }}
                            >
                              🟢 {q.text}
                            </span>
                          ))}
                          {initialQs.length > 2 && (
                            <span style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>
                              +{initialQs.length - 2} more initial questions
                            </span>
                          )}
                        </div>
                      </td>

                      <td style={{ ...s.td, maxWidth: '260px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {otherQs.slice(0, 2).map((q, idx) => (
                            <span
                              key={idx}
                              title={q.text}
                              style={{
                                fontSize: '0.725rem',
                                fontWeight: 600,
                                color: q.category === 'later' ? '#854d0e' : '#991b1b',
                                background: q.category === 'later' ? '#fef9c3' : '#fee2e2',
                                padding: '0.15rem 0.45rem',
                                borderRadius: '4px',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                              }}
                            >
                              {q.category === 'later' ? '🟡' : '🔴'} {q.text}
                            </span>
                          ))}
                          {otherQs.length === 0 && (
                            <span style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>None (Clean Scoping)</span>
                          )}
                        </div>
                      </td>

                      <td style={{ ...s.td, fontSize: '0.775rem', color: 'var(--muted-foreground)' }}>
                        {cand.lastActive}
                      </td>

                      <td style={{ ...s.td, textAlign: 'right' }}>
                        <button
                          type="button"
                          onClick={() => setSelectedBlueStoneCandidate(cand)}
                          style={{
                            ...s.btn,
                            padding: '0.35rem 0.75rem',
                            fontSize: '0.775rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <span>👁️</span>
                          <span>Dossier</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      );
    })()}

    {/* Case 3: Causeway Estimation Submissions View */}
    {selectedCase === 'causeway' && (() => {
      const candidates = CAUSEWAY_SAMPLE_CANDIDATES.filter(c => {
        const term = cwSearch.toLowerCase();
        return (c.name || '').toLowerCase().includes(term) ||
          (c.phone || '').toLowerCase().includes(term) ||
          c.estimatedStones.toLowerCase().includes(term);
      });

      return (
        <div>
          {/* Header & Export Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ ...s.cardTitle, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>🪨</span>
                <span>Ram Setu Causeway Responses</span>
                <span style={{ ...s.badge, background: '#FEF08A', color: '#854D0E', fontSize: '0.75rem', fontWeight: 800 }}>
                  Estimation Challenge
                </span>
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--muted-foreground)' }}>
                Candidate 3D dimensional guesstimates, stone volume calculations, and leaderboard submissions.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <button
                type="button"
                onClick={handleExportCausewayCsv}
                style={{
                  ...s.btn,
                  ...s.btnSecondary,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.8rem',
                }}
              >
                <span>⬇️</span>
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Quick KPI Stats Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '0.75rem',
            padding: '1rem',
            background: 'var(--background)',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            marginBottom: '1.25rem'
          }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Total Candidates
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--foreground)' }}>
                {candidates.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Median Estimation
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0284c7' }}>
                18.95M Stones
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Avg Length
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#16a34a' }}>
                47.75 km
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
                Leaderboard Score
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#d97706' }}>
                92.5/100
              </div>
            </div>
          </div>

          {/* Search Toolbar */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.25rem' }}>
            <input
              style={{ ...s.input, width: '270px', marginBottom: 0 }}
              placeholder="Search candidate or stone estimate..."
              value={cwSearch}
              onChange={(e) => setCwSearch(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Candidate</th>
                  <th style={s.th}>Estimated Stones</th>
                  <th style={s.th}>Assumed Dimensions</th>
                  <th style={s.th}>Calculated Volume</th>
                  <th style={s.th}>Submitted Date</th>
                  <th style={{ ...s.th, textAlign: 'right' }}>Breakdown</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map(cand => (
                  <tr key={cand.id}>
                    <td style={s.td}>
                      <div style={{ fontWeight: 700, color: 'var(--foreground)' }}>{cand.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.15rem' }}>
                        {cand.phone}
                      </div>
                    </td>

                    <td style={s.td}>
                      <span style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        background: '#fef08a',
                        color: '#854d0e',
                        fontWeight: 800,
                        fontSize: '0.8rem'
                      }}>
                        🪨 {cand.estimatedStones}
                      </span>
                    </td>

                    <td style={{ ...s.td, fontSize: '0.8rem', fontWeight: 600 }}>
                      {cand.dimensions}
                    </td>

                    <td style={{ ...s.td, fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
                      {cand.calculatedVolume}
                    </td>

                    <td style={{ ...s.td, fontSize: '0.775rem', color: 'var(--muted-foreground)' }}>
                      {cand.submittedDate}
                    </td>

                    <td style={{ ...s.td, textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => setSelectedCausewayCandidate(cand)}
                        style={{
                          ...s.btn,
                          padding: '0.35rem 0.75rem',
                          fontSize: '0.775rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <span>👁️</span>
                        <span>Breakdown</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    })()}

      {/* Candidate Dossier Modal */}
      {selectedCandidate && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1.25rem',
          boxSizing: 'border-box'
        }}>
          <div style={{
            background: 'var(--card, #ffffff)',
            borderRadius: '16px',
            padding: '1.75rem',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '90vh',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '2px solid var(--border, #e2e8f0)'
          }}>
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.25rem',
              borderBottom: '1px solid var(--border, #e2e8f0)',
              paddingBottom: '1rem',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: '#FEF08A',
                  color: '#141413',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1.5px solid #141413'
                }}>
                  🏹
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
                    {selectedCandidate.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
                      {selectedCandidate.phone || 'No phone provided'}
                    </span>
                    {selectedCandidate.cleanPhone && (
                      <a
                        href={`https://wa.me/${selectedCandidate.cleanPhone.length === 10 ? '91' + selectedCandidate.cleanPhone : selectedCandidate.cleanPhone}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: '0.725rem',
                          fontWeight: 700,
                          color: '#15803d',
                          background: '#dcfce7',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                      >
                        <span>💬</span>
                        <span>Chat on WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                style={{
                  background: 'var(--muted, #f1f5f9)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  color: 'var(--foreground)'
                }}
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingRight: '0.25rem' }}>
              {/* Day 1 Section */}
              <div style={{
                background: 'var(--background)',
                borderRadius: '10px',
                padding: '1.1rem',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#b91c1c' }}>
                    🎬 Drop 1: Hook & Baseline Decision (Day 1)
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Nov 5 (Dawn at Ayodhya)</span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                    POLL: FIRST INSTINCT UPON SUMMONS
                  </div>
                  {selectedCandidate.day1Instinct ? (
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      background: formatInstinct(selectedCandidate.day1Instinct).badgeBg,
                      color: formatInstinct(selectedCandidate.day1Instinct).textColor,
                      display: 'inline-block'
                    }}>
                      {formatInstinct(selectedCandidate.day1Instinct).text}
                    </span>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No poll answered</span>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                    OPEN QUESTION: “IN ONE LINE, WHAT DO YOU THINK THE REAL PROBLEM IS?”
                  </div>
                  {selectedCandidate.day1OpenAnswer ? (
                    <div style={{
                      padding: '0.75rem',
                      background: 'var(--card)',
                      borderRadius: '8px',
                      borderLeft: '4px solid #ef4444',
                      fontSize: '0.85rem',
                      color: 'var(--foreground)',
                      fontStyle: 'italic',
                      lineHeight: '1.45'
                    }}>
                      “{selectedCandidate.day1OpenAnswer}”
                    </div>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No initial diagnosis submitted</span>
                  )}
                </div>
              </div>

              {/* Day 2 Section */}
              <div style={{
                background: 'var(--background)',
                borderRadius: '10px',
                padding: '1.1rem',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0369a1' }}>
                    🔍 Drop 2: Stakeholder Discovery (Day 2)
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Nov 6 (Courtyard Interviews)</span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                    FIRST INTERVIEW SELECTED
                  </div>
                  {selectedCandidate.day2Interviewee ? (
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      background: '#e0f2fe',
                      color: '#0369a1',
                      display: 'inline-block'
                    }}>
                      {formatInterviewee(selectedCandidate.day2Interviewee).text} ({formatInterviewee(selectedCandidate.day2Interviewee).role})
                    </span>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No interview selected yet</span>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.35rem' }}>
                    DISCOVERY MATRIX: FACT / ASSUMPTION / UNKNOWN
                  </div>
                  {selectedCandidate.day2Matrix ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem' }}>
                      <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid #bbf7d0' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#15803d', marginBottom: '0.2rem' }}>🟢 FACT</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)' }}>{selectedCandidate.day2Matrix.fact || '—'}</div>
                      </div>
                      <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid #fef08a' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#854d0e', marginBottom: '0.2rem' }}>🟡 ASSUMPTION</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)' }}>{selectedCandidate.day2Matrix.assumption || '—'}</div>
                      </div>
                      <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#1e40af', marginBottom: '0.2rem' }}>🔵 UNKNOWN</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)' }}>{selectedCandidate.day2Matrix.unknown || '—'}</div>
                      </div>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No discovery matrix recorded</span>
                  )}
                </div>
              </div>

              {/* Day 3 Section */}
              <div style={{
                background: 'var(--background)',
                borderRadius: '10px',
                padding: '1.1rem',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6d28d9' }}>
                    💡 Drop 3: Synthesis & Framework Reveal (Day 3)
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Nov 7 (Final Council)</span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                    1-SENTENCE SYNTHESIZED PROBLEM STATEMENT
                  </div>
                  {selectedCandidate.day3ProblemStatement ? (
                    <div style={{
                      padding: '0.75rem',
                      background: 'var(--card)',
                      borderRadius: '8px',
                      borderLeft: '4px solid #8b5cf6',
                      fontSize: '0.85rem',
                      color: 'var(--foreground)',
                      fontWeight: 600,
                      lineHeight: '1.45'
                    }}>
                      “{selectedCandidate.day3ProblemStatement}”
                    </div>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No synthesized problem statement submitted</span>
                  )}
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                    RECOMMENDATION
                  </div>
                  {selectedCandidate.day3Recommendation ? (
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      background: formatRecommendation(selectedCandidate.day3Recommendation).badgeBg,
                      color: formatRecommendation(selectedCandidate.day3Recommendation).textColor,
                      display: 'inline-block'
                    }}>
                      {formatRecommendation(selectedCandidate.day3Recommendation).text}
                    </span>
                  ) : (
                    <span style={{ color: 'var(--muted-foreground)', fontSize: '0.8rem' }}>No recommendation poll selected</span>
                  )}
                </div>

                {/* Pre vs Post comparison */}
                {selectedCandidate.day3Comparison && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.35rem' }}>
                      BEFORE VS. AFTER DISCOVERY DIAGNOSIS
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                      <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#ef4444', marginBottom: '0.2rem' }}>BEFORE (DAY 1)</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)', fontStyle: 'italic' }}>
                          “{selectedCandidate.day3Comparison.day1InitialAnswer || selectedCandidate.day1OpenAnswer || '—'}”
                        </div>
                      </div>
                      <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10b981', marginBottom: '0.2rem' }}>AFTER (DAY 3)</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)', fontWeight: 600 }}>
                          “{selectedCandidate.day3Comparison.day3SynthesizedAnswer || selectedCandidate.day3ProblemStatement || '—'}”
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Feedback */}
                {(selectedCandidate.rating || selectedCandidate.favoriteMoment) && (
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: '0.25rem' }}>
                      CANDIDATE EXPERIENCE FEEDBACK
                    </div>
                    <div style={{ padding: '0.6rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid var(--border)' }}>
                      {selectedCandidate.rating && (
                        <div style={{ fontWeight: 700, color: '#d97706', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                          Rating: {'⭐'.repeat(Number(selectedCandidate.rating))} ({selectedCandidate.rating}/5)
                        </div>
                      )}
                      {selectedCandidate.favoriteMoment && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--foreground)' }}>
                          <strong>Favorite moment:</strong> “{selectedCandidate.favoriteMoment}”
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1.25rem',
              borderTop: '1px solid var(--border, #e2e8f0)',
              paddingTop: '1rem',
              flexShrink: 0
            }}>
              <div>
                {copyFeedback && (
                  <span style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 700 }}>
                    ✓ {copyFeedback}
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => handleCopyCandidate(selectedCandidate)}
                  style={{
                    ...s.btn,
                    ...s.btnSecondary,
                    fontSize: '0.8rem',
                    padding: '0.5rem 0.9rem'
                  }}
                >
                  📋 Copy Dossier
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCandidate(null)}
                  style={{
                    ...s.btn,
                    fontSize: '0.8rem',
                    padding: '0.5rem 0.9rem'
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Raw Activity Inspector Modal */}
      {activeLogModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1rem'
        }}>
          <div style={{
            background: 'var(--card, #ffffff)',
            borderRadius: '16px',
            padding: '1.5rem',
            width: '100%',
            maxWidth: '520px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
              <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>
                {formatActivityName(activeLogModal.responseType)}
              </h4>
              <button
                type="button"
                onClick={() => setActiveLogModal(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div>
                <strong>Candidate:</strong> {activeLogModal.name || 'Anonymous PM'}
              </div>
              {activeLogModal.phone && (
                <div>
                  <strong>WhatsApp Phone:</strong> {activeLogModal.phone}
                </div>
              )}
              <div>
                <strong>Day:</strong> Day {activeLogModal.dayNumber || 1}
              </div>
              <div>
                <strong>Action:</strong> {activeLogModal.responseType}
              </div>
              <div>
                <strong>Submitted Content:</strong>
                <pre style={{
                  background: 'var(--background)',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border)',
                  overflowX: 'auto',
                  fontSize: '0.75rem',
                  marginTop: '0.35rem',
                  whiteSpace: 'pre-wrap'
                }}>
                  {typeof activeLogModal.responseData === 'string'
                    ? activeLogModal.responseData
                    : JSON.stringify(activeLogModal.responseData, null, 2)}
                </pre>
              </div>
              <div>
                <strong>Timestamp:</strong> {activeLogModal.timestamp ? new Date(activeLogModal.timestamp).toLocaleString() : '—'}
              </div>
            </div>

            <div style={{ textAlign: 'right', marginTop: '1.25rem' }}>
              <button
                type="button"
                onClick={() => setActiveLogModal(null)}
                style={{ ...s.btn, fontSize: '0.8rem' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BlueStone Candidate Inquiries Modal */}
      {selectedBlueStoneCandidate && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1.25rem',
          boxSizing: 'border-box'
        }}>
          <div style={{
            background: 'var(--card, #ffffff)',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '90vh',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '2px solid var(--border, #e2e8f0)'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#DCFCE7', color: '#166534', fontWeight: 800, fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #166534' }}>
                  💎
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
                    {selectedBlueStoneCandidate.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.2rem' }}>
                    {selectedBlueStoneCandidate.phone} · {selectedBlueStoneCandidate.batch}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlueStoneCandidate(null)}
                style={{ ...s.btn, ...s.btnSecondary, padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}
              >
                ✕
              </button>
            </div>

            {/* Questions Transcript */}
            <div style={{ overflowY: 'auto', flex: 1, paddingRight: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted-foreground)' }}>
                Clarifying Questions Logged ({selectedBlueStoneCandidate.questions.length})
              </div>

              {selectedBlueStoneCandidate.questions.map((q, idx) => (
                <div key={idx} style={{ padding: '0.9rem', borderRadius: '10px', background: 'var(--background)', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--foreground)' }}>
                      #{idx + 1}. {q.text}
                    </div>
                    <span style={{
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.675rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      background: q.category === 'initial' ? '#dcfce7' : (q.category === 'later' ? '#fef9c3' : '#fee2e2'),
                      color: q.category === 'initial' ? '#166534' : (q.category === 'later' ? '#854d0e' : '#991b1b'),
                      whiteSpace: 'nowrap'
                    }}>
                      {q.category === 'initial' ? '🟢 Ask Initially' : (q.category === 'later' ? '🟡 Ask Later' : '🔴 Premature')}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.825rem', color: 'var(--foreground)', marginBottom: '0.5rem', lineHeight: '1.45' }}>
                    {q.answer}
                  </div>

                  {q.why && (
                    <div style={{ padding: '0.5rem 0.75rem', background: 'var(--card)', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '0.75rem', color: '#475569', fontStyle: 'italic' }}>
                      <strong style={{ fontStyle: 'normal', color: 'var(--foreground)' }}>PM Interview Evaluation:</strong> {q.why}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <button
                type="button"
                onClick={() => setSelectedBlueStoneCandidate(null)}
                style={{ ...s.btn, fontSize: '0.8rem', padding: '0.5rem 1rem' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Causeway Candidate Breakdown Modal */}
      {selectedCausewayCandidate && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.55)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1.25rem',
          boxSizing: 'border-box'
        }}>
          <div style={{
            background: 'var(--card, #ffffff)',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '560px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            border: '2px solid var(--border, #e2e8f0)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#FEF08A', color: '#854D0E', fontWeight: 800, fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #854D0E' }}>
                  🪨
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: 'var(--foreground)' }}>
                    {selectedCausewayCandidate.name}
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
                    Score: {selectedCausewayCandidate.score} · {selectedCausewayCandidate.submittedDate}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCausewayCandidate(null)}
                style={{ ...s.btn, ...s.btnSecondary, padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <div style={{ padding: '0.85rem', borderRadius: '8px', background: 'var(--background)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--muted-foreground)', textTransform: 'uppercase' }}>ESTIMATED TOTAL STONES</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0284c7', marginTop: '0.2rem' }}>{selectedCausewayCandidate.estimatedStones}</div>
              </div>
              <div style={{ padding: '0.85rem', borderRadius: '8px', background: 'var(--background)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--muted-foreground)', textTransform: 'uppercase' }}>DIMENSIONAL BREAKDOWN</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--foreground)', marginTop: '0.2rem' }}>{selectedCausewayCandidate.dimensions}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '0.15rem' }}>Total Volume: {selectedCausewayCandidate.calculatedVolume}</div>
              </div>
              <div style={{ padding: '0.85rem', borderRadius: '8px', background: 'var(--background)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--muted-foreground)', textTransform: 'uppercase' }}>ARCHITECT CONSULTATION</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--foreground)', marginTop: '0.2rem' }}>{selectedCausewayCandidate.architectInquiries}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <button
                type="button"
                onClick={() => setSelectedCausewayCandidate(null)}
                style={{ ...s.btn, fontSize: '0.8rem', padding: '0.5rem 1rem' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

// Leads Tab
function LeadsTab() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const { data } = await adminGetLeads();
      setLeads(data.leads || []);
    } catch {
      setError('Failed to load leads.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = leads.filter((lead) => {
    const term = search.toLowerCase();
    return (
      (lead.name || '').toLowerCase().includes(term) ||
      (lead.email || '').toLowerCase().includes(term) ||
      (lead.phone || '').toLowerCase().includes(term)
    );
  });

  if (loading) return <p style={{ color: 'var(--muted-foreground)' }}>Loading…</p>;
  if (error) return <p style={{ color: 'var(--destructive)' }}>{error}</p>;

  return (
    <div>
      <div style={s.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={s.cardTitle}>Landing Page Leads ({leads.length})</div>
          <input
            style={{ ...s.input, width: '250px', marginBottom: 0 }}
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {leads.length === 0 ? (
          <p style={{ color: 'var(--muted-foreground)' }}>No leads submitted yet.</p>
        ) : (
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Name</th>
                  <th style={s.th}>Email</th>
                  <th style={s.th}>Phone</th>
                  <th style={s.th}>Source</th>
                  <th style={s.th}>Submitted</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead, i) => (
                  <tr key={lead.enrollmentId || i}>
                    <td style={s.td}>
                      <div style={{ fontWeight: 600 }}>{lead.name || '—'}</div>
                    </td>
                    <td style={s.td}>{lead.email || '—'}</td>
                    <td style={s.td}>{lead.phone || '—'}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...s.badgeInfo }}>
                        {lead.masterclassId || 'default'}
                      </span>
                    </td>
                    <td style={s.td}>
                      {lead.timestamp ? new Date(lead.timestamp).toLocaleString() : '—'}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ ...s.td, textAlign: 'center', color: 'var(--muted-foreground)' }}>
                      No matches found for "{search}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function formatImageUrl(url) {
  if (!url) return '';
  let clean = url.trim();

  // Strip wrapping quotes if present
  if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
    clean = clean.slice(1, -1).trim();
  }

  // Handle Google Drive links
  if (clean.includes('drive.google.com')) {
    const matchFileD = clean.match(/\/file\/d\/([^/?]+)/);
    if (matchFileD && matchFileD[1]) {
      return `https://lh3.googleusercontent.com/d/${matchFileD[1]}`;
    }
    const matchUc = clean.match(/id=([^&]+)/);
    if (matchUc && matchUc[1]) {
      return `https://lh3.googleusercontent.com/d/${matchUc[1]}`;
    }
    const matchOpen = clean.match(/open\?id=([^&]+)/);
    if (matchOpen && matchOpen[1]) {
      return `https://lh3.googleusercontent.com/d/${matchOpen[1]}`;
    }
  }

  // Handle Dropbox links
  if (clean.includes('dropbox.com')) {
    clean = clean.replace('?dl=0', '?raw=1').replace('&dl=0', '&raw=1');
    if (!clean.includes('raw=1') && !clean.includes('dl=1')) {
      clean += (clean.includes('?') ? '&raw=1' : '?raw=1');
    }
  }

  // Handle protocol relative URLs
  if (clean.startsWith('//')) {
    clean = 'https:' + clean;
  }

  return clean;
}

// Blogs Tab
function BlogsTab({ courseId }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  
  // Form states
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [previewTab, setPreviewTab] = useState(false);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [date, setDate] = useState('');
  const [createdAt, setCreatedAt] = useState('');
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Content Images State for Clean Tags & Visual Thumbnail Cards
  const [contentImages, setContentImages] = useState([]); // [{ id: 'img_1', url: 'data:image/...', label: 'Photo 1' }]

  // Image Upload States
  const [coverUploadMode, setCoverUploadMode] = useState('drag'); // 'drag' | 'url'
  const [dragOverCover, setDragOverCover] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [photoModalUrl, setPhotoModalUrl] = useState('');
  const [photoModalMode, setPhotoModalMode] = useState('drag'); // 'drag' | 'url'
  const [dragOverPhotoModal, setDragOverPhotoModal] = useState(false);

  useEffect(() => {
    load();
  }, [courseId]);

  async function load() {
    setLoading(true);
    try {
      const { data } = await adminGetWeeks(courseId);
      setBlogs(data.blogs || []);
    } catch (err) {
      setMessage('Failed to load blogs.');
    } finally {
      setLoading(false);
    }
  }

  const displayBlogs = blogs.filter(b => 
    !search.trim() || 
    (b.title && b.title.toLowerCase().includes(search.toLowerCase())) ||
    (b.id && b.id.toLowerCase().includes(search.toLowerCase()))
  );

  // Handle title change to auto-suggest slug/ID
  const handleTitleChange = (val) => {
    setTitle(val);
    if (!editingId) {
      const slug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setId(slug);
    }
  };

  const insertTag = (before, after = '') => {
    const textarea = document.getElementById('blog-content-editor');
    if (!textarea) {
      setContent(prev => prev + before + after);
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const replacement = before + selected + after;
    setContent(text.substring(0, start) + replacement + text.substring(end));
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  // Compress image to prevent massive payload size and improve loading speed
  const handleFileToDataUrl = (file, callback) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      if (file.type === 'image/svg+xml' || file.size < 30000) {
        callback(dataUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_SIZE = 1000;

        if (width > height) {
          if (width > MAX_SIZE) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        callback(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => callback(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  // Register image into contentImages gallery and insert clean short tag into Markdown
  const registerAndInsertContentImage = (dataUrl) => {
    let tagId = '';
    let label = '';

    setContentImages(prev => {
      const existing = prev.find(item => item.url === dataUrl);
      if (existing) {
        tagId = existing.id;
        label = existing.label;
        return prev;
      }
      const nextIdx = prev.length + 1;
      tagId = `img_${nextIdx}`;
      label = `Photo ${nextIdx}`;
      return [...prev, { id: tagId, url: dataUrl, label }];
    });

    setTimeout(() => {
      const currentList = contentImages;
      const found = currentList.find(item => item.url === dataUrl);
      const finalTagId = found ? found.id : (tagId || `img_${contentImages.length + 1}`);
      const finalLabel = found ? found.label : (label || `Photo ${contentImages.length + 1}`);
      insertTag(`![${finalLabel}](${finalTagId})`);
    }, 50);
  };

  const handleInsertPhotoModalSubmit = (urlToInsert) => {
    if (!urlToInsert || !urlToInsert.trim()) return;
    const formatted = formatImageUrl(urlToInsert.trim());
    
    if (formatted.startsWith('data:image/')) {
      registerAndInsertContentImage(formatted);
    } else {
      insertTag(`![Image](${formatted})`);
    }
    setShowPhotoModal(false);
    setPhotoModalUrl('');
  };

  // Expand short tags (img_1) to full DataURLs before previewing or saving
  const expandContentImages = (text, imagesList = contentImages) => {
    if (!text) return '';
    let result = text;
    imagesList.forEach((img) => {
      const regex = new RegExp(`!\\[(.*?)\\]\\(${img.id}\\)`, 'g');
      result = result.replace(regex, (match, alt) => `![${alt || img.label}](${img.url})`);
    });
    return result;
  };

  // Parse existing Markdown text when editing to extract base64 URLs into visual gallery
  const parseAndShortenContentImages = (rawContent) => {
    if (!rawContent) return { cleanedContent: '', extractedImages: [] };
    const extractedImages = [];
    let index = 1;

    const cleanedContent = rawContent.replace(/!\[(.*?)\]\((data:image\/[^)]+)\)/gi, (match, alt, dataUrl) => {
      const tagId = `img_${index}`;
      const label = alt && alt !== 'image' ? alt : `Photo ${index}`;
      extractedImages.push({ id: tagId, url: dataUrl, label });
      index++;
      return `![${label}](${tagId})`;
    });

    return { cleanedContent, extractedImages };
  };

  const renderPreview = (text) => {
    const fullText = expandContentImages(text);
    if (!fullText) return '<p style="color: var(--muted-foreground); font-style: italic;">No content to preview.</p>';
    
    // 1. Extract raw HTML <img> tags before HTML character escaping
    const imgPlaceholders = [];
    let processed = fullText.replace(/<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, (match, src) => {
      const formattedSrc = formatImageUrl(src);
      const placeholder = `__HTML_IMG_PLACEHOLDER_${imgPlaceholders.length}__`;
      const altMatch = match.match(/alt=["']([^"']*)["']/i);
      const altText = altMatch ? altMatch[1] : '';
      
      const imgHtml = `<img src="${formattedSrc}" alt="${altText}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 1rem auto; display: block; box-shadow: var(--shadow-sm);" onError="this.style.display='none'" />`;
      imgPlaceholders.push({ placeholder, html: imgHtml });
      return placeholder;
    });

    // 2. Escape HTML special characters
    let html = processed
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 3. Headings
    html = html.replace(/^### (.*?)$/gm, '<h3 style="font-size: 1.15rem; font-weight: 700; margin-top: 1.2rem; margin-bottom: 0.5rem; color: var(--foreground);">$1</h3>');
    html = html.replace(/^## (.*?)$/gm, '<h2 style="font-size: 1.35rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.6rem; border-bottom: 1px solid var(--border); padding-bottom: 0.3rem; color: var(--foreground);">$1</h2>');
    html = html.replace(/^# (.*?)$/gm, '<h1 style="font-size: 1.6rem; font-weight: 800; margin-top: 1.8rem; margin-bottom: 0.8rem; color: var(--foreground);">$1</h1>');

    // 4. Bold & Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // 5. Markdown Images ![alt](url)
    html = html.replace(/!\[(.*?)\]\((.*?)\)/g, (match, alt, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      const formattedUrl = formatImageUrl(rawUrl);
      return `<img src="${formattedUrl}" alt="${alt}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 1rem auto; display: block; box-shadow: var(--shadow-sm);" onError="this.style.display='none'" />`;
    });

    // 6. Standalone Image URLs
    html = html.replace(/^(https?:\/\/[^\s<>]+\.(?:png|jpg|jpeg|gif|webp|svg)(?:\?[^\s<>]*)?)$/gim, (match, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      const formattedUrl = formatImageUrl(rawUrl);
      return `<img src="${formattedUrl}" alt="Blog Image" style="max-width: 100%; height: auto; border-radius: 8px; margin: 1rem auto; display: block; box-shadow: var(--shadow-sm);" onError="this.style.display='none'" />`;
    });

    // 7. Markdown Links [text](url)
    html = html.replace(/\[(.*?)\]\((.*?)\)/g, (match, text, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      const formattedUrl = formatImageUrl(rawUrl);
      return `<a href="${formattedUrl}" target="_blank" style="color: var(--primary); text-decoration: underline;">${text}</a>`;
    });

    // 8. Restore extracted HTML img placeholders
    imgPlaceholders.forEach(({ placeholder, html: imgHtml }) => {
      html = html.replace(placeholder, imgHtml);
    });

    // 9. Paragraph wrapping
    html = html.replace(/\n\n/g, '</p><p style="margin-bottom: 0.85rem; line-height: 1.6; color: var(--foreground);">');
    html = '<p style="margin-bottom: 0.85rem; line-height: 1.6; color: var(--foreground);">' + html + '</p>';
    html = html.replace(/<p style=".*?"><\/p>/g, '');

    return html;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!id.trim() || !title.trim() || !description.trim()) {
      setMessage('❌ Please fill out all required fields.');
      return;
    }

    setSaving(true);
    setMessage('');

    const imageUrl = customImageUrl.trim() ? formatImageUrl(customImageUrl) : '';

    const blogDate = date.trim() || new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    // Expand short tags into full compressed DataURLs before saving to DB
    const expandedContent = expandContentImages(content.trim());

    const payload = {
      id: id.trim(),
      title: title.trim(),
      description: description.trim(),
      content: expandedContent,
      imageUrl,
      date: blogDate,
      createdAt: createdAt || new Date().toISOString()
    };

    try {
      await adminSaveBlogPost(courseId, payload);
      setMessage('✓ Blog post saved successfully!');
      
      resetForm();
      await load();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || '❌ Failed to save blog post.');
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setId('');
    setTitle('');
    setDescription('');
    setContent('');
    setContentImages([]);
    setPreviewTab(false);
    setCustomImageUrl('');
    setDate('');
    setCreatedAt('');
    setMessage('');
  };

  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setId(blog.id);
    setTitle(blog.title);
    setDescription(blog.description);
    
    // Automatically parse out base64 images into visual gallery cards and shorten editor content
    const { cleanedContent, extractedImages } = parseAndShortenContentImages(blog.content || '');
    setContent(cleanedContent);
    setContentImages(extractedImages);

    setPreviewTab(false);
    setDate(blog.date || '');
    setCreatedAt(blog.createdAt || '');
    setCustomImageUrl(blog.imageUrl || '');

    // Scroll smoothly to editor form
    const formElement = document.getElementById('blog-editor-form-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDelete = async (blogId) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await adminDeleteBlogPost(courseId, blogId);
      setMessage('✓ Blog post deleted successfully!');
      await load();
      if (editingId === blogId) {
        resetForm();
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to delete blog post.');
    }
  };

  if (loading) return <p style={{ color: 'var(--muted-foreground)', padding: '2rem 0', textAlign: 'center' }}>Loading blogs...</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', width: '100%' }}>
      {/* TOP SECTION: Created / Published Blogs Strip & Navbar */}
      <div style={s.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <div style={s.cardTitle}>Created Blog Posts ({blogs.length})</div>
            <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.2rem' }}>
              Manage published articles or click "Edit" to load into the full-width editor below.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input 
              style={{ ...s.input, width: '240px', marginBottom: 0, padding: '0.45rem 0.8rem', fontSize: '0.85rem' }} 
              placeholder="Search by title or slug..." 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
            />
            <button
              type="button"
              style={{ ...s.btn, padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              onClick={resetForm}
            >
              <span>+</span> Create New Post
            </button>
          </div>
        </div>

        {displayBlogs.length === 0 ? (
          <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem', padding: '1rem 0' }}>
            {blogs.length === 0 ? 'No blog posts created yet. Fill out the form below to create your first article!' : 'No matching blog posts found.'}
          </p>
        ) : (
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>Cover</th>
                  <th style={s.th}>Title</th>
                  <th style={s.th}>Slug ID</th>
                  <th style={s.th}>Date</th>
                  <th style={{ ...s.th, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayBlogs.map((blog) => (
                  <tr key={blog.id} style={{ background: editingId === blog.id ? '#f0f9ff' : 'transparent' }}>
                    <td style={{ ...s.td, width: '60px' }}>
                      {blog.imageUrl ? (
                        <img
                          src={formatImageUrl(blog.imageUrl)}
                          alt=""
                          style={{ width: '42px', height: '42px', borderRadius: '6px', objectFit: 'cover', background: '#e2e8f0', display: 'block' }}
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      ) : (
                        <div style={{ width: '42px', height: '42px', borderRadius: '6px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>Text</div>
                      )}
                    </td>
                    <td style={s.td}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--foreground)' }}>
                        {blog.title}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '380px' }}>
                        {blog.description}
                      </div>
                    </td>
                    <td style={s.td}>
                      <code style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.15rem 0.4rem', borderRadius: '4px', color: '#475569' }}>
                        {blog.id}
                      </code>
                    </td>
                    <td style={s.td}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>{blog.date}</span>
                    </td>
                    <td style={{ ...s.td, textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          style={{ ...s.btnSecondary, padding: '0.35rem 0.75rem', fontSize: '0.75rem', fontWeight: 600 }}
                          onClick={() => handleEdit(blog)}
                        >
                          {editingId === blog.id ? 'Editing' : 'Edit'}
                        </button>
                        <button
                          type="button"
                          style={{ ...s.btnDanger, padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}
                          onClick={() => handleDelete(blog.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* BOTTOM SECTION: Full Width Blog Editor Form (100% Width) */}
      <div id="blog-editor-form-card" style={{ ...s.card, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
          <div style={s.cardTitle}>
            {editingId ? `Editing Post: "${title || editingId}"` : 'Create New Blog Post'}
          </div>
          {editingId && (
            <button
              type="button"
              style={{ ...s.btnSecondary, padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}
              onClick={resetForm}
            >
              + Switch to New Post
            </button>
          )}
        </div>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={s.label}>Blog Title</label>
            <input
              type="text"
              style={{ ...s.input, fontSize: '1rem', fontWeight: '600' }}
              placeholder="e.g. A New Generation Studies AI"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={s.label}>Blog Description / Summary</label>
            <textarea
              style={{ ...s.textarea, minHeight: '65px' }}
              placeholder="Type short summary or content snippet for the preview card..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Markdown Content Editor with Drag & Drop */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label style={s.label}>Whole Blog Content (Markdown Supported)</label>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <button
                  type="button"
                  style={{ 
                    ...s.tab, 
                    padding: '0.25rem 0.75rem', 
                    fontSize: '0.75rem', 
                    borderBottom: !previewTab ? '2.5px solid var(--primary)' : '2.5px solid transparent', 
                    color: !previewTab ? 'var(--primary)' : 'var(--muted-foreground)',
                    fontWeight: !previewTab ? '700' : '500'
                  }}
                  onClick={() => setPreviewTab(false)}
                >
                  Write
                </button>
                <button
                  type="button"
                  style={{ 
                    ...s.tab, 
                    padding: '0.25rem 0.75rem', 
                    fontSize: '0.75rem', 
                    borderBottom: previewTab ? '2.5px solid var(--primary)' : '2.5px solid transparent', 
                    color: previewTab ? 'var(--primary)' : 'var(--muted-foreground)',
                    fontWeight: previewTab ? '700' : '500'
                  }}
                  onClick={() => setPreviewTab(true)}
                >
                  Preview
                </button>
              </div>
            </div>

            {!previewTab ? (
              <div style={{ marginBottom: '0.5rem' }}>
                <div style={{ 
                  display: 'flex', 
                  gap: '0.35rem', 
                  background: 'var(--muted)', 
                  border: '1.5px solid var(--border)', 
                  borderBottom: 'none', 
                  borderRadius: '8px 8px 0 0', 
                  padding: '0.45rem 0.6rem',
                  alignItems: 'center',
                  flexWrap: 'wrap'
                }}>
                  <button
                    type="button"
                    title="Bold"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem', fontWeight: 'bold' }}
                    onClick={() => insertTag('**', '**')}
                  >
                    B
                  </button>
                  <button
                    type="button"
                    title="Italic"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem', fontStyle: 'italic' }}
                    onClick={() => insertTag('*', '*')}
                  >
                    I
                  </button>
                  <button
                    type="button"
                    title="Heading 2"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem', fontWeight: 600 }}
                    onClick={() => insertTag('## ', '')}
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    title="Heading 3"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem', fontWeight: 600 }}
                    onClick={() => insertTag('### ', '')}
                  >
                    H3
                  </button>
                  <span style={{ color: '#cbd5e1' }}>|</span>
                  <button
                    type="button"
                    title="Link"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem' }}
                    onClick={() => insertTag('[Link Text](', ')')}
                  >
                    🔗 Link
                  </button>
                  <button
                    type="button"
                    title="Add Photo / Image"
                    style={{ ...s.btnSecondary, padding: '0.25rem 0.65rem', fontSize: '0.75rem', background: '#e0f2fe', color: '#0369a1', borderColor: '#bae6fd', fontWeight: 600 }}
                    onClick={() => setShowPhotoModal(true)}
                  >
                    📷 Add Photo / Upload Image
                  </button>
                </div>
                
                <textarea
                  id="blog-content-editor"
                  style={{ 
                    ...s.textarea, 
                    minHeight: '280px', 
                    borderRadius: contentImages.length > 0 ? '0' : '0 0 8px 8px', 
                    marginTop: 0,
                    borderTop: 'none',
                    marginBottom: 0,
                    fontSize: '0.9rem',
                    lineHeight: '1.6'
                  }}
                  placeholder="Write the full blog post content here in Markdown... (Drag & drop images directly onto this area or click 'Add Photo')"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleFileToDataUrl(e.dataTransfer.files[0], (dataUrl) => {
                        registerAndInsertContentImage(dataUrl);
                      });
                    }
                  }}
                  required
                />

                {/* Attached Content Photos Visual Gallery */}
                {contentImages.length > 0 && (
                  <div style={{ padding: '0.85rem', background: '#f8fafc', borderRadius: '0 0 8px 8px', border: '1.5px solid var(--border)', borderTop: 'none' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#334155', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>📷 Attached Photos in Article ({contentImages.length})</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 400 }}>Short tag stored in text for clean editing</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.75rem' }}>
                      {contentImages.map((img) => (
                        <div key={img.id} style={{ position: 'relative', background: '#ffffff', borderRadius: '6px', border: '1px solid #cbd5e1', padding: '0.4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <img src={img.url} alt={img.label} style={{ width: '100%', height: '75px', objectFit: 'cover', borderRadius: '4px', background: '#f1f5f9' }} />
                          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#0f172a', marginTop: '0.3rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', textAlign: 'center' }}>
                            {img.label}
                          </div>
                          <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.35rem', width: '100%' }}>
                            <button
                              type="button"
                              style={{ ...s.btnSecondary, flex: 1, padding: '0.2rem 0.3rem', fontSize: '0.65rem', fontWeight: 600 }}
                              onClick={() => insertTag(`![${img.label}](${img.id})`)}
                            >
                              Insert
                            </button>
                            <button
                              type="button"
                              style={{ ...s.btnDanger, padding: '0.2rem 0.4rem', fontSize: '0.65rem' }}
                              onClick={() => {
                                setContentImages(prev => prev.filter(i => i.id !== img.id));
                              }}
                            >
                              ×
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{
                border: '1.5px solid var(--border)',
                borderRadius: '8px',
                padding: '1.25rem',
                minHeight: '280px',
                maxHeight: '450px',
                overflowY: 'auto',
                background: 'var(--background)',
                marginBottom: '1rem'
              }} dangerouslySetInnerHTML={{ __html: renderPreview(content) }} />
            )}
          </div>

          <div style={s.grid2} className="admin-grid2">
            <div>
              <label style={s.label}>Blog Slug / ID (Unique)</label>
              <input
                type="text"
                style={s.input}
                placeholder="e.g. a-new-generation-studies-ai"
                value={id}
                onChange={(e) => setId(e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, ''))}
                disabled={!!editingId}
                required
              />
            </div>
            <div>
              <label style={s.label}>Publish Date (Optional)</label>
              <input
                type="text"
                style={s.input}
                placeholder="e.g. Aug 6, 2026 (blank for today)"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          {/* Header / Cover Image Uploader */}
          <div style={{ border: '1.5px solid var(--border)', borderRadius: '10px', padding: '1.25rem', background: '#f8fafc' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <label style={{ ...s.label, marginBottom: '0.1rem', fontSize: '0.9rem' }}>Blog Cover / Header Image (Optional)</label>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                  Upload a photo or paste a URL. This will be shown on the blog list cards and post header.
                </p>
              </div>

              {/* Upload Mode Tabs */}
              <div style={{ display: 'flex', gap: '0.25rem', background: '#e2e8f0', padding: '0.2rem', borderRadius: '6px' }}>
                <button
                  type="button"
                  style={{
                    padding: '0.25rem 0.65rem',
                    fontSize: '0.75rem',
                    borderRadius: '4px',
                    border: 'none',
                    background: coverUploadMode === 'drag' ? '#fff' : 'transparent',
                    fontWeight: coverUploadMode === 'drag' ? '700' : '500',
                    cursor: 'pointer'
                  }}
                  onClick={() => setCoverUploadMode('drag')}
                >
                  📁 File Upload / Drag & Drop
                </button>
                <button
                  type="button"
                  style={{
                    padding: '0.25rem 0.65rem',
                    fontSize: '0.75rem',
                    borderRadius: '4px',
                    border: 'none',
                    background: coverUploadMode === 'url' ? '#fff' : 'transparent',
                    fontWeight: coverUploadMode === 'url' ? '700' : '500',
                    cursor: 'pointer'
                  }}
                  onClick={() => setCoverUploadMode('url')}
                >
                  🔗 Image URL
                </button>
              </div>
            </div>

            {/* Mode 1: Drag and Drop Dropzone */}
            {coverUploadMode === 'drag' ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOverCover(true); }}
                onDragLeave={() => setDragOverCover(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverCover(false);
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleFileToDataUrl(e.dataTransfer.files[0], (dataUrl) => {
                      setCustomImageUrl(dataUrl);
                    });
                  }
                }}
                style={{
                  border: dragOverCover ? '2px dashed #188ab2' : '2px dashed #cbd5e1',
                  background: dragOverCover ? '#f0f9ff' : '#ffffff',
                  borderRadius: '10px',
                  padding: '1.5rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => {
                  const input = document.getElementById('cover-file-input');
                  if (input) input.click();
                }}
              >
                <input
                  id="cover-file-input"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileToDataUrl(e.target.files[0], (dataUrl) => {
                        setCustomImageUrl(dataUrl);
                      });
                    }
                  }}
                />
                <div style={{ fontSize: '2rem', marginBottom: '0.3rem' }}>📷</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b' }}>
                  Drag & drop your blog cover image here
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.2rem' }}>
                  or <span style={{ color: '#188ab2', fontWeight: 600, textDecoration: 'underline' }}>browse file from computer</span> (PNG, JPG, WEBP, GIF, SVG)
                </div>
              </div>
            ) : (
              /* Mode 2: Direct URL Input */
              <div>
                <input
                  type="text"
                  style={s.input}
                  placeholder="https://... (Paste Google Drive, Dropbox, or CDN image link)"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                />
              </div>
            )}

            {/* Thumbnail Preview Box */}
            {customImageUrl && (
              <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', background: '#ffffff', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <img
                  src={formatImageUrl(customImageUrl)}
                  alt="Cover Preview"
                  style={{ width: '80px', height: '60px', borderRadius: '6px', objectFit: 'cover', background: '#e2e8f0' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#1e293b' }}>Cover Image Loaded</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {customImageUrl.startsWith('data:') ? 'Direct uploaded file (Base64 Stream)' : customImageUrl}
                  </div>
                </div>
                <button
                  type="button"
                  style={{ ...s.btnDanger, padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                  onClick={() => setCustomImageUrl('')}
                >
                  Remove Cover
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button type="submit" style={{ ...s.btn, padding: '0.65rem 1.75rem', fontSize: '0.95rem' }} disabled={saving}>
              {saving ? 'Saving Post...' : editingId ? 'Update Blog Post' : 'Save Blog Post'}
            </button>
            {editingId && (
              <button
                type="button"
                style={{ ...s.btnSecondary, padding: '0.65rem 1.25rem', fontSize: '0.95rem' }}
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
          {message && <div style={s.message}>{message}</div>}
        </form>
      </div>

      {/* Inline Content Photo Modal */}
      {showPhotoModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '1rem'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '12px',
            width: '100%',
            maxWidth: '520px',
            padding: '1.5rem',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0f172a' }}>Insert Image into Blog Article</div>
              <button
                type="button"
                style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer', color: '#64748b' }}
                onClick={() => setShowPhotoModal(false)}
              >
                ✕
              </button>
            </div>

            {/* Modal Mode Selector */}
            <div style={{ display: 'flex', gap: '0.25rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '8px', marginBottom: '1.25rem' }}>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '0.4rem',
                  fontSize: '0.8rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: photoModalMode === 'drag' ? '#ffffff' : 'transparent',
                  fontWeight: photoModalMode === 'drag' ? '700' : '500',
                  boxShadow: photoModalMode === 'drag' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                  cursor: 'pointer'
                }}
                onClick={() => setPhotoModalMode('drag')}
              >
                📁 Direct File Upload
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '0.4rem',
                  fontSize: '0.8rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: photoModalMode === 'url' ? '#ffffff' : 'transparent',
                  fontWeight: photoModalMode === 'url' ? '700' : '500',
                  boxShadow: photoModalMode === 'url' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                  cursor: 'pointer'
                }}
                onClick={() => setPhotoModalMode('url')}
              >
                🔗 Paste Image URL
              </button>
            </div>

            {photoModalMode === 'drag' ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOverPhotoModal(true); }}
                onDragLeave={() => setDragOverPhotoModal(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverPhotoModal(false);
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleFileToDataUrl(e.dataTransfer.files[0], (dataUrl) => {
                      handleInsertPhotoModalSubmit(dataUrl);
                    });
                  }
                }}
                style={{
                  border: dragOverPhotoModal ? '2px dashed #188ab2' : '2px dashed #cbd5e1',
                  background: dragOverPhotoModal ? '#f0f9ff' : '#ffffff',
                  borderRadius: '10px',
                  padding: '2rem 1rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  marginBottom: '1rem'
                }}
                onClick={() => {
                  const input = document.getElementById('content-photo-file-input');
                  if (input) input.click();
                }}
              >
                <input
                  id="content-photo-file-input"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileToDataUrl(e.target.files[0], (dataUrl) => {
                        handleInsertPhotoModalSubmit(dataUrl);
                      });
                    }
                  }}
                />
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📷</div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b' }}>
                  Drag & Drop image file here
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' }}>
                  or <span style={{ color: '#188ab2', fontWeight: 600, textDecoration: 'underline' }}>click to select photo</span>
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={s.label}>Image URL</label>
                <input
                  type="text"
                  style={s.input}
                  placeholder="https://... (Google Drive, Dropbox, or image link)"
                  value={photoModalUrl}
                  onChange={(e) => setPhotoModalUrl(e.target.value)}
                  autoFocus
                />
                <button
                  type="button"
                  style={{ ...s.btn, width: '100%', marginTop: '0.75rem' }}
                  onClick={() => handleInsertPhotoModalSubmit(photoModalUrl)}
                >
                  Insert Photo
                </button>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button
                type="button"
                style={{ ...s.btnSecondary, padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                onClick={() => setShowPhotoModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// PM Gym Tab
function GymTab({ courseId }) {
  const [gymQuestions, setGymQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Form states
  const [date, setDate] = useState('');
  const [type, setType] = useState('quiz');
  const [text, setText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [explanation, setExplanation] = useState('');

  // Editing state
  const [editingDate, setEditingDate] = useState(null);

  const loadGymQuestions = async () => {
    setLoading(true);
    try {
      const { data } = await adminGetWeeks(courseId);
      setGymQuestions(data.gymQuestions || []);
    } catch (err) {
      console.error(err);
      setMessage('Failed to load gym questions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGymQuestions();
  }, [courseId]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!date) {
      setMessage('Date is required');
      return;
    }
    const questionData = {
      date,
      type,
      text,
      explanation,
      options: type === 'quiz' ? options : null,
      correctIndex: type === 'quiz' ? correctIndex : null,
      correctAnswer: type === 'text' ? correctAnswer : null,
    };
    try {
      await adminSaveGymQuestion(courseId, questionData);
      setMessage('Saved question successfully');
      // Reset form
      setDate('');
      setText('');
      setExplanation('');
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setCorrectAnswer('');
      setEditingDate(null);
      loadGymQuestions();
    } catch (err) {
      console.error(err);
      setMessage('Failed to save question');
    }
  };

  const handleDelete = async (targetDate) => {
    if (!window.confirm(`Delete question for ${targetDate}?`)) return;
    try {
      await adminDeleteGymQuestion(courseId, targetDate);
      setMessage('Deleted question successfully');
      loadGymQuestions();
    } catch (err) {
      console.error(err);
      setMessage('Failed to delete question');
    }
  };

  const handleEdit = (q) => {
    setEditingDate(q.date);
    setDate(q.date);
    setType(q.type);
    setText(q.text);
    setExplanation(q.explanation || '');
    if (q.type === 'quiz') {
      setOptions(q.options || ['', '', '', '']);
      setCorrectIndex(q.correctIndex !== null ? q.correctIndex : 0);
      setCorrectAnswer('');
    } else {
      setOptions(['', '', '', '']);
      setCorrectIndex(0);
      setCorrectAnswer(q.correctAnswer || '');
    }
  };

  const handleOptionChange = (idx, val) => {
    const nextOpts = [...options];
    nextOpts[idx] = val;
    setOptions(nextOpts);
  };

  return (
    <div className="admin-gym-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      <div style={s.card}>
        <div style={s.cardTitle}>{editingDate ? 'Edit Question' : 'Schedule New Question'}</div>
        <form onSubmit={handleSave}>
          <div style={s.grid2} className="admin-grid2">
            <div>
              <label style={s.label}>Date</label>
              <input
                type="date"
                style={s.input}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                disabled={!!editingDate}
                required
              />
            </div>
            <div>
              <label style={s.label}>Question Type</label>
              <select
                style={s.input}
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="quiz">Quiz (Multiple Choice)</option>
                <option value="text">Text Response</option>
              </select>
            </div>
          </div>

          <label style={s.label}>Question Prompt</label>
          <textarea
            style={s.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type question prompt here..."
            required
          />

          {type === 'quiz' && (
            <div style={{ marginBottom: '1rem' }}>
              <label style={s.label}>Options & Correct Answer</label>
              {options.map((opt, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <input
                    type="radio"
                    name="correct_option"
                    checked={correctIndex === idx}
                    onChange={() => setCorrectIndex(idx)}
                  />
                  <input
                    type="text"
                    style={{ ...s.input, marginBottom: 0 }}
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    required
                  />
                </div>
              ))}
            </div>
          )}

          {type === 'text' && (
            <div>
              <label style={s.label}>Model / Correct Answer Statement</label>
              <textarea
                style={s.textarea}
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(e.target.value)}
                placeholder="Describe what a correct/ideal answer should contain..."
                required
              />
            </div>
          )}

          <label style={s.label}>Explanation</label>
          <textarea
            style={s.textarea}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Type answer explanation here..."
          />

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" style={s.btn}>
              {editingDate ? 'Update Question' : 'Save Question'}
            </button>
            {editingDate && (
              <button
                type="button"
                style={s.btnSecondary}
                onClick={() => {
                  setEditingDate(null);
                  setDate('');
                  setText('');
                  setExplanation('');
                  setOptions(['', '', '', '']);
                  setCorrectIndex(0);
                  setCorrectAnswer('');
                }}
              >
                Cancel
              </button>
            )}
          </div>
          {message && <div style={s.message}>{message}</div>}
        </form>
      </div>

      <div style={s.card}>
        <div style={s.cardTitle}>Scheduled Daily Questions</div>
        {loading && <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>Loading questions...</p>}
        {!loading && gymQuestions.length === 0 && (
          <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)' }}>No daily questions scheduled.</p>
        )}
        {!loading && gymQuestions.length > 0 && (
          <div className="responsive-table-container">
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={{ ...s.th, width: '90px' }}>Date</th>
                  <th style={{ ...s.th, width: '60px' }}>Type</th>
                  <th style={s.th}>Question</th>
                  <th style={{ ...s.th, textAlign: 'right', width: '100px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {gymQuestions.map((q) => (
                  <tr key={q.date}>
                    <td style={s.td}>{q.date}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, ...(q.type === 'quiz' ? s.badgeSuccess : s.badgeInfo) }}>
                        {q.type}
                      </span>
                    </td>
                    <td style={s.td}>
                      <div style={{
                        maxWidth: '220px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}>
                        {q.text}
                      </div>
                    </td>
                    <td style={{ ...s.td, textAlign: 'right' }}>
                      <button
                        type="button"
                        style={{ ...s.btn, padding: '0.2rem 0.5rem', fontSize: '0.75rem', marginRight: '0.35rem' }}
                        onClick={() => handleEdit(q)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        style={{ ...s.btn, ...s.btnDanger, padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => handleDelete(q.date)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function EventsTab({ courseId }) {
  const LOCAL_STORAGE_EVENTS_KEY = 'pmx_custom_events';

  const DEMO_EVENTS = [
    {
      id: "product-masterclass-iit-kanpur-2026",
      title: "Product Masterclass for Students",
      dateStr: "2026-07-27",
      dateDisplay: "Monday, Jul 27",
      time: "8:00 PM IST",
      format: "IIT Kanpur",
      description: "Get real insights from PMs on what it takes to become a Product Manager from skills to strategies to cracking interviews.",
      aboutText: "Get real insights from PMs on what it takes to become a Product Manager from skills to strategies to cracking interviews.",
      registerUrl: "https://chat.whatsapp.com/BwmKS1htgjW8Tkt9v4fMwD",
      attendeeCount: 124,
      moments: []
    },
    {
      id: "product-masterclass-2026",
      title: "Product Masterclass for Students",
      dateStr: "2026-07-24",
      dateDisplay: "Friday, Jul 24",
      time: "8:00 PM IST",
      format: "IIT Roorkee",
      description: "Get real insights from PMs on what it takes to become a Product Manager from skills to strategies to cracking interviews.",
      aboutText: "Get real insights from PMs on what it takes to become a Product Manager from skills to strategies to cracking interviews.",
      registerUrl: "https://chat.whatsapp.com/BwmKS1htgjW8Tkt9v4fMwD",
      attendeeCount: 124,
      moments: []
    }
  ];

  const [events, setEvents] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_EVENTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return DEMO_EVENTS;
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [dateDisplay, setDateDisplay] = useState('');
  const [time, setTime] = useState('8:00 PM IST');
  const [format, setFormat] = useState('IIT Kanpur');
  const [description, setDescription] = useState('');
  const [aboutText, setAboutText] = useState('');
  const [registerUrl, setRegisterUrl] = useState('https://chat.whatsapp.com/BwmKS1htgjW8Tkt9v4fMwD');
  const [attendeeCount, setAttendeeCount] = useState('');
  const [moments, setMoments] = useState([]);
  const [pastedUrl, setPastedUrl] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadEvents();
  }, [courseId]);

  async function loadEvents() {
    setLoading(true);
    try {
      const { data } = await adminGetWeeks(courseId);
      if (data && Array.isArray(data.events) && data.events.length > 0) {
        setEvents(data.events);
        localStorage.setItem(LOCAL_STORAGE_EVENTS_KEY, JSON.stringify(data.events));
      } else {
        const raw = localStorage.getItem(LOCAL_STORAGE_EVENTS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) setEvents(parsed);
        }
      }
    } catch (err) {
      console.error('Failed to load events from backend:', err);
    } finally {
      setLoading(false);
    }
  }

  const compressImage = (file, callback) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      if (file.type === 'image/svg+xml' || file.size < 30000) {
        callback(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_SIZE = 900;
        if (width > height) {
          if (width > MAX_SIZE) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        callback(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const saveToStorage = (newList) => {
    setEvents(newList);
    try {
      localStorage.setItem(LOCAL_STORAGE_EVENTS_KEY, JSON.stringify(newList));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('pmx_events_updated'));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const formatHref = (url) => {
    if (!url) return '#';
    if (
      url.startsWith('www.') || 
      (/^[a-zA-Z0-9-]+\.[a-zA-Z]{2,}/i.test(url) && 
        !url.startsWith('http://') && 
        !url.startsWith('https://') && 
        !url.startsWith('/') && 
        !url.startsWith('#') && 
        !url.startsWith('mailto:'))
    ) {
      return `https://${url}`;
    }
    return url;
  };

  const renderTextWithLinks = (text) => {
    if (!text) return null;
    const regex = /\[([^\]]+)\]\(((?:https?:\/\/|www\.)[^\s)]+|[^\s)]+)\)|((?:https?:\/\/|www\.)[^\s<]+[^\s<.,:;"')\]!?])/g;
    const elements = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        elements.push(text.substring(lastIndex, match.index));
      }
      const label = match[1];
      const mdUrl = match[2];
      const rawUrl = match[3];
      const url = mdUrl || rawUrl;
      const href = formatHref(url);
      const display = label || rawUrl;
      elements.push(
        <a
          key={`link-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ color: '#188ab2', textDecoration: 'underline', fontWeight: 700, wordBreak: 'break-all' }}
        >
          {display}
        </a>
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      elements.push(text.substring(lastIndex));
    }

    return elements.length > 0 ? elements : text;
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDateStr('');
    setDateDisplay('');
    setTime('8:00 PM IST');
    setFormat('IIT Kanpur');
    setDescription('');
    setAboutText('');
    setRegisterUrl('https://chat.whatsapp.com/BwmKS1htgjW8Tkt9v4fMwD');
    setAttendeeCount('');
    setMoments([]);
    setPastedUrl('');
  };

  const handleEdit = (ev) => {
    setEditingId(ev.id);
    setTitle(ev.title || '');
    setDateStr(ev.dateStr || '');
    setDateDisplay(ev.dateDisplay || '');
    setTime(ev.time || '8:00 PM IST');
    setFormat(ev.format || '');
    setDescription(ev.description || '');
    setAboutText(ev.aboutText || '');
    setRegisterUrl(ev.registerUrl || '');
    setAttendeeCount(ev.attendeeCount !== undefined ? ev.attendeeCount : '');
    setMoments(ev.moments || []);
    setPastedUrl('');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await adminDeleteEvent(courseId, id);
      const updated = events.filter(e => e.id !== id);
      saveToStorage(updated);
      setMessage('✓ Event deleted successfully.');
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || '❌ Failed to delete event.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !dateStr) {
      setMessage('❌ Title and Date are required.');
      return;
    }

    setSaving(true);
    setMessage('');

    const parsedCount = attendeeCount === '' ? undefined : Number(attendeeCount);
    const eventId = editingId || `event-${Date.now()}`;
    const existingEv = events.find(ev => ev.id === eventId);

    const payload = {
      id: eventId,
      title: title.trim(),
      dateStr: dateStr.trim(),
      dateDisplay: (dateDisplay || dateStr).trim(),
      time: (time || '8:00 PM IST').trim(),
      format: (format || '').trim(),
      description: description.trim(),
      aboutText: aboutText.trim(),
      registerUrl: registerUrl.trim(),
      attendeeCount: parsedCount !== undefined ? parsedCount : 0,
      moments: Array.isArray(moments) ? moments : [],
      bannerBg: existingEv?.bannerBg || 'linear-gradient(135deg, #188ab2 0%, #1e40af 100%)',
      tags: existingEv?.tags || ["PRODUCT MASTERCLASS FOR STUDENTS", "VIRTUAL", "FREE"],
      hosts: existingEv?.hosts || [
        { name: "Sanket Katore", rating: 5.0, reviews: 42, role: "Product Manager at Mastercard", avatar: "/mentor-sanket.webp" },
        { name: "Pankaj Sharma", rating: 5.0, reviews: 28, role: "Product Manager at Shopdeck", avatar: "/mentor-pankaj.webp" },
        { name: "Ankit Surkar", rating: 5.0, reviews: 54, role: "Product Manager at Microsoft", avatar: "/mentor-ankit.webp" }
      ],
      createdAt: existingEv?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await adminSaveEvent(courseId, payload);
      let updated;
      if (editingId) {
        updated = events.map(ev => ev.id === editingId ? payload : ev);
      } else {
        updated = [payload, ...events];
      }
      saveToStorage(updated);
      setMessage(editingId ? '✓ Event updated and saved to backend!' : '✓ Event created and saved to backend!');
      resetForm();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || '❌ Failed to save event.');
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach(file => {
      compressImage(file, (compressedUrl) => {
        setMoments(prev => [...prev, compressedUrl]);
      });
    });
  };

  const handleAddScreenshotToEventDirect = (eventId, file) => {
    compressImage(file, async (compressedUrl) => {
      const targetEv = events.find(ev => ev.id === eventId);
      if (!targetEv) return;
      const updatedEv = {
        ...targetEv,
        moments: [...(targetEv.moments || []), compressedUrl],
        updatedAt: new Date().toISOString(),
      };
      try {
        await adminSaveEvent(courseId, updatedEv);
        const updated = events.map(ev => ev.id === eventId ? updatedEv : ev);
        saveToStorage(updated);
        setMessage('✓ Screenshot saved to backend.');
      } catch (err) {
        console.error(err);
        setMessage('❌ Failed to save screenshot.');
      }
    });
  };

  const handleAddUrl = () => {
    if (!pastedUrl.trim()) return;
    setMoments(prev => [...prev, pastedUrl.trim()]);
    setPastedUrl('');
  };

  const handleRemoveMoment = (idx) => {
    setMoments(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      {/* Create / Edit Form */}
      <div style={s.card}>
        <div style={s.cardTitle}>{editingId ? 'Edit Event' : 'Create New Event'}</div>
        <form onSubmit={handleSubmit}>
          <label style={s.label}>Event Title *</label>
          <input
            type="text"
            style={s.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Product Masterclass for Students"
            required
          />

          <div style={s.grid2}>
            <div>
              <label style={s.label}>Venue / Campus *</label>
              <input
                type="text"
                style={s.input}
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                placeholder="e.g. IIT Kanpur"
                required
              />
            </div>
            <div>
              <label style={s.label}>Date *</label>
              <input
                type="date"
                style={s.input}
                value={dateStr}
                onChange={(e) => {
                  setDateStr(e.target.value);
                  if (e.target.value) {
                    const d = new Date(e.target.value);
                    setDateDisplay(d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }));
                  }
                }}
                required
              />
            </div>
          </div>

          <div style={s.grid2}>
            <div>
              <label style={s.label}>Display Date String</label>
              <input
                type="text"
                style={s.input}
                value={dateDisplay}
                onChange={(e) => setDateDisplay(e.target.value)}
                placeholder="e.g. Monday, Jul 27"
              />
            </div>
            <div>
              <label style={s.label}>Time</label>
              <input
                type="text"
                style={s.input}
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="e.g. 8:00 PM IST"
              />
            </div>
          </div>

          <label style={s.label}>WhatsApp / Registration Link</label>
          <input
            type="url"
            style={s.input}
            value={registerUrl}
            onChange={(e) => setRegisterUrl(e.target.value)}
            placeholder="https://chat.whatsapp.com/..."
          />

          <label style={s.label}>Number of Attendees (People who went / attending)</label>
          <input
            type="number"
            min="0"
            style={s.input}
            value={attendeeCount}
            onChange={(e) => setAttendeeCount(e.target.value)}
            placeholder="e.g. 124"
          />
          <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', marginTop: '-0.5rem', marginBottom: '1rem' }}>
            Displays as "{attendeeCount || 'X'} people went" on ended events or "{attendeeCount || 'X'} people attending" while upcoming. Can be updated anytime later.
          </div>

          <label style={s.label}>
            Short Summary Description <span style={{ fontWeight: 400, color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>(supports clickable links: https://... or [title](url))</span>
          </label>
          <textarea
            style={{ ...s.textarea, height: '70px' }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief overview of session..."
          />

          <label style={s.label}>
            Detailed Agenda / Overview (Markdown) <span style={{ fontWeight: 400, color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>(Markdown & clickable links: https://... or [title](url))</span>
          </label>
          <textarea
            style={{ ...s.textarea, height: '110px' }}
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            placeholder="Detailed session breakdown..."
          />

          {/* Screenshot Uploader */}
          <div style={{ marginBottom: '1.25rem', padding: '1rem', background: 'var(--muted, #f8fafc)', border: '1px solid var(--border, #e2e8f0)', borderRadius: '8px' }}>
            <label style={{ ...s.label, marginBottom: '0.5rem', display: 'block', fontWeight: 600 }}>
              📸 Session Screenshots ({moments.length})
            </label>
            
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <input
                type="url"
                style={{ ...s.input, marginBottom: 0, fontSize: '0.8rem' }}
                placeholder="Paste image URL..."
                value={pastedUrl}
                onChange={(e) => setPastedUrl(e.target.value)}
              />
              <button
                type="button"
                style={{ ...s.btnSecondary, padding: '0.4rem 0.8rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                onClick={handleAddUrl}
              >
                Add URL
              </button>
              <label style={{ ...s.btn, padding: '0.4rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center' }}>
                Upload File
                <input type="file" accept="image/*" multiple onChange={handleFileUpload} style={{ display: 'none' }} />
              </label>
            </div>

            {moments.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                {moments.map((img, idx) => (
                  <div key={idx} style={{ position: 'relative', aspectRatio: '16/9', borderRadius: '4px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <button
                      type="button"
                      onClick={() => handleRemoveMoment(idx)}
                      style={{ position: 'absolute', top: '2px', right: '2px', background: 'rgba(220,38,38,0.9)', color: '#fff', border: 'none', borderRadius: '50%', width: '18px', height: '18px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" style={{ ...s.btn, opacity: saving ? 0.7 : 1 }} disabled={saving}>
              {saving ? 'Saving...' : (editingId ? 'Update Event' : 'Create Event')}
            </button>
            {editingId && (
              <button type="button" style={s.btnSecondary} onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
          {message && <div style={s.message}>{message}</div>}
        </form>
      </div>

      {/* Events List */}
      <div style={s.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={s.cardTitle}>Manage Masterclass & Live Events ({events.length})</div>
        </div>

        {events.length === 0 ? (
          <p style={{ color: 'var(--muted-foreground)' }}>No events created yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {events.map((ev) => {
              const isEnded = new Date(ev.dateStr) < new Date(new Date().setHours(0,0,0,0));
              return (
                <div key={ev.id} style={{ border: '1px solid var(--border, #e2e8f0)', borderRadius: '8px', padding: '1rem', background: '#fff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                        <span style={{ ...s.badge, ...(isEnded ? s.badgeMuted : s.badgeSuccess), fontSize: '0.7rem' }}>
                          {isEnded ? 'Past Session (Ended)' : 'Upcoming Live'}
                        </span>
                        <span style={{ ...s.badge, ...s.badgeInfo, fontSize: '0.7rem' }}>
                          {ev.format || 'IIT Campus'}
                        </span>
                        <span style={{ ...s.badge, fontSize: '0.7rem', background: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' }}>
                          👥 {ev.attendeeCount !== undefined ? `${ev.attendeeCount} ${isEnded ? 'went' : 'attending'}` : 'No count set'}
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--foreground)' }}>{ev.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.25rem' }}>
                        📅 {ev.dateDisplay || ev.dateStr} | ⏰ {ev.time}
                      </div>
                      {ev.description && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.35rem', whiteSpace: 'pre-line' }}>
                          {renderTextWithLinks(ev.description)}
                        </div>
                      )}

                      {/* Quick Attendee Count Editor */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem', fontSize: '0.8rem' }}>
                        <span style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                          {isEnded ? 'People who went:' : 'People attending:'}
                        </span>
                        <input
                          type="number"
                          min="0"
                          defaultValue={ev.attendeeCount ?? ''}
                          placeholder="e.g. 124"
                          style={{ width: '80px', padding: '0.2rem 0.4rem', fontSize: '0.8rem', border: '1px solid var(--border, #cbd5e1)', borderRadius: '4px' }}
                          onBlur={(e) => {
                            const val = e.target.value;
                            const count = val.trim() === '' ? undefined : Number(val);
                            const updated = events.map(x => x.id === ev.id ? { ...x, attendeeCount: count } : x);
                            saveToStorage(updated);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const val = e.target.value;
                              const count = val.trim() === '' ? undefined : Number(val);
                              const updated = events.map(x => x.id === ev.id ? { ...x, attendeeCount: count } : x);
                              saveToStorage(updated);
                            }
                          }}
                        />
                        <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>
                          (auto-saves on enter or blur)
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button
                        type="button"
                        style={{ ...s.btn, padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                        onClick={() => handleEdit(ev)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        style={{ ...s.btn, ...s.btnDanger, padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                        onClick={() => handleDelete(ev.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Quick Screenshot Upload */}
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569' }}>
                        📸 Screenshots ({ev.moments?.length || 0})
                      </span>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0284c7', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        + Add Screenshot
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleAddScreenshotToEventDirect(ev.id, e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>

                    {ev.moments && ev.moments.length > 0 && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.35rem' }}>
                        {ev.moments.map((img, idx) => (
                          <div key={idx} style={{ position: 'relative', aspectRatio: '16/9', borderRadius: '4px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                            <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = events.map(item => item.id === ev.id ? {
                                  ...item, moments: (item.moments || []).filter((_, i) => i !== idx)
                                } : item);
                                saveToStorage(updated);
                              }}
                              style={{ position: 'absolute', top: '1px', right: '1px', background: 'rgba(220,38,38,0.9)', color: '#fff', border: 'none', borderRadius: '50%', width: '14px', height: '14px', fontSize: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Ramayana Chronicle Tab
// ────────────────────────────────────────────────────────────────────────────────
function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  if (trimmed.includes('youtube.com/embed/')) return trimmed;
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch && shortMatch[1]) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch && watchMatch[1]) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch && shortsMatch[1]) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return `https://www.youtube.com/embed/${trimmed}`;
  return trimmed;
}

function getChronicleTodayStr() {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    return formatter.format(new Date());
  } catch {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}

const DEFAULT_RAMAYANA_DROPS = [
  {
    dayNumber: 1,
    title: 'Drop 1: Hook and decision (Day 1)',
    subtitle: 'The Royal Dilemma at Dawn',
    theme: 'Problem Definition & First Instincts',
    unlockDate: '2026-11-05',
    isLocked: false,
    introLines: [
      'The mist rises over the Sarayu river as Ayodhya stirs in the golden dawn.',
      'The palace corridors whisper with uneasy silence; the great halls feel unusually heavy.',
      'You look down at your hands — no scroll, no sword, only the mindset of a modern builder.',
      'You’ve been transported here as a Product Manager. The King summons you.'
    ],
    imageUrl: '/ayodhya_dawn.jpg',
    imageCaption: 'Ayodhya at dawn: The King stands by the sacred balcony, awaiting your counsel.',
    video: {
      enabled: true,
      youtubeUrl: 'https://youtu.be/UDIcRkHsqOs',
      headline: '“I have no heir. Fix this.”',
      caption: 'King Dasharatha summons you to the royal court of Ayodhya.'
    },
    videoEnabled: true,
    youtubeUrl: 'https://youtu.be/UDIcRkHsqOs',
    poll: {
      question: 'Your first instinct?',
      options: [
        { key: 'A', text: 'Find a solution fast', archetype: 'The Fixer', explanation: 'Natural bias to action, but risks solving the wrong symptom before knowing the root cause.' },
        { key: 'B', text: 'Understand the problem first', archetype: 'The Strategist', explanation: 'True product mindset: pause solutioning to diagnose underlying constraints and stakes.' },
        { key: 'C', text: 'Ask who’s affected', archetype: 'The Stakeholder Mapper', explanation: 'Human-centric discovery: problems don’t live in vacuums, they affect people.' }
      ],
      baselineNote: 'No wrong answer yet. This is your baseline.'
    },
    openQuestion: {
      prompt: 'In one line, what do YOU think the real problem is?',
      helper: '(pre-test, saved for later comparison)',
      placeholder: 'E.g., The King conflates emotional grief with state stability...'
    },
    cliffhanger: 'Tomorrow you can interview 3 people. Choose wisely.'
  },
  {
    dayNumber: 2,
    title: 'Drop 2: Discovery (Day 2)',
    subtitle: 'Conflicting Stakeholder Voices',
    theme: 'Stakeholder Interviews & Fact vs. Assumption',
    unlockDate: '2026-11-06',
    isLocked: false,
    introLines: [
      'Day 2 arrives in Ayodhya. The council chambers are already buzzing with quiet suspicion.',
      'Three individuals hold distinct pieces of the puzzle: King Dasharatha, Sumantra the Chief Minister, and an Ayodhya Citizen.',
      'Their accounts do not align.',
      'Time to conduct stakeholder discovery interviews.'
    ],
    imageUrl: '/ayodhya_dawn.jpg',
    imageCaption: 'The Inner Court: Dasharatha, Sumantra, and citizens gather under the palace archway.',
    video: {
      enabled: false,
      youtubeUrl: '',
      headline: '“Three voices. One throne. Who do you trust?”',
      caption: 'Stakeholder discovery briefing with King, Minister, and Citizen.'
    },
    videoEnabled: false,
    youtubeUrl: '',
    poll: {
      question: 'Who do you interview first?',
      options: [
        { key: 'King', text: 'The King (Dasharatha)', role: 'The Sponsor / Executive' },
        { key: 'Minister', text: 'The Chief Minister (Sumantra)', role: 'The Operator / Politician' },
        { key: 'Citizen', text: 'The Citizen of Ayodhya', role: 'The End User' }
      ]
    },
    interviews: {
      King: {
        speaker: 'King Dasharatha',
        title: 'The Emotion',
        messages: [
          '“Everyone looks at my crown, but inside I am terrified.”',
          '“Without an heir, the sacred fire of the Ikshvaku dynasty extinguishes with my breath.”',
          '“The priests want another yajna, but can a ritual silence the dread that haunts my sleepless nights?”',
          '“This is not merely statecraft. It is the raw weight of mortal legacy.”'
        ]
      },
      Minister: {
        speaker: 'Chief Minister Sumantra',
        title: 'The Political Risk',
        messages: [
          '“Look beyond the King’s sorrow, PM. The northern border chieftains are whispering.”',
          '“A throne without clear succession invites rival kings and ambitious vassals to circle like hawks.”',
          '“The crisis is urgent because power abhors a vacuum. If stability fractures, Ayodhya fractures.”',
          '“We must project strength and permanence immediately, whatever the ritual costs.”'
        ]
      },
      Citizen: {
        speaker: 'Ayodhya Citizen',
        title: 'The Unspoken Anxiety',
        messages: [
          '“The royal palace worries about golden lineages and great crowns.”',
          '“Out here in the marketplace, we just wonder if tomorrow’s taxes will double to fund another grand ceremony.”',
          '“We love the King, but nobody in the streets is losing sleep over succession right now.”',
          '“Our anxiety is silent: when rulers drown in their private worries, who manages the granaries and floods?”'
        ]
      }
    },
    openQuestion: {
      prompt: 'Sort what you learned into: Fact / Assumption / Unknown.',
      helper: 'Reply as 3 short lines',
      fields: ['Fact', 'Assumption', 'Unknown']
    },
    conflictTwist: {
      headline: 'The Conflicting-Input Moment',
      question: 'The minister says the succession crisis is urgent. The citizen says nobody cares. Who’s right?',
      insight: 'This is the conflicting-input moment, and it teaches the most. In product discovery, executive sponsors bring emotional weight, business leads identify macro risk, and users reflect ground reality. Neither is lying. Great PMs synthesize conflicting inputs into a coherent problem space rather than blindly trusting the loudest voice.'
    },
    cliffhanger: 'Tomorrow: Synthesis and the final reveal framework.'
  },
  {
    dayNumber: 3,
    title: 'Drop 3: Synthesis and reveal (Day 3)',
    subtitle: 'From Chaos to Strategic Clarity',
    theme: 'Problem Synthesis & Discovery Framework',
    unlockDate: '2026-11-07',
    isLocked: false,
    introLines: [
      'Day 3: The sun peaks over the golden temple domes of Ayodhya.',
      'You have listened to the monarch, the statesman, and the citizen.',
      'Now, the King stands waiting before the royal court for your definitive problem statement.',
      'It is time to synthesize.'
    ],
    imageUrl: '/ayodhya_dawn.jpg',
    imageCaption: 'The Grand Durbar: Time for the PM recommendation to the throne.',
    video: {
      enabled: false,
      youtubeUrl: '',
      headline: '“The Grand Durbar: Deliver your strategic diagnosis.”',
      caption: 'Synthesis and the Problem Discovery Framework reveal.'
    },
    videoEnabled: false,
    youtubeUrl: '',
    questionType: 'both',
    poll: {
      question: 'Your recommendation: Which strategic bet should King Dasharatha make?',
      options: [
        { key: 'A', text: 'Option A: Conduct the Putra Kameshti Yajna immediately to satisfy the King’s emotional need.', archetype: 'The Emotional Pacifier' },
        { key: 'B', text: 'Option B: Reassure the citizenry with economic reforms while stabilizing borders through military alliances.', archetype: 'The Bureaucratic Stabilizer' },
        { key: 'C', text: 'Option C: Execute a dual-track strategy: address dynastic continuity while decentralizing governance so Ayodhya thrives regardless.', archetype: 'The Strategic PM' }
      ]
    },
    openQuestion: {
      prompt: 'Write your problem statement in ONE sentence.',
      helper: 'Reduce the fog of Ayodhya into ONE definitive problem statement.',
      placeholder: 'Ayodhya’s core problem is...',
      sampleAnswer: '“Ayodhya’s leadership is paralyzed by the emotional burden of childlessness, mistaking dynastic succession anxiety for an immediate administrative emergency while neglecting the citizen confidence that truly protects the realm.”'
    },
    synthesis: {
      question: 'Write your problem statement in ONE sentence.',
      sampleAnswer: '“Ayodhya’s leadership is paralyzed by the emotional burden of childlessness, mistaking dynastic succession anxiety for an immediate administrative emergency while neglecting the citizen confidence that truly protects the realm.”',
      commonPatterns: [
        { title: 'Pattern 1: The Solution Jump', desc: 'Focusing immediately on hiring priests or adopting an heir without diagnosing why the court feels unstable.' },
        { title: 'Pattern 2: The Single Stakeholder Trap', desc: 'Accepting only the Minister’s urgency or only the King’s emotion, ignoring the end-user citizen impact.' },
        { title: 'Pattern 3: The Systemic PM Frame', desc: 'Separating the emotional pain point from the governance risk and the operational reality.' }
      ]
    },
    recommendationPoll: {
      question: 'Your recommendation: A / B / C',
      options: [
        { key: 'A', text: 'Option A: Conduct the Putra Kameshti Yajna immediately to satisfy the King’s emotional need.' },
        { key: 'B', text: 'Option B: Reassure the citizenry with economic reforms while stabilizing borders through military alliances.' },
        { key: 'C', text: 'Option C: Execute a dual-track strategy: address dynastic continuity while decentralizing governance so Ayodhya thrives regardless.' }
      ]
    },
    framework: {
      headline: 'You just did Problem Discovery. Here’s the 3-line framework:',
      lines: [
        { step: '1. Separate Emotion from Constraint', text: 'The King felt dread; the system faced power-vacuum risk. Never mistake a stakeholder’s emotional expression for the actual system problem.' },
        { step: '2. Triangulate Conflicting Stakeholders', text: 'Executive sponsor + Operations lead + End citizen will always disagree. Map them into Facts, Assumptions, and Unknowns before taking action.' },
        { step: '3. Frame the Problem Before Designing the Solution', text: 'A well-scoped problem statement makes the right decision obvious, while premature solutions merely burn royal treasury and team energy.' }
      ]
    },
    postTest: {
      prompt: 'Post-test: In one line, what do YOU think the real problem is?',
      compareWithDay1: true
    },
    feedback: {
      ratingPrompt: 'How would you rate this 3-Day Problem Discovery Chronicle? (1-5)',
      sharePrompt: 'Which moment would you tell a friend about?'
    }
  }
];

function mergeDropWithDefaults(def, found) {
  if (!found) return def;
  const isEnabled = found.video?.enabled !== undefined
    ? Boolean(found.video.enabled)
    : (found.videoEnabled !== undefined ? Boolean(found.videoEnabled) : Boolean(def.video?.enabled));
  const rawYt = found.video?.youtubeUrl || found.youtubeUrl || def.video?.youtubeUrl || '';
  const yt = (def.dayNumber === 1 && (!rawYt || rawYt.includes('dQw4w9WgXcQ'))) ? 'https://youtu.be/UDIcRkHsqOs' : rawYt;

  // Question configuration resolution: 'mcq' | 'text' | 'both'
  const qType = found.questionType || def.questionType || (
    Number(def.dayNumber) === 3
      ? 'both'
      : (found.poll && found.openQuestion ? 'both' : (found.poll ? 'mcq' : (found.openQuestion ? 'text' : 'both')))
  );

  let pollData = found.poll;
  if (!pollData) {
    if (Number(def.dayNumber) === 3 && found.recommendationPoll) {
      pollData = {
        question: found.recommendationPoll.question || def.poll?.question || 'Your recommendation: Which strategic bet should King Dasharatha make?',
        options: (found.recommendationPoll.options || def.poll?.options || []).map((o, idx) => ({
          key: o.key || String.fromCharCode(65 + idx),
          text: o.text || '',
          archetype: o.archetype || o.role || ''
        }))
      };
    } else {
      pollData = def.poll;
    }
  }

  let openData = found.openQuestion;
  if (!openData) {
    if (Number(def.dayNumber) === 3 && found.synthesis) {
      openData = {
        prompt: found.synthesis.question || def.openQuestion?.prompt || 'Write your problem statement in ONE sentence.',
        helper: def.openQuestion?.helper || 'Reduce the fog of Ayodhya into ONE definitive statement.',
        placeholder: def.openQuestion?.placeholder || 'Ayodhya’s core problem is...',
        sampleAnswer: found.synthesis.sampleAnswer || def.openQuestion?.sampleAnswer || ''
      };
    } else {
      openData = def.openQuestion;
    }
  }

  return {
    ...def,
    ...found,
    videoEnabled: isEnabled,
    youtubeUrl: yt,
    questionType: qType,
    video: {
      ...def.video,
      ...(found.video || {}),
      enabled: isEnabled,
      youtubeUrl: yt
    },
    poll: pollData,
    openQuestion: openData,
    recommendationPoll: Number(def.dayNumber) === 3 ? (found.recommendationPoll || (pollData ? {
      question: pollData.question,
      options: pollData.options
    } : def.recommendationPoll)) : found.recommendationPoll,
    synthesis: Number(def.dayNumber) === 3 ? (found.synthesis || (openData ? {
      question: openData.prompt,
      sampleAnswer: openData.sampleAnswer,
      commonPatterns: def.synthesis?.commonPatterns
    } : def.synthesis)) : found.synthesis
  };
}

function RamayanaChronicleTab({ courseId }) {
  const [drops, setDrops] = useState(DEFAULT_RAMAYANA_DROPS);
  const [selectedDay, setSelectedDay] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const d = parseInt(params.get('day'), 10);
      if ([1, 2, 3].includes(d)) return d;
      const today = getChronicleTodayStr();
      if (today >= '2026-11-07') return 3;
      if (today >= '2026-11-06') return 2;
      return 1;
    } catch {
      return 1;
    }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [imageUploadMode, setImageUploadMode] = useState('upload'); // 'upload' | 'url'
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [imageCompressing, setImageCompressing] = useState(false);
  const chronicleFileInputRef = useRef(null);

  // Form states for the selected drop
  const [currentDrop, setCurrentDrop] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const d = parseInt(params.get('day'), 10);
      const targetDay = [1, 2, 3].includes(d) ? d : (getChronicleTodayStr() >= '2026-11-07' ? 3 : getChronicleTodayStr() >= '2026-11-06' ? 2 : 1);
      const found = DEFAULT_RAMAYANA_DROPS.find(drop => Number(drop.dayNumber) === targetDay);
      return found || DEFAULT_RAMAYANA_DROPS[0];
    } catch {
      return DEFAULT_RAMAYANA_DROPS[0];
    }
  });

  const compressChronicleImage = (file, callback) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, JPEG, WEBP, SVG).');
      return;
    }
    setImageCompressing(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      if (file.type === 'image/svg+xml' || file.size < 40000) {
        setImageCompressing(false);
        callback(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const MAX_SIZE = 1200;
          if (width > height) {
            if (width > MAX_SIZE) {
              height = Math.round((height * MAX_SIZE) / width);
              width = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              width = Math.round((width * MAX_SIZE) / height);
              height = MAX_SIZE;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.85);
          setImageCompressing(false);
          callback(compressed);
        } catch (err) {
          console.error('Error compressing image, fallback to raw dataUrl', err);
          setImageCompressing(false);
          callback(dataUrl);
        }
      };
      img.onerror = () => {
        setImageCompressing(false);
        callback(dataUrl);
      };
      img.src = dataUrl;
    };
    reader.onerror = () => {
      setImageCompressing(false);
      alert('Failed to read image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleChronicleFileSelect = (file) => {
    if (!file) return;
    compressChronicleImage(file, (dataUrl) => {
      handleFieldChange('imageUrl', dataUrl);
    });
  };

  useEffect(() => {
    loadDrops();
  }, [courseId]);

  async function loadDrops() {
    setLoading(true);
    try {
      let savedLocalDrops = null;
      try {
        const raw = localStorage.getItem('pmx_chronicle_admin_drops');
        if (raw) savedLocalDrops = JSON.parse(raw);
      } catch (e) {}

      const { data } = await adminGetWeeks(courseId);
      if (Array.isArray(data.ramayanaDrops) && data.ramayanaDrops.length > 0) {
        // Merge fetched drops from dedicated ramayana table with defaults
        const merged = DEFAULT_RAMAYANA_DROPS.map(def => {
          const found = data.ramayanaDrops.find(d => Number(d.dayNumber) === Number(def.dayNumber));
          return mergeDropWithDefaults(def, found);
        });
        setDrops(merged);
        const active = merged.find(d => Number(d.dayNumber) === Number(selectedDay)) || merged[0];
        setCurrentDrop(active);
      } else if (Array.isArray(data.weeks)) {
        // Fallback: check if drops were stored as week items
        const ramayanaWeeks = data.weeks.filter(w => (w.weekId || '').startsWith('__ramayana_drop_') || (w.weekId || '') === '__ramayana__');
        if (ramayanaWeeks.length > 0) {
          const merged = DEFAULT_RAMAYANA_DROPS.map(def => {
            const foundWeek = ramayanaWeeks.find(w => w.weekId === `__ramayana_drop_${def.dayNumber}__`);
            if (foundWeek) {
              let parsedDrop = {};
              try {
                if (foundWeek.textContent) parsedDrop = JSON.parse(foundWeek.textContent);
              } catch (e) {}
              const combined = {
                ...parsedDrop,
                title: foundWeek.title || parsedDrop.title || def.title,
                subtitle: foundWeek.description || parsedDrop.subtitle || def.subtitle,
                youtubeUrl: foundWeek.youtubeUrl || parsedDrop.youtubeUrl
              };
              return mergeDropWithDefaults(def, combined);
            }
            return def;
          });
          setDrops(merged);
          const active = merged.find(d => Number(d.dayNumber) === Number(selectedDay)) || merged[0];
          setCurrentDrop(active);
        } else if (Array.isArray(savedLocalDrops) && savedLocalDrops.length > 0) {
          const merged = DEFAULT_RAMAYANA_DROPS.map(def => {
            const found = savedLocalDrops.find(d => Number(d.dayNumber) === Number(def.dayNumber));
            return mergeDropWithDefaults(def, found);
          });
          setDrops(merged);
          const active = merged.find(d => Number(d.dayNumber) === Number(selectedDay)) || merged[0];
          setCurrentDrop(active);
        } else {
          setDrops(DEFAULT_RAMAYANA_DROPS);
          setCurrentDrop(DEFAULT_RAMAYANA_DROPS[0]);
        }
      } else {
        setDrops(DEFAULT_RAMAYANA_DROPS);
        setCurrentDrop(DEFAULT_RAMAYANA_DROPS[0]);
      }
    } catch (err) {
      console.error('Failed to load Ramayana drops:', err);
      try {
        const raw = localStorage.getItem('pmx_chronicle_admin_drops');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const merged = DEFAULT_RAMAYANA_DROPS.map(def => {
              const found = parsed.find(d => Number(d.dayNumber) === Number(def.dayNumber));
              return mergeDropWithDefaults(def, found);
            });
            setDrops(merged);
            setCurrentDrop(merged.find(d => Number(d.dayNumber) === Number(selectedDay)) || merged[0]);
          }
        }
      } catch (e) {}
      setMessage('Using default chronicle drops.');
    } finally {
      setLoading(false);
    }
  }

  const handleSelectDay = (dayNum) => {
    setSelectedDay(dayNum);
    const drop = drops.find(d => Number(d.dayNumber) === Number(dayNum));
    if (drop) {
      const def = DEFAULT_RAMAYANA_DROPS.find(d => Number(d.dayNumber) === Number(dayNum)) || DEFAULT_RAMAYANA_DROPS[0];
      setCurrentDrop(mergeDropWithDefaults(def, JSON.parse(JSON.stringify(drop))));
    }
  };

  const handleFieldChange = (field, value) => {
    setCurrentDrop(prev => ({ ...prev, [field]: value }));
  };

  const handleNestedFieldChange = (parent, field, value) => {
    setCurrentDrop(prev => ({
      ...prev,
      [parent]: {
        ...(prev[parent] || {}),
        [field]: value
      }
    }));
  };

  const activeQuestionType = currentDrop.questionType || (
    Number(currentDrop.dayNumber) === 3
      ? 'both'
      : (currentDrop.poll && currentDrop.openQuestion ? 'both' : (currentDrop.poll ? 'mcq' : (currentDrop.openQuestion ? 'text' : 'both')))
  );

  const handleSelectQuestionType = (newType) => {
    setCurrentDrop(prev => {
      const updated = { ...prev, questionType: newType };
      // Ensure poll exists if 'mcq' or 'both'
      if ((newType === 'mcq' || newType === 'both') && (!updated.poll || !updated.poll.options?.length)) {
        if (Number(prev.dayNumber) === 3 && updated.recommendationPoll) {
          updated.poll = {
            question: updated.recommendationPoll.question || 'Your recommendation: Which strategic bet should King Dasharatha make?',
            options: (updated.recommendationPoll.options || []).map(o => ({ ...o, archetype: o.archetype || '' }))
          };
        } else if (Number(prev.dayNumber) === 3) {
          updated.poll = {
            question: 'Your recommendation: Which strategic bet should King Dasharatha make?',
            options: [
              { key: 'A', text: 'Option A: Authorize the Putrakameshti Yajna immediately', archetype: 'The Emotional Pacifier' },
              { key: 'B', text: 'Option B: Establish a provisional ministerial council', archetype: 'The Bureaucratic Stabilizer' },
              { key: 'C', text: 'Option C: Execute a hybrid strategy: dynastic continuity + decentralized governance', archetype: 'The Strategic PM' }
            ]
          };
        } else {
          updated.poll = {
            question: 'Your challenge question:',
            options: [
              { key: 'A', text: 'Option A', archetype: 'Perspective 1' },
              { key: 'B', text: 'Option B', archetype: 'Perspective 2' },
              { key: 'C', text: 'Option C', archetype: 'Perspective 3' }
            ]
          };
        }
      }

      // Ensure openQuestion exists if 'text' or 'both'
      if ((newType === 'text' || newType === 'both') && !updated.openQuestion) {
        if (Number(prev.dayNumber) === 3 && updated.synthesis) {
          updated.openQuestion = {
            prompt: updated.synthesis.question || 'Write your problem statement in ONE sentence.',
            helper: 'Reduce the fog of Ayodhya into ONE definitive statement.',
            placeholder: 'Ayodhya’s core problem is...',
            sampleAnswer: updated.synthesis.sampleAnswer || ''
          };
        } else if (Number(prev.dayNumber) === 3) {
          updated.openQuestion = {
            prompt: 'Write your problem statement in ONE sentence.',
            helper: 'Reduce the fog of Ayodhya into ONE definitive statement.',
            placeholder: 'Ayodhya’s core problem is...',
            sampleAnswer: '“Ayodhya’s leadership is paralyzed by the emotional burden of childlessness, mistaking dynastic succession anxiety for an immediate administrative emergency while neglecting the citizen confidence that truly protects the realm.”'
          };
        } else {
          updated.openQuestion = {
            prompt: 'In one sentence, what is the core problem?',
            helper: 'Reply in one concise sentence.',
            placeholder: 'Your answer...'
          };
        }
      }

      if (Number(prev.dayNumber) === 3) {
        if (updated.poll) {
          updated.recommendationPoll = {
            question: updated.poll.question,
            options: updated.poll.options
          };
        }
        if (updated.openQuestion) {
          updated.synthesis = {
            ...(updated.synthesis || {}),
            question: updated.openQuestion.prompt,
            sampleAnswer: updated.openQuestion.sampleAnswer
          };
        }
      }

      return updated;
    });
  };

  const handlePollQuestionChange = (newQuestion) => {
    setCurrentDrop(prev => {
      const nextPoll = { ...(prev.poll || {}), question: newQuestion };
      const nextDrop = { ...prev, poll: nextPoll };
      if (Number(prev.dayNumber) === 3) {
        nextDrop.recommendationPoll = {
          ...(prev.recommendationPoll || {}),
          question: newQuestion,
          options: nextPoll.options || []
        };
      }
      return nextDrop;
    });
  };

  const handlePollOptionChange = (idx, field, value) => {
    setCurrentDrop(prev => {
      const currentOpts = [...(prev.poll?.options || [])];
      if (!currentOpts[idx]) return prev;
      currentOpts[idx] = { ...currentOpts[idx], [field]: value };
      const nextPoll = { ...(prev.poll || {}), options: currentOpts };
      const nextDrop = { ...prev, poll: nextPoll };
      if (Number(prev.dayNumber) === 3) {
        nextDrop.recommendationPoll = {
          ...(prev.recommendationPoll || {}),
          options: currentOpts
        };
      }
      return nextDrop;
    });
  };

  const handleAddPollOption = () => {
    setCurrentDrop(prev => {
      const currentOpts = [...(prev.poll?.options || [])];
      const nextChar = String.fromCharCode(65 + currentOpts.length);
      const nextKey = currentOpts.length < 26 ? nextChar : `Option ${currentOpts.length + 1}`;
      const newOption = {
        key: nextKey,
        text: '',
        archetype: ''
      };
      const updatedOpts = [...currentOpts, newOption];
      const nextPoll = { ...(prev.poll || {}), options: updatedOpts };
      const nextDrop = { ...prev, poll: nextPoll };
      if (Number(prev.dayNumber) === 3) {
        nextDrop.recommendationPoll = {
          ...(prev.recommendationPoll || {}),
          options: updatedOpts
        };
      }
      return nextDrop;
    });
  };

  const handleRemovePollOption = (idxToRemove) => {
    setCurrentDrop(prev => {
      const currentOpts = [...(prev.poll?.options || [])];
      if (currentOpts.length <= 2) {
        alert('A poll must have at least 2 options.');
        return prev;
      }
      const updatedOpts = currentOpts.filter((_, idx) => idx !== idxToRemove);
      const nextPoll = { ...(prev.poll || {}), options: updatedOpts };
      const nextDrop = { ...prev, poll: nextPoll };
      if (Number(prev.dayNumber) === 3) {
        nextDrop.recommendationPoll = {
          ...(prev.recommendationPoll || {}),
          options: updatedOpts
        };
      }
      return nextDrop;
    });
  };

  const handleOpenQuestionChange = (field, value) => {
    setCurrentDrop(prev => {
      const nextOpen = {
        ...(prev.openQuestion || {}),
        [field]: value
      };
      const nextDrop = { ...prev, openQuestion: nextOpen };
      if (Number(prev.dayNumber) === 3) {
        if (field === 'prompt') {
          nextDrop.synthesis = {
            ...(prev.synthesis || {}),
            question: value
          };
        }
        if (field === 'sampleAnswer') {
          nextDrop.synthesis = {
            ...(prev.synthesis || {}),
            sampleAnswer: value
          };
        }
      }
      return nextDrop;
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      let dropToSave = { ...currentDrop };
      if (Number(dropToSave.dayNumber) === 3) {
        if (dropToSave.poll) {
          dropToSave.recommendationPoll = {
            question: dropToSave.poll.question,
            options: dropToSave.poll.options
          };
        }
        if (dropToSave.openQuestion) {
          dropToSave.synthesis = {
            ...(dropToSave.synthesis || {}),
            question: dropToSave.openQuestion.prompt,
            sampleAnswer: dropToSave.openQuestion.sampleAnswer
          };
        }
      }

      await adminSaveRamayanaDrop(courseId, dropToSave);
      setMessage(`✓ Day ${dropToSave.dayNumber} drop saved successfully!`);
      // Update local drops list and persist to localStorage
      setDrops(prev => {
        const next = [...prev];
        const idx = next.findIndex(d => Number(d.dayNumber) === Number(dropToSave.dayNumber));
        if (idx >= 0) next[idx] = dropToSave;
        else next.push(dropToSave);
        try {
          localStorage.setItem('pmx_chronicle_admin_drops', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
      setCurrentDrop(dropToSave);
    } catch (err) {
      console.error('Failed to save drop:', err);
      // Fallback: save locally in browser so edits are never lost
      setDrops(prev => {
        const next = [...prev];
        const idx = next.findIndex(d => Number(d.dayNumber) === Number(currentDrop.dayNumber));
        if (idx >= 0) next[idx] = currentDrop;
        else next.push(currentDrop);
        try {
          localStorage.setItem('pmx_chronicle_admin_drops', JSON.stringify(next));
        } catch (e) {}
        return next;
      });
      setMessage('✓ Saved to local cache! (Backend update: ' + (err.response?.data?.message || err.message) + ')');
    } finally {
      setSaving(false);
    }
  };

  const todayStr = getChronicleTodayStr();
  const isDropLive = (Number(currentDrop.dayNumber) === 1) || ((currentDrop.unlockDate || '') <= todayStr);
  const isCurrentVideoEnabled = currentDrop.video?.enabled !== undefined
    ? Boolean(currentDrop.video?.enabled)
    : (currentDrop.videoEnabled !== undefined
        ? Boolean(currentDrop.videoEnabled)
        : (Number(currentDrop.dayNumber) === 1));

  const handleToggleVideo = () => {
    const nextVal = !isCurrentVideoEnabled;
    handleFieldChange('videoEnabled', nextVal);
    handleNestedFieldChange('video', 'enabled', nextVal);
  };

  return (
    <div>
      {/* Tab Header Banner */}
      <div style={{
        ...s.card,
        background: 'linear-gradient(135deg, #FFF9D2 0%, #FFF3A7 100%)',
        border: '2px solid #111111',
        boxShadow: '4px 4px 0px #111111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
            <span style={{ fontSize: '1.4rem' }}>🏹</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#111111' }}>
              Ramayana Chronicle Manager
            </h2>
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#444' }}>
            Schedule and configure daily problem-discovery drops. <strong>Day 1</strong> and <strong>Day 2</strong> are LIVE; <strong>Day 3</strong> unlocks on 7th Nov. (Calendar synced to IST: <strong>{todayStr}</strong>).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            type="button"
            style={{
              ...s.btn,
              background: previewMode ? '#111111' : '#fff',
              color: previewMode ? '#fff' : '#111111',
              border: '2px solid #111111',
              boxShadow: '2px 2px 0px #111111'
            }}
            onClick={() => setPreviewMode(!previewMode)}
          >
            {previewMode ? '✏️ Exit Preview' : '👁️ Preview Student View'}
          </button>
        </div>
      </div>

      {message && (
        <div style={{
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          background: message.includes('Error') ? '#FEE2E2' : '#DCFCE7',
          color: message.includes('Error') ? '#991B1B' : '#166534',
          fontWeight: 600,
          border: '1.5px solid currentColor'
        }}>
          {message}
        </div>
      )}

      {/* Day Selector Pills */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
        {[1, 2, 3].map(day => {
          const dropItem = drops.find(d => Number(d.dayNumber) === day) || {};
          const isLive = (dropItem.unlockDate || '') <= todayStr;
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => handleSelectDay(day)}
              style={{
                padding: '0.65rem 1.25rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.875rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '2px solid #111111',
                background: isSelected ? '#FF4F81' : '#fff',
                color: isSelected ? '#fff' : '#111111',
                boxShadow: isSelected ? '3px 3px 0px #111111' : '1px 1px 0px #111111',
                transition: 'all 0.15s ease'
              }}
            >
              <span>Day {day}</span>
              <span style={{
                fontSize: '0.7rem',
                padding: '0.15rem 0.45rem',
                borderRadius: '999px',
                background: isSelected ? 'rgba(255,255,255,0.25)' : isLive ? '#DCFCE7' : '#FEF3C7',
                color: isSelected ? '#fff' : isLive ? '#166534' : '#92400E'
              }}>
                {isLive ? 'LIVE' : `Unlocks ${dropItem.unlockDate || 'Soon'}`}
              </span>
              {(() => {
                const isVidOn = dropItem.video?.enabled !== undefined
                  ? Boolean(dropItem.video.enabled)
                  : (dropItem.videoEnabled !== undefined
                      ? Boolean(dropItem.videoEnabled)
                      : (day === 1));
                return (
                  <span style={{
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    padding: '0.1rem 0.4rem',
                    borderRadius: '4px',
                    border: '1px solid currentColor',
                    background: isSelected ? 'rgba(0,0,0,0.18)' : isVidOn ? '#EFF6FF' : '#F1F5F9',
                    color: isSelected ? '#fff' : isVidOn ? '#1D4ED8' : '#64748B'
                  }}>
                    {isVidOn ? '🎥 Video On' : '🚫 Video Off'}
                  </span>
                );
              })()}
            </button>
          );
        })}
      </div>

      {previewMode ? (
        /* Preview Card */
        <div style={{
          ...s.card,
          border: '3px solid #111111',
          boxShadow: '6px 6px 0px #111111',
          background: '#FFFCEB',
          padding: '2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '2px dashed #111111', pb: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, background: '#FF4F81', color: '#fff', padding: '0.2rem 0.6rem', border: '1px solid #111' }}>
                DAY {currentDrop.dayNumber}
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 900, margin: '0.5rem 0 0.2rem', color: '#111111' }}>
                {currentDrop.title}
              </h3>
              <p style={{ margin: 0, color: '#666', fontWeight: 600 }}>{currentDrop.subtitle}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{
                display: 'inline-block',
                padding: '0.4rem 0.8rem',
                border: '2px solid #111111',
                fontWeight: 800,
                fontSize: '0.75rem',
                background: isDropLive ? '#A7F3D0' : '#FDE68A',
                boxShadow: '2px 2px 0px #111'
              }}>
                {isDropLive ? '🟢 LIVE ON SITE' : `🔒 UNLOCKS ON ${currentDrop.unlockDate}`}
              </span>
            </div>
          </div>

          {/* Intro Lines & Image */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ background: '#fff', padding: '1.25rem', border: '2px solid #111', boxShadow: '3px 3px 0px #111' }}>
              <h4 style={{ margin: '0 0 0.75rem', fontWeight: 800, color: '#FF4F81' }}>🎬 Scene Narrative:</h4>
              {(currentDrop.introLines || []).map((line, idx) => (
                <p key={idx} style={{ margin: '0 0 0.6rem', fontSize: '0.9rem', lineHeight: '1.5', color: '#222' }}>
                  {line}
                </p>
              ))}
            </div>
            <div>
              <img
                src={currentDrop.imageUrl || '/ayodhya_dawn.jpg'}
                alt="Scene"
                style={{ width: '100%', height: '220px', objectFit: 'cover', border: '2px solid #111', boxShadow: '3px 3px 0px #111' }}
              />
              <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.4rem', fontStyle: 'italic' }}>
                {currentDrop.imageCaption}
              </p>
            </div>
          </div>

          {/* If Day 2: Poll FIRST, then Callout Note, then Video Briefing */}
          {Number(currentDrop.dayNumber) === 2 ? (
            <>
              {/* Question Preview in Student Preview Mode */}
              {(activeQuestionType === 'mcq' || activeQuestionType === 'both') && currentDrop.poll && (
                <div style={{ background: '#fff', border: '2px solid #111', padding: '1.25rem', marginBottom: '1.5rem', boxShadow: '3px 3px 0px #111' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontWeight: 800 }}>📊 Poll / MCQ: {currentDrop.poll.question}</h4>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, background: '#FEF08A', border: '1px solid #111', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      MCQ
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.75rem' }}>
                    {(currentDrop.poll.options || []).map((opt, i) => (
                      <div key={i} style={{ padding: '0.6rem 0.8rem', border: '1.5px solid #111', background: '#FFF3A7', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{opt.key ? `(${opt.key}) ` : ''}{opt.text}</span>
                        {(opt.archetype || opt.role) && (
                          <span style={{ fontSize: '0.7rem', fontStyle: 'italic', color: '#854d0e', background: '#fff', padding: '0.1rem 0.4rem', border: '1px solid #854d0e', borderRadius: '3px' }}>
                            {opt.archetype || opt.role}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(activeQuestionType === 'text' || activeQuestionType === 'both') && currentDrop.openQuestion && (
                <div style={{ background: '#fff', border: '2px solid #111', padding: '1.25rem', marginBottom: '1.5rem', boxShadow: '3px 3px 0px #111' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontWeight: 800 }}>✍️ Text Question: {currentDrop.openQuestion.prompt}</h4>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, background: '#D1FAE5', color: '#065F46', border: '1px solid #111', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      Text Response
                    </span>
                  </div>
                  {currentDrop.openQuestion.helper && (
                    <p style={{ margin: '0.25rem 0 0.75rem', fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>
                      {currentDrop.openQuestion.helper}
                    </p>
                  )}
                  <div style={{ padding: '0.75rem', border: '1.5px dashed #94a3b8', background: '#F8FAFC', borderRadius: '6px', fontSize: '0.8rem', color: '#64748b' }}>
                    {currentDrop.openQuestion.placeholder || 'Students type their answer here...'}
                  </div>
                  {currentDrop.openQuestion.sampleAnswer && (
                    <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.8rem', background: '#FEF9C3', border: '1px solid #CA8A04', borderRadius: '6px', fontSize: '0.75rem' }}>
                      <strong style={{ color: '#854D0E' }}>Sample / Model Answer:</strong> {currentDrop.openQuestion.sampleAnswer}
                    </div>
                  )}
                </div>
              )}

              {/* Note below poll and video: ONLY when video is enabled */}
              {isCurrentVideoEnabled ? (
                <>
                  {/* Note below poll explaining that video has the interviews by each stakeholder */}
                  <div style={{
                    background: '#FEF08A',
                    border: '2px solid #111',
                    padding: '1rem 1.25rem',
                    marginBottom: '1.5rem',
                    boxShadow: '3px 3px 0px #111',
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'center'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>🎥</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111' }}>
                      <span style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: '#854d0e', display: 'block', fontWeight: 800 }}>
                        Recorded Stakeholder Interviews
                      </span>
                      The video below contains the recorded interviews conducted with each stakeholder (King Dasharatha, Chief Minister Sumantra, and the Citizen of Ayodhya).
                    </div>
                  </div>

                  {/* Day 2 Video Preview */}
                  <div style={{
                    background: '#fff',
                    border: '2px solid #111',
                    padding: '1.25rem',
                    marginBottom: '1.5rem',
                    boxShadow: '3px 3px 0px #111'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                        🎥 Day 2 Stakeholder Video Briefing (YouTube)
                      </span>
                      <span style={{ fontWeight: 800, color: '#188ab2' }}>
                        {currentDrop.video?.headline || '“Three voices. One throne. Who do you trust?”'}
                      </span>
                    </div>
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', border: '1.5px solid #111', background: '#000', borderRadius: '6px' }}>
                      <iframe
                        src={getYouTubeEmbedUrl(currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl || 'https://youtu.be/UDIcRkHsqOs')}
                        title="Day 2 Video Brief"
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                    {currentDrop.video?.caption && (
                      <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>
                        {currentDrop.video.caption}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <div style={{
                  background: '#F1F5F9',
                  border: '2px dashed #64748B',
                  borderRadius: '8px',
                  padding: '1rem 1.25rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.85rem',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <span style={{ fontSize: '1.4rem' }}>🚫</span>
                  <div>
                    <strong style={{ color: '#1E293B', display: 'block' }}>Day 2 Video Section is Currently Disabled</strong>
                    <span>Students see the 3 stakeholder interviews and proceed directly to the PM Discovery Worksheet without any video player.</span>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* YouTube Video Preview for Day 1 or Day 3 */}
              {isCurrentVideoEnabled && (currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl) ? (
                <div style={{
                  background: '#fff',
                  border: '2px solid #111',
                  padding: '1.25rem',
                  marginBottom: '1.5rem',
                  boxShadow: '3px 3px 0px #111'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                      🎥 {Number(currentDrop.dayNumber) === 1 ? "The King's Video Briefing (YouTube)" : `Day ${currentDrop.dayNumber} Video Briefing (YouTube)`}
                    </span>
                    <span style={{ fontWeight: 800, color: '#188ab2' }}>
                      {currentDrop.video?.headline || (Number(currentDrop.dayNumber) === 1 ? '“I have no heir. Fix this.”' : `Day ${currentDrop.dayNumber} Briefing`)}
                    </span>
                  </div>
                  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', border: '1.5px solid #111', background: '#000', borderRadius: '6px' }}>
                    <iframe
                      src={getYouTubeEmbedUrl(currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl)}
                      title={`Day ${currentDrop.dayNumber} Video Brief`}
                      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  {currentDrop.video?.caption && (
                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>
                      {currentDrop.video.caption}
                    </p>
                  )}
                </div>
              ) : !isCurrentVideoEnabled ? (
                <div style={{
                  background: '#F1F5F9',
                  border: '2px dashed #64748B',
                  borderRadius: '8px',
                  padding: '1rem 1.25rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.85rem',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <span style={{ fontSize: '1.4rem' }}>🚫</span>
                  <div>
                    <strong style={{ color: '#1E293B', display: 'block' }}>Day {currentDrop.dayNumber} Video Section is Currently Disabled</strong>
                    <span>The video player is hidden from students.</span>
                  </div>
                </div>
              ) : null}

              {/* Question Preview in Student Preview Mode */}
              {(activeQuestionType === 'mcq' || activeQuestionType === 'both') && currentDrop.poll && (
                <div style={{ background: '#fff', border: '2px solid #111', padding: '1.25rem', marginBottom: '1.5rem', boxShadow: '3px 3px 0px #111' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontWeight: 800 }}>📊 Poll / MCQ: {currentDrop.poll.question}</h4>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, background: '#FEF08A', border: '1px solid #111', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      MCQ
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.75rem' }}>
                    {(currentDrop.poll.options || []).map((opt, i) => (
                      <div key={i} style={{ padding: '0.6rem 0.8rem', border: '1.5px solid #111', background: '#FFF3A7', fontWeight: 600, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{opt.key ? `(${opt.key}) ` : ''}{opt.text}</span>
                        {(opt.archetype || opt.role) && (
                          <span style={{ fontSize: '0.7rem', fontStyle: 'italic', color: '#854d0e', background: '#fff', padding: '0.1rem 0.4rem', border: '1px solid #854d0e', borderRadius: '3px' }}>
                            {opt.archetype || opt.role}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(activeQuestionType === 'text' || activeQuestionType === 'both') && currentDrop.openQuestion && (
                <div style={{ background: '#fff', border: '2px solid #111', padding: '1.25rem', marginBottom: '1.5rem', boxShadow: '3px 3px 0px #111' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontWeight: 800 }}>✍️ Text Question: {currentDrop.openQuestion.prompt}</h4>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, background: '#D1FAE5', color: '#065F46', border: '1px solid #111', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                      Text Response
                    </span>
                  </div>
                  {currentDrop.openQuestion.helper && (
                    <p style={{ margin: '0.25rem 0 0.75rem', fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>
                      {currentDrop.openQuestion.helper}
                    </p>
                  )}
                  <div style={{ padding: '0.75rem', border: '1.5px dashed #94a3b8', background: '#F8FAFC', borderRadius: '6px', fontSize: '0.8rem', color: '#64748b' }}>
                    {currentDrop.openQuestion.placeholder || 'Students type their answer here...'}
                  </div>
                  {currentDrop.openQuestion.sampleAnswer && (
                    <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.8rem', background: '#FEF9C3', border: '1px solid #CA8A04', borderRadius: '6px', fontSize: '0.75rem' }}>
                      <strong style={{ color: '#854D0E' }}>Sample / Model Answer:</strong> {currentDrop.openQuestion.sampleAnswer}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Cliffhanger */}
          {currentDrop.cliffhanger && (
            <div style={{ background: '#111', color: '#fff', padding: '1rem 1.5rem', fontWeight: 800, textAlign: 'center', boxShadow: '4px 4px 0px #FF4F81' }}>
              🔮 {currentDrop.cliffhanger}
            </div>
          )}
        </div>
      ) : (
        /* Edit Form */
        <form onSubmit={handleSave} style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
              Edit Details for Day {currentDrop.dayNumber}
            </h3>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '0.3rem 0.6rem',
              borderRadius: '6px',
              border: '1px solid #111',
              background: isDropLive ? '#DCFCE7' : '#FEF3C7',
              color: isDropLive ? '#166534' : '#92400E'
            }}>
              {isDropLive ? '🟢 Currently Active on Site' : `Scheduled for ${currentDrop.unlockDate}`}
            </span>
          </div>

          <div style={s.grid2} className="admin-grid2">
            <div>
              <label style={s.label}>Title</label>
              <input
                type="text"
                style={s.input}
                value={currentDrop.title || ''}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                required
              />
            </div>
            <div>
              <label style={s.label}>Unlock Date (YYYY-MM-DD)</label>
              <input
                type="date"
                style={s.input}
                value={currentDrop.unlockDate || ''}
                onChange={(e) => handleFieldChange('unlockDate', e.target.value)}
                required
              />
            </div>
          </div>

          <div style={s.grid2} className="admin-grid2">
            <div>
              <label style={s.label}>Subtitle / Phase</label>
              <input
                type="text"
                style={s.input}
                value={currentDrop.subtitle || ''}
                onChange={(e) => handleFieldChange('subtitle', e.target.value)}
              />
            </div>
            <div>
              <label style={s.label}>Learning Theme</label>
              <input
                type="text"
                style={s.input}
                value={currentDrop.theme || ''}
                onChange={(e) => handleFieldChange('theme', e.target.value)}
              />
            </div>
          </div>

          {/* 4 lines of Ayodhya scene */}
          <div style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
            <label style={s.label}>🎬 4-Line Narrative Scene (One sentence per line)</label>
            <textarea
              style={{ ...s.textarea, minHeight: '110px' }}
              value={(currentDrop.introLines || []).join('\n')}
              onChange={(e) => handleFieldChange('introLines', e.target.value.split('\n'))}
              placeholder="Enter 4 lines for the Ayodhya scene..."
            />
          </div>

          {/* Image Config & Upload for Day N */}
          <div style={{ ...s.qPanel, border: '2px solid #111', background: '#F8FAFC', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#111', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span>🖼️ Scene Image & Upload (Day {currentDrop.dayNumber})</span>
              </div>
              {/* Mode Toggles */}
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => setImageUploadMode('upload')}
                  style={{
                    padding: '0.3rem 0.7rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    borderRadius: '6px',
                    border: '1.5px solid #111',
                    background: imageUploadMode === 'upload' ? '#FEF08A' : '#fff',
                    color: '#111',
                    cursor: 'pointer',
                    boxShadow: imageUploadMode === 'upload' ? '1.5px 1.5px 0px #111' : 'none'
                  }}
                >
                  📁 Upload Image File
                </button>
                <button
                  type="button"
                  onClick={() => setImageUploadMode('url')}
                  style={{
                    padding: '0.3rem 0.7rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    borderRadius: '6px',
                    border: '1.5px solid #111',
                    background: imageUploadMode === 'url' ? '#FEF08A' : '#fff',
                    color: '#111',
                    cursor: 'pointer',
                    boxShadow: imageUploadMode === 'url' ? '1.5px 1.5px 0px #111' : 'none'
                  }}
                >
                  🔗 Paste Image URL
                </button>
              </div>
            </div>

            {imageUploadMode === 'upload' ? (
              <div style={{ marginBottom: '0.75rem' }}>
                <input
                  ref={chronicleFileInputRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleChronicleFileSelect(e.target.files[0]);
                    }
                  }}
                />
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDraggingImage(true); }}
                  onDragLeave={() => setIsDraggingImage(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingImage(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleChronicleFileSelect(e.dataTransfer.files[0]);
                    }
                  }}
                  onClick={() => chronicleFileInputRef.current?.click()}
                  style={{
                    border: `2px dashed ${isDraggingImage ? '#FF4F81' : '#64748b'}`,
                    borderRadius: '8px',
                    padding: '1.25rem 1rem',
                    textAlign: 'center',
                    background: isDraggingImage ? '#FFF1F2' : '#ffffff',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>
                    {imageCompressing ? '⏳' : '📥'}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#111', marginBottom: '0.2rem' }}>
                    {imageCompressing ? 'Processing image...' : 'Click to browse or drag & drop image file here'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    Supports PNG, JPG, JPEG, WEBP, SVG • Auto-optimized for web
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ marginBottom: '0.75rem' }}>
                <label style={s.label}>Direct Image URL</label>
                <input
                  type="text"
                  style={s.input}
                  value={currentDrop.imageUrl || ''}
                  onChange={(e) => handleFieldChange('imageUrl', e.target.value)}
                  placeholder="/ayodhya_dawn.jpg or https://images.unsplash.com/..."
                />
              </div>
            )}

            {/* Caption input */}
            <div>
              <label style={s.label}>Scene Image Caption</label>
              <input
                type="text"
                style={s.input}
                value={currentDrop.imageCaption || ''}
                onChange={(e) => handleFieldChange('imageCaption', e.target.value)}
                placeholder={
                  Number(currentDrop.dayNumber) === 1
                    ? 'Ayodhya at dawn: The sacred palace courtyards before the King’s summons.'
                    : Number(currentDrop.dayNumber) === 2
                    ? 'The Inner Court: Dasharatha, Sumantra, and citizens gather under the palace archway.'
                    : 'The Grand Durbar: Courtiers and ministers await your strategic problem diagnosis.'
                }
              />
            </div>

            {/* Image Thumbnail Preview & Clear */}
            {currentDrop.imageUrl && (
              <div style={{ marginTop: '0.75rem', borderTop: '1px dashed #cbd5e1', paddingTop: '0.75rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '120px', height: '75px', borderRadius: '6px', overflow: 'hidden', border: '1.5px solid #111', flexShrink: 0, background: '#000' }}>
                  <img
                    src={currentDrop.imageUrl}
                    alt="Preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#111', marginBottom: '0.2rem' }}>
                    Current Day {currentDrop.dayNumber} Image Loaded
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', wordBreak: 'break-all', maxHeight: '32px', overflow: 'hidden' }}>
                    {currentDrop.imageUrl.startsWith('data:') ? 'Custom uploaded image (data URL)' : currentDrop.imageUrl}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleFieldChange('imageUrl', '')}
                    style={{
                      marginTop: '0.35rem',
                      padding: '0.2rem 0.5rem',
                      fontSize: '0.7rem',
                      background: '#FEE2E2',
                      color: '#991B1B',
                      border: '1px solid #991B1B',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    🗑️ Remove Image
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* YouTube Video Link settings (For Day 1, 2, and 3) */}
          <div style={{
            ...s.qPanel,
            border: `2px solid ${isCurrentVideoEnabled ? '#111' : '#cbd5e1'}`,
            background: isCurrentVideoEnabled ? '#F8FAFC' : '#F8FAFC',
            marginBottom: '1.25rem',
            transition: 'all 0.15s ease'
          }}>
            {/* Header with Enable / Disable Toggle Button */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1rem',
              paddingBottom: '0.75rem',
              borderBottom: '1.5px solid #e2e8f0'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.1rem' }}>🎥</span>
                  <span style={{ fontWeight: 900, fontSize: '0.95rem', color: '#111' }}>
                    Video Section (Day {currentDrop.dayNumber})
                  </span>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    border: '1.5px solid #111',
                    background: isCurrentVideoEnabled ? '#DCFCE7' : '#FEE2E2',
                    color: isCurrentVideoEnabled ? '#166534' : '#991B1B',
                    boxShadow: '1px 1px 0px #111'
                  }}>
                    {isCurrentVideoEnabled ? '🟢 Video Section: ENABLED' : '🔴 Video Section: DISABLED'}
                  </span>
                </div>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: '#64748b' }}>
                  {isCurrentVideoEnabled
                    ? `Visible to students on Day ${currentDrop.dayNumber} of the chronicle.`
                    : `Currently HIDDEN from students on Day ${currentDrop.dayNumber}. (Poll and Discovery Worksheet remain active).`}
                </p>
              </div>

              {/* The Enable/Disable Button */}
              <button
                type="button"
                onClick={handleToggleVideo}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  border: '2px solid #111',
                  background: isCurrentVideoEnabled ? '#FEE2E2' : '#DCFCE7',
                  color: isCurrentVideoEnabled ? '#991B1B' : '#166534',
                  boxShadow: '2px 2px 0px #111',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.1s ease'
                }}
              >
                {isCurrentVideoEnabled ? '🚫 Disable Video Section' : '✅ Enable Video Section'}
              </button>
            </div>

            {/* Warning Callout when Video Section is Disabled */}
            {!isCurrentVideoEnabled && (
              <div style={{
                background: '#FEF3C7',
                border: '1.5px solid #D97706',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#92400E',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap'
              }}>
                <div>
                  <strong>🔒 Video section is currently DISABLED for Day {currentDrop.dayNumber}.</strong>
                  <div style={{ fontSize: '0.75rem', marginTop: '0.2rem' }}>
                    The video player and interview reference notes will not appear on the student landing page.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleVideo}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.3rem 0.75rem',
                    borderRadius: '6px',
                    border: '1.5px solid #92400E',
                    background: '#fff',
                    color: '#92400E',
                    cursor: 'pointer'
                  }}
                >
                  Enable Video Section Now
                </button>
              </div>
            )}
            <div style={s.grid2} className="admin-grid2">
              <div>
                <label style={s.label}>YouTube Video URL or Video ID</label>
                <input
                  type="text"
                  style={s.input}
                  value={currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    handleFieldChange('youtubeUrl', val);
                    handleNestedFieldChange('video', 'youtubeUrl', val);
                  }}
                  placeholder={Number(currentDrop.dayNumber) === 1 ? 'https://youtu.be/UDIcRkHsqOs' : 'https://www.youtube.com/watch?v=... or https://youtu.be/...'}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem', display: 'block' }}>
                  Paste standard YouTube link, short youtu.be link, or video ID.
                </span>
              </div>
              <div>
                <label style={s.label}>Headline Quote</label>
                <input
                  type="text"
                  style={s.input}
                  value={currentDrop.video?.headline || ''}
                  onChange={(e) => handleNestedFieldChange('video', 'headline', e.target.value)}
                  placeholder={
                    Number(currentDrop.dayNumber) === 1
                      ? '“I have no heir. Fix this.”'
                      : Number(currentDrop.dayNumber) === 2
                      ? '“Three voices. One throne. Who do you trust?”'
                      : '“The Grand Durbar: Deliver your strategic diagnosis.”'
                  }
                />
              </div>
            </div>
            <div style={{ marginTop: '0.75rem' }}>
              <label style={s.label}>Video Caption / Subtitle</label>
              <input
                type="text"
                style={s.input}
                value={currentDrop.video?.caption || ''}
                onChange={(e) => handleNestedFieldChange('video', 'caption', e.target.value)}
                placeholder={
                  Number(currentDrop.dayNumber) === 1
                    ? 'King Dasharatha summons you to the royal court of Ayodhya...'
                    : Number(currentDrop.dayNumber) === 2
                    ? 'Stakeholder discovery briefing with King, Minister, and Citizen.'
                    : 'Final problem synthesis briefing before the royal court.'
                }
              />
            </div>

            {/* Live Preview of YouTube Embed inside Admin Panel */}
            {(currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl) ? (
              <div style={{ marginTop: '1rem', borderTop: '1px dashed #cbd5e1', paddingTop: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569' }}>
                    Live YouTube Preview (Day {currentDrop.dayNumber}):
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleFieldChange('youtubeUrl', '');
                      handleNestedFieldChange('video', 'youtubeUrl', '');
                    }}
                    style={{
                      fontSize: '0.7rem',
                      padding: '0.15rem 0.45rem',
                      background: '#FEE2E2',
                      color: '#991B1B',
                      border: '1px solid #991B1B',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 700
                    }}
                  >
                    Clear Video
                  </button>
                </div>
                <div style={{ maxWidth: '480px', position: 'relative', paddingBottom: '270px', height: 0, overflow: 'hidden', border: '1.5px solid #111', background: '#000', borderRadius: '6px' }}>
                  <iframe
                    src={getYouTubeEmbedUrl(currentDrop.video?.youtubeUrl || currentDrop.youtubeUrl)}
                    title={`YouTube Preview Day ${currentDrop.dayNumber}`}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.8rem', background: '#fff', border: '1px dashed #cbd5e1', borderRadius: '6px', fontSize: '0.75rem', color: '#64748b' }}>
                ℹ️ No video link configured for Day {currentDrop.dayNumber}. Paste a YouTube URL above to add a video briefing.
              </div>
            )}
          </div>

          {/* Question / Poll Configuration Panel */}
          <div style={{ ...s.qPanel, border: '2px solid #111', background: '#FFFDF0', marginBottom: '1.5rem', boxShadow: '2px 2px 0px #111' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', borderBottom: '1.5px solid #111', paddingBottom: '0.75rem' }}>
              <div>
                <div style={{ fontWeight: 900, fontSize: '1rem', color: '#111' }}>
                  ❓ Day {currentDrop.dayNumber} Question Configuration
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.15rem' }}>
                  Choose how students respond on Day {currentDrop.dayNumber}: Multiple Choice (MCQ), Text-based response, or Both.
                </div>
              </div>

              {/* Mode Selector Buttons */}
              <div style={{ display: 'flex', gap: '0.35rem', background: '#F1F5F9', padding: '3px', borderRadius: '8px', border: '1.5px solid #111' }}>
                <button
                  type="button"
                  onClick={() => handleSelectQuestionType('mcq')}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: activeQuestionType === 'mcq' ? '1.5px solid #111' : '1px solid transparent',
                    background: activeQuestionType === 'mcq' ? '#FEF08A' : 'transparent',
                    color: '#111',
                    boxShadow: activeQuestionType === 'mcq' ? '1.5px 1.5px 0px #111' : 'none'
                  }}
                >
                  📊 MCQ (Poll)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectQuestionType('text')}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: activeQuestionType === 'text' ? '1.5px solid #111' : '1px solid transparent',
                    background: activeQuestionType === 'text' ? '#FEF08A' : 'transparent',
                    color: '#111',
                    boxShadow: activeQuestionType === 'text' ? '1.5px 1.5px 0px #111' : 'none'
                  }}
                >
                  ✍️ Text Response
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectQuestionType('both')}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    border: activeQuestionType === 'both' ? '1.5px solid #111' : '1px solid transparent',
                    background: activeQuestionType === 'both' ? '#FEF08A' : 'transparent',
                    color: '#111',
                    boxShadow: activeQuestionType === 'both' ? '1.5px 1.5px 0px #111' : 'none'
                  }}
                >
                  🔀 Both (MCQ + Text)
                </button>
              </div>
            </div>

            {/* 1. MCQ Editor (Visible when 'mcq' or 'both') */}
            {(activeQuestionType === 'mcq' || activeQuestionType === 'both') && (
              <div style={{ background: '#fff', border: '1.5px solid #111', borderRadius: '8px', padding: '1rem', marginBottom: (activeQuestionType === 'both' ? '1.25rem' : '0.5rem'), boxShadow: '2px 2px 0px #111' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#854D0E' }}>
                    📊 MCQ / Poll Question & Options
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#FEF3C7', color: '#92400E', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid #D97706' }}>
                    Multiple Choice Mode
                  </span>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={s.label}>Poll / MCQ Question Text</label>
                  <input
                    type="text"
                    style={s.input}
                    value={currentDrop.poll?.question || ''}
                    onChange={(e) => handlePollQuestionChange(e.target.value)}
                    placeholder={Number(currentDrop.dayNumber) === 3 ? "Your recommendation: Which strategic bet should King Dasharatha make?" : "Enter question prompt..."}
                  />
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <label style={{ ...s.label, margin: 0 }}>Options List</label>
                    <button
                      type="button"
                      onClick={handleAddPollOption}
                      style={{
                        padding: '0.25rem 0.6rem',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        background: '#10B981',
                        color: '#fff',
                        border: '1.5px solid #111',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        boxShadow: '1.5px 1.5px 0px #111'
                      }}
                    >
                      + Add Option
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {(currentDrop.poll?.options || []).map((opt, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1fr 34px', gap: '0.4rem', alignItems: 'center' }}>
                        <div style={{
                          padding: '0.45rem',
                          background: '#FEF08A',
                          border: '1.5px solid #111',
                          borderRadius: '4px',
                          fontWeight: 900,
                          textAlign: 'center',
                          fontSize: '0.8rem'
                        }}>
                          {opt.key || String.fromCharCode(65 + i)}
                        </div>
                        <input
                          type="text"
                          style={{ ...s.input, margin: 0 }}
                          placeholder={`Option ${opt.key || String.fromCharCode(65 + i)} text...`}
                          value={opt.text || ''}
                          onChange={(e) => handlePollOptionChange(i, 'text', e.target.value)}
                        />
                        <input
                          type="text"
                          style={{ ...s.input, margin: 0 }}
                          placeholder="PM Archetype or Explanation (optional)..."
                          value={opt.archetype || opt.role || ''}
                          onChange={(e) => handlePollOptionChange(i, 'archetype', e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePollOption(i)}
                          title="Delete this option"
                          disabled={(currentDrop.poll?.options || []).length <= 2}
                          style={{
                            height: '36px',
                            padding: 0,
                            background: (currentDrop.poll?.options || []).length <= 2 ? '#E2E8F0' : '#FEE2E2',
                            color: (currentDrop.poll?.options || []).length <= 2 ? '#94A3B8' : '#991B1B',
                            border: '1.5px solid #111',
                            borderRadius: '4px',
                            cursor: (currentDrop.poll?.options || []).length <= 2 ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 900,
                            fontSize: '0.85rem'
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Text-Based Question Editor (Visible when 'text' or 'both') */}
            {(activeQuestionType === 'text' || activeQuestionType === 'both') && (
              <div style={{ background: '#fff', border: '1.5px solid #111', borderRadius: '8px', padding: '1rem', boxShadow: '2px 2px 0px #111' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.85rem', color: '#047857' }}>
                    ✍️ Text-Based Open Question
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#D1FAE5', color: '#065F46', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid #059669' }}>
                    Open Text Mode
                  </span>
                </div>

                <div style={{ marginBottom: '0.75rem' }}>
                  <label style={s.label}>Question Prompt / Instruction</label>
                  <input
                    type="text"
                    style={s.input}
                    value={currentDrop.openQuestion?.prompt || ''}
                    onChange={(e) => handleOpenQuestionChange('prompt', e.target.value)}
                    placeholder={Number(currentDrop.dayNumber) === 3 ? "Write your problem statement in ONE sentence." : "Enter question prompt..."}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <label style={s.label}>Helper Guidance Note</label>
                    <input
                      type="text"
                      style={s.input}
                      value={currentDrop.openQuestion?.helper || ''}
                      onChange={(e) => handleOpenQuestionChange('helper', e.target.value)}
                      placeholder="e.g. Reduce the fog into ONE definitive statement."
                    />
                  </div>
                  <div>
                    <label style={s.label}>Textarea Placeholder</label>
                    <input
                      type="text"
                      style={s.input}
                      value={currentDrop.openQuestion?.placeholder || ''}
                      onChange={(e) => handleOpenQuestionChange('placeholder', e.target.value)}
                      placeholder="e.g. Ayodhya's core problem is..."
                    />
                  </div>
                </div>

                <div>
                  <label style={s.label}>Sample / Model Answer (Optional: shown after student submits)</label>
                  <textarea
                    style={{ ...s.textarea, minHeight: '65px' }}
                    value={currentDrop.openQuestion?.sampleAnswer || ''}
                    onChange={(e) => handleOpenQuestionChange('sampleAnswer', e.target.value)}
                    placeholder="Enter an exemplary or gold-standard problem statement..."
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cliffhanger */}
          <div>
            <label style={s.label}>🔮 Cliffhanger</label>
            <input
              type="text"
              style={s.input}
              value={currentDrop.cliffhanger || ''}
              onChange={(e) => handleFieldChange('cliffhanger', e.target.value)}
              placeholder="Tomorrow you can interview 3 people. Choose wisely."
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button
              type="submit"
              disabled={saving}
              style={{
                ...s.btn,
                background: '#FF4F81',
                color: '#fff',
                border: '2px solid #111111',
                boxShadow: '3px 3px 0px #111111',
                padding: '0.75rem 1.75rem',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: saving ? 'wait' : 'pointer'
              }}
            >
              {saving ? 'Saving...' : `💾 Save Day ${currentDrop.dayNumber} Drop`}
            </button>
            <button
              type="button"
              style={{
                ...s.btnSecondary,
                padding: '0.75rem 1.25rem',
                fontWeight: 700
              }}
              onClick={() => handleSelectDay(selectedDay)}
            >
              Discard Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────────
// Main Admin Page
// ────────────────────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [tab, setTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('tab') || 'weeks';
    } catch {
      return 'weeks';
    }
  });
  const [supplementalSubSection, setSupplementalSubSection] = useState('all');
  const [openSubmenus, setOpenSubmenus] = useState({ supplemental: true, submissions: true });

  const [currentCourseId, setCurrentCourseId] = useState(() => {
    return localStorage.getItem('admin_selected_course_id') || 'course-001';
  });

  const [coursesList, setCoursesList] = useState([
    { courseId: 'course-001', name: 'Batch 1 (course-001)' },
    { courseId: 'course-002', name: 'Batch 2 (course-002)' },
  ]);

  const [isCreateBatchOpen, setIsCreateBatchOpen] = useState(false);
  const [newBatchName, setNewBatchName] = useState('');
  const [newCourseId, setNewCourseId] = useState('');
  const [newBatchDesc, setNewBatchDesc] = useState('');
  const [createBatchLoading, setCreateBatchLoading] = useState(false);
  const [createBatchError, setCreateBatchError] = useState('');

  useEffect(() => {
    async function loadCourses() {
      try {
        const { data } = await getMyCourses();
        if (data && data.courses && data.courses.length > 0) {
          setCoursesList(data.courses);
        }
      } catch (err) {
        console.error('Failed to load courses in AdminPage nav:', err);
      }
    }
    loadCourses();
  }, []);

  const handleCourseChange = (courseId) => {
    setCurrentCourseId(courseId);
    localStorage.setItem('admin_selected_course_id', courseId);
  };

  const handleOpenCreateBatchModal = () => {
    const nextNum = coursesList.length + 1;
    const suggestedId = `course-${String(nextNum).padStart(3, '0')}`;
    const suggestedName = `PM -X Accelerator (Batch ${nextNum})`;
    setNewCourseId(suggestedId);
    setNewBatchName(suggestedName);
    setNewBatchDesc(`Product Management Accelerator Cohort ${nextNum}`);
    setCreateBatchError('');
    setIsCreateBatchOpen(true);
  };

  const handleCreateBatchSubmit = async (e) => {
    e.preventDefault();
    if (!newBatchName.trim() || !newCourseId.trim()) {
      setCreateBatchError('Batch Name and Course ID are required.');
      return;
    }
    setCreateBatchLoading(true);
    setCreateBatchError('');
    try {
      const res = await adminCreateCourse({
        courseId: newCourseId.trim(),
        name: newBatchName.trim(),
        description: newBatchDesc.trim(),
      });
      const createdCourse = res.data?.course || {
        courseId: newCourseId.trim(),
        name: newBatchName.trim(),
        description: newBatchDesc.trim(),
      };

      setCoursesList((prev) => {
        const exists = prev.some((c) => c.courseId === createdCourse.courseId);
        if (exists) {
          return prev.map((c) => (c.courseId === createdCourse.courseId ? createdCourse : c));
        }
        return [...prev, createdCourse];
      });

      handleCourseChange(createdCourse.courseId);
      setIsCreateBatchOpen(false);
      setNewBatchName('');
      setNewCourseId('');
      setNewBatchDesc('');
    } catch (err) {
      console.error('Failed to create batch:', err);
      setCreateBatchError(err.response?.data?.message || err.message || 'Failed to create batch.');
    } finally {
      setCreateBatchLoading(false);
    }
  };

  const navItems = [
    { id: 'weeks', label: 'Manage Weeks', icon: '📅' },
    { 
      id: 'supplemental', 
      label: 'Supplemental Content', 
      icon: '📚',
      subItems: [
        { id: 'supplemental-all', label: 'All Content', icon: '📋', subSection: 'all' },
        { id: 'supplemental-assignments', label: 'Assignments Page', icon: '📝', subSection: 'assignments' },
        { id: 'supplemental-resources', label: 'Resources & Docs Page', icon: '📂', subSection: 'resources' },
      ]
    },
    { id: 'reminders', label: 'Weekly Reminder', icon: '🔔' },
    { id: 'pm-gym', label: 'PM Gym', icon: '🏋️' },
    { id: 'students', label: 'Students', icon: '👥' },
    { id: 'progress', label: 'Progress', icon: '📊' },
    { id: 'game-feedback', label: 'Game Feedback', icon: '💬' },
    { 
      id: 'submissions', 
      label: 'Submissions', 
      icon: '📝',
      subItems: [
        { id: 'submissions', label: 'Project Submissions', icon: '📄' },
        { id: 'gym-submissions', label: 'PM Gym Responses', icon: '💬' },
        { id: 'ai-gym-submissions', label: 'AI Gym Responses', icon: '🤖' },
        { id: 'chronicle-submissions', label: 'Live Case Simulator', icon: '🎮' },
      ]
    },
    { id: 'leads', label: 'Leads', icon: '🎯' },
    { id: 'blogs', label: 'Blogs', icon: '✍️' },
    { id: 'events', label: 'Events', icon: '🎟️' },
    { id: 'ramayana', label: 'Ramayana Chronicle', icon: '🏹' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Sidebar Navigation */}
      <aside style={{
        width: '270px',
        minWidth: '270px',
        background: '#0f172a',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        borderRight: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 10,
        boxShadow: '4px 0 16px rgba(0, 0, 0, 0.05)',
      }}>
        {/* Brand Header */}
        <div style={{ padding: '1.25rem 1.25rem 1rem 1.25rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1.15rem', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
            StepSmart Admin
          </div>
          <Link to="/dashboard" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            ← Student View
          </Link>
        </div>

        {/* Batch Selection & Create Batch */}
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b' }}>
            ACTIVE BATCH
          </div>
          <select 
            value={currentCourseId} 
            onChange={(e) => handleCourseChange(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              outline: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            {coursesList.map((c) => (
              <option key={c.courseId} value={c.courseId} style={{ color: '#0f172a' }}>
                {c.name ? `${c.name} (${c.courseId})` : `Batch (${c.courseId})`}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleOpenCreateBatchModal}
            style={{
              width: '100%',
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              border: 'none',
              background: 'hsl(198, 93%, 60%)',
              color: '#0f172a',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.825rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
              transition: 'all 0.15s ease',
            }}
          >
            + Create New Batch
          </button>
        </div>

        {/* Tab Links */}
        <nav style={{ flex: 1, padding: '1rem 0.75rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', paddingLeft: '0.5rem', marginBottom: '0.4rem' }}>
            MANAGEMENT NAV
          </div>
          {navItems.map((t) => {
            const isParentActive = tab === t.id || (t.id === 'supplemental' && tab === 'supplemental') || (t.id === 'submissions' && (tab === 'submissions' || tab === 'gym-submissions' || tab === 'ai-gym-submissions' || tab === 'chronicle-submissions'));
            const hasSub = t.subItems && t.subItems.length > 0;
            const isOpen = openSubmenus[t.id];

            return (
              <div key={t.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <button
                  onClick={() => {
                    if (hasSub) {
                      setOpenSubmenus(prev => ({ ...prev, [t.id]: !prev[t.id] }));
                      if (t.id === 'supplemental') {
                        setTab('supplemental');
                      } else if (t.id === 'submissions') {
                        setTab('submissions');
                      }
                    } else {
                      setTab(t.id);
                    }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: isParentActive ? 700 : 500,
                    fontSize: '0.85rem',
                    color: isParentActive ? '#ffffff' : '#94a3b8',
                    background: isParentActive ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    boxShadow: isParentActive ? 'inset 3px 0 0 0 hsl(198, 93%, 60%)' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ fontSize: '1rem' }}>{t.icon}</span>
                    <span>{t.label}</span>
                  </div>
                  {hasSub && (
                    <span style={{ fontSize: '0.7rem', color: '#64748b', transition: 'transform 0.15s ease', transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                      ▶
                    </span>
                  )}
                </button>

                {hasSub && isOpen && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', paddingLeft: '1.75rem', marginTop: '0.2rem', marginBottom: '0.2rem' }}>
                    {t.subItems.map((sub) => {
                      let isSubActive = false;
                      if (t.id === 'supplemental') {
                        isSubActive = tab === 'supplemental' && supplementalSubSection === sub.subSection;
                      } else {
                        isSubActive = tab === sub.id;
                      }

                      return (
                        <button
                          key={sub.id}
                          onClick={() => {
                            if (t.id === 'supplemental') {
                              setTab('supplemental');
                              setSupplementalSubSection(sub.subSection);
                            } else {
                              setTab(sub.id);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.6rem',
                            width: '100%',
                            padding: '0.45rem 0.65rem',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: isSubActive ? 700 : 500,
                            fontSize: '0.8rem',
                            color: isSubActive ? 'hsl(198, 93%, 60%)' : '#94a3b8',
                            background: isSubActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                            border: 'none',
                            textAlign: 'left',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <span style={{ fontSize: '0.85rem' }}>{sub.icon}</span>
                          <span>{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', minWidth: 0 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {tab === 'weeks' && <WeeksTab courseId={currentCourseId} />}
          {tab === 'supplemental' && <SupplementalContentTab courseId={currentCourseId} subSection={supplementalSubSection} />}
          {tab === 'reminders' && <RemindersTab courseId={currentCourseId} />}
          {tab === 'pm-gym' && <GymTab courseId={currentCourseId} />}
          {tab === 'students' && <StudentsTab courseId={currentCourseId} />}
          {tab === 'game-feedback' && <GameFeedback />}
          {tab === 'progress' && <ProgressTab courseId={currentCourseId} />}
          {tab === 'submissions' && <SubmissionsTab courseId={currentCourseId} onSwitchTab={setTab} />}
          {tab === 'gym-submissions' && <GymSubmissionsTab courseId={currentCourseId} onSwitchTab={setTab} />}
          {tab === 'ai-gym-submissions' && <AiGymSubmissionsTab courseId={currentCourseId} onSwitchTab={setTab} />}
          {tab === 'chronicle-submissions' && <ChronicleSubmissionsTab courseId={currentCourseId} onSwitchTab={setTab} />}
          {tab === 'leads' && <LeadsTab />}
          {tab === 'blogs' && <BlogsTab courseId={currentCourseId} />}
          {tab === 'events' && <EventsTab courseId={currentCourseId} />}
          {tab === 'ramayana' && <RamayanaChronicleTab courseId={currentCourseId} />}
        </div>
      </main>

      {isCreateBatchOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1rem',
        }}>
          <div style={{
            background: 'var(--card, #ffffff)',
            borderRadius: '16px',
            padding: '1.75rem',
            width: '90%',
            maxWidth: '500px',
            boxShadow: '0 20px 40px -5px rgba(0, 0, 0, 0.15)',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid var(--border, #e2e8f0)',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.25rem',
              borderBottom: '1px solid var(--border, #e2e8f0)',
              paddingBottom: '0.75rem',
            }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#0f172a', fontWeight: 700 }}>Create New Batch</h3>
              <button 
                type="button" 
                onClick={() => setIsCreateBatchOpen(false)} 
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.2rem',
                  cursor: 'pointer',
                  color: '#64748b',
                }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateBatchSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {!coursesList.some(course => course.courseId === GAME_BATCH) && (
                <button type="button" onClick={() => {
                  setNewCourseId(GAME_BATCH);
                  setNewBatchName('The Product Game');
                  setNewBatchDesc('The Canteen Challenge');
                }}>Use Product Game pilot settings</button>
              )}
              {createBatchError && (
                <div style={{ padding: '0.6rem 0.8rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '6px', fontSize: '0.85rem' }}>
                  {createBatchError}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.35rem' }}>
                  Batch Name <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. PM -X Accelerator (Batch 3)"
                  value={newBatchName}
                  onChange={(e) => setNewBatchName(e.target.value)}
                  required
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.95rem',
                    boxSizing: 'border-box',
                    fontWeight: 500,
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.3rem', display: 'block' }}>
                  Enter a display name for this new batch (e.g. Batch 3, PM Cohort 2026).
                </span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>
                  Course ID (Unique Key) <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. course-003"
                  value={newCourseId}
                  onChange={(e) => setNewCourseId(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.8rem',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                  }}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem', display: 'block' }}>
                  {newCourseId.trim() === GAME_BATCH
                    ? 'Only this batch will show Start Game instead of videos.'
                    : 'Must follow format course-xxx (e.g. course-003)'}
                </span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '0.3rem' }}>
                  Description (Optional)
                </label>
                <textarea
                  placeholder="e.g. Product Management Accelerator Cohort 3"
                  value={newBatchDesc}
                  onChange={(e) => setNewBatchDesc(e.target.value)}
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.8rem',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setIsCreateBatchOpen(false)}
                  disabled={createBatchLoading}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '6px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    color: '#475569',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createBatchLoading}
                  style={{
                    padding: '0.5rem 1.2rem',
                    borderRadius: '6px',
                    border: 'none',
                    background: 'hsl(198, 93%, 45%)',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: createBatchLoading ? 'not-allowed' : 'pointer',
                    opacity: createBatchLoading ? 0.7 : 1,
                  }}
                >
                  {createBatchLoading ? 'Creating...' : 'Create Batch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
