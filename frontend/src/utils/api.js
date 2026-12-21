import axios from 'axios';
import { fetchAuthSession } from 'aws-amplify/auth';

// REACT_APP_API_URL is set as a Vercel environment variable.
// Example: https://abc123.execute-api.us-east-1.amazonaws.com/prod
const BASE_URL = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attaches the Cognito ID Token to every outgoing request.
// Amplify holds tokens in memory (not localStorage) and auto-refreshes via the refresh token
// when they are within 5 minutes of expiry.
api.interceptors.request.use(async (config) => {
  try {
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken?.toString();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // If there is no active session the request goes unsigned.
    // API Gateway will return 401 and the caller handles that.
  }
  return config;
});

// ─── Progress ────────────────────────────────────────────────────────────────

// Sent every 10 seconds while a video is playing.
// currentTime and duration are integers (seconds).
export const sendHeartbeat = (courseId, weekId, currentTime, duration, prevTime) =>
  api.post('/progress/heartbeat', { courseId, weekId, currentTime, duration, prevTime });

// Returns all watched-segment data for a student in one course.
// Pass { includeLeaderboard: true } when the dashboard also needs ranking data.
export const getProgress = (courseId, params = {}) =>
  api.get(`/progress/${courseId}`, { params });

// ─── Courses ─────────────────────────────────────────────────────────────────

// Returns the list of courses the authenticated student is enrolled in.
export const getMyCourses = (options = {}) =>
  api.get('/courses/my', options);

// Returns all visible weeks for a course, with quiz questions (no correctIndex for students).
export const getCourseWeeks = (courseId) =>
  api.get(`/courses/${courseId}/weeks`);

// ─── Quiz ─────────────────────────────────────────────────────────────────────

// answers is an object: { "q1": 2, "q2": 0, "q3": 1 }
// Keys are question IDs, values are the index of the option the student chose (0-based).
export const submitQuiz = (courseId, weekId, answers) =>
  api.post('/quiz/submit', { courseId, weekId, answers });

// ─── Admin ────────────────────────────────────────────────────────────────────

export const adminGetStudents = (courseId) =>
  api.get('/admin/students', { params: { courseId } });

export const adminCreateStudent = (data) =>
  api.post('/admin/students', data);

export const adminCreateCourse = (data) =>
  api.post('/admin/courses', data);

export const adminGetWeeks = (courseId) =>
  api.get(`/admin/courses/${courseId}/weeks`);

export const adminCreateWeek = (courseId, weekData) =>
  api.post(`/admin/courses/${courseId}/weeks`, weekData);

export const adminUpdateWeek = (courseId, weekId, updates) =>
  api.patch(`/admin/courses/${courseId}/weeks/${weekId}`, updates);

export const adminUpdateSupplementalContent = (courseId, updates) =>
  api.patch(`/admin/courses/${courseId}/weeks/__supplemental__`, updates);

export const adminDeleteWeek = (courseId, weekId) =>
  api.delete(`/admin/courses/${courseId}/weeks/${weekId}`);

export const adminGetAllProgress = (courseId) =>
  api.get(`/admin/courses/${courseId}/progress`);

export const adminGetAllSubmissions = (courseId) =>
  api.get(`/admin/courses/${courseId}/submissions`);

export const adminGetLeads = () =>
  api.get('/admin/leads');

// ─── Assignments ──────────────────────────────────────────────────────────────

export const uploadAssignment = (
  courseId,
  weekId,
  fileName,
  mimeType,
  fileBase64,
  assignmentId,
  assignmentTitle,
) =>
  api.post('/assignments/upload', {
    courseId,
    weekId,
    fileName,
    mimeType,
    fileBase64,
    assignmentId,
    assignmentTitle,
  }, {
    transformResponse: [data => { try { return JSON.parse(data); } catch { return {}; } }],
  });

// ─── Q&A ──────────────────────────────────────────────────────────────────────

export const getQAQuestions = (courseId, weekId) =>
  api.get(`/courses/${courseId}/weeks/${weekId}/qa`);

export const postQAQuestion = (courseId, weekId, text) =>
  api.post(`/courses/${courseId}/weeks/${weekId}/qa`, { text });

// ─── PM Gym ──────────────────────────────────────────────────────────────────

export const adminSaveGymQuestion = (courseId, question) =>
  api.patch(`/admin/courses/${courseId}/weeks/__gym__`, { action: 'save', question });

export const adminDeleteGymQuestion = (courseId, date) =>
  api.patch(`/admin/courses/${courseId}/weeks/__gym__`, { action: 'delete', date });

export const adminRecordGymSubmission = (courseId, data) =>
  api.patch(`/admin/courses/${courseId}/weeks/__gym__`, { action: 'record_submission', ...data });

export const submitGymAnswer = (courseId, date, answer) =>
  api.post('/quiz/submit', { courseId, weekId: 'gym', answers: { [date]: answer } });

// ─── Blog ────────────────────────────────────────────────────────────────────
export const adminSaveBlogPost = (courseId, blog) =>
  api.patch(`/admin/courses/${courseId}/weeks/__blog__`, { action: 'save', blog });

export const adminDeleteBlogPost = (courseId, id) =>
  api.patch(`/admin/courses/${courseId}/weeks/__blog__`, { action: 'delete', id });

// ─── Events ──────────────────────────────────────────────────────────────────
export const adminSaveEvent = (courseId, event) =>
  api.patch(`/admin/courses/${courseId}/weeks/__event__`, { action: 'save', event });

export const adminDeleteEvent = (courseId, id) =>
  api.patch(`/admin/courses/${courseId}/weeks/__event__`, { action: 'delete', id });

// ─── Peer-to-Peer Sessions ──────────────────────────────────────────────────
export const getOpenPeerSessions = (courseId) =>
  api.get(`/courses/${courseId}/peer-sessions`);

export const getMyPeerSessions = (courseId) =>
  api.get(`/courses/${courseId}/peer-sessions/my`);

export const createPeerSession = (courseId, sessionData) =>
  api.post(`/courses/${courseId}/peer-sessions`, sessionData);

export const bookPeerSession = (courseId, sessionId) =>
  api.post(`/courses/${courseId}/peer-sessions/${sessionId}/book`);

export const cancelPeerSession = (courseId, sessionId) =>
  api.post(`/courses/${courseId}/peer-sessions/${sessionId}/cancel`);

// ─── Ramayana Chronicle ──────────────────────────────────────────────────────
export const adminSaveRamayanaDrop = (courseId, drop) => {
  const day = drop.dayNumber || 1;
  const yt = drop.video?.youtubeUrl || drop.youtubeUrl || '';
  return api.patch(`/admin/courses/${courseId}/weeks/__ramayana_drop_${day}__`, {
    action: 'save',
    drop,
    youtubeUrl: yt,
    title: drop.title || `Drop ${day}`,
    description: drop.subtitle || '',
    textContent: JSON.stringify(drop),
  });
};

export const adminDeleteRamayanaDrop = (courseId, dayNumber) =>
  api.patch(`/admin/courses/${courseId}/weeks/__ramayana_drop_${dayNumber}__`, {
    action: 'delete',
    dayNumber,
    textContent: '',
    youtubeUrl: ''
  });

export const getChronicleResponses = async () => {
  try {
    const res = await fetch('https://6osmrsvdtg.execute-api.eu-north-1.amazonaws.com/prod/public/enroll', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: 'get_chronicle_responses' }),
    });
    return await res.json();
  } catch (err) {
    console.error('getChronicleResponses error:', err);
    return { success: false, responses: [] };
  }
};

export default api;

