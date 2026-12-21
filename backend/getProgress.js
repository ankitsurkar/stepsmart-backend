// DEPRECATED: This lambda has been consolidated into backend/studentHandler.js.
// Please make any future edits there to avoid modifying dead code.
// Lambda: lms-getProgress
// Trigger: GET /progress/{courseId}
// Auth:    Cognito Authorizer (JWT required)
//
// Returns all week-level progress records for the authenticated student in one course.
// The frontend uses this on dashboard load and on LearnPage mount to hydrate local state.
// Optional query string: ?includeLeaderboard=true
//
// Path parameter: courseId
// Returns:
//   { progress: [ { weekId, videoComplete, watchedSegments, quizPassed, ... } ] }
//   { progress, leaderboard: [ { rank, displayName, totalPoints, ... } ] } when includeLeaderboard=true

const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, QueryCommand, ScanCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');
const {
  CognitoIdentityProviderClient,
  ListUsersCommand,
} = require('@aws-sdk/client-cognito-identity-provider');

const ddbClient = new DynamoDBClient({ region: process.env.AWS_REGION || 'eu-north-1' });
const ddb = DynamoDBDocumentClient.from(ddbClient, {
  marshallOptions: { convertEmptyValues: true },
});
const cognito = new CognitoIdentityProviderClient({ region: process.env.AWS_REGION || 'eu-north-1' });

const PROGRESS_TABLE = process.env.PROGRESS_TABLE || 'lms-progress';
const COURSES_TABLE  = process.env.COURSES_TABLE  || 'lms-courses';
const ASSIGNMENTS_TABLE = process.env.ASSIGNMENTS_TABLE || 'lms-assignments';
const ENROLLMENTS_TABLE = process.env.ENROLLMENTS_TABLE || 'lms-enrollments';
const FRONTEND_URL   = process.env.FRONTEND_URL   || 'https://stepsmart.net';

function deriveUserPoolId(event) {
  if (process.env.USER_POOL_ID) return process.env.USER_POOL_ID;
  const issuer = event.requestContext?.authorizer?.claims?.iss;
  return issuer ? issuer.split('/').pop() : '';
}

function toIso(value) {
  if (!value) return null;
  try {
    const date = new Date(value);
    return isNaN(date.getTime()) ? null : date.toISOString();
  } catch {
    return null;
  }
}

function laterDate(a, b) {
  if (!a) return b || null;
  if (!b) return a || null;
  return a > b ? a : b;
}

function makeDisplayName(profile, userId) {
  const name = String(profile?.name || '').trim();
  if (name && name.toLowerCase() !== 'user') return name;
  if (profile?.email) return profile.email.split('@')[0];
  return `Student ${String(userId || '').slice(-6) || 'Unknown'}`;
}

function makeLeaderboardEntry(userId, profile, currentUserId) {
  return {
    userId,
    displayName: makeDisplayName(profile, userId),
    email: profile?.email || '',
    lecturePoints: 0,
    assignmentPoints: 0,
    completedLectures: 0,
    completedQuizzes: 0,
    assignmentsSubmitted: 0,
    // Keep `score` as the canonical leaderboard number while retaining
    // `totalPoints` for backward compatibility with existing clients.
    score: 0,
    totalPoints: 0,
    lastActivity: null,
    isCurrentUser: userId === currentUserId,
  };
}

async function listUsersBySub(userPoolId) {
  if (!userPoolId) return new Map();

  const usersBySub = new Map();
  let paginationToken;

  do {
    const result = await cognito.send(new ListUsersCommand({
      UserPoolId: userPoolId,
      PaginationToken: paginationToken,
    }));

    for (const user of (result.Users || [])) {
      const attrs = {};
      for (const attr of (user.Attributes || [])) attrs[attr.Name] = attr.Value;
      if (!attrs.sub) continue;
      usersBySub.set(attrs.sub, {
        sub: attrs.sub,
        username: user.Username || '',
        name: attrs.name || '',
        email: attrs.email || '',
      });
    }

    paginationToken = result.PaginationToken;
  } while (paginationToken);

  return usersBySub;
}

function getOrCreateEntry(entries, userId, profiles, currentUserId) {
  if (!entries.has(userId)) {
    entries.set(userId, makeLeaderboardEntry(userId, profiles.get(userId), currentUserId));
  }
  return entries.get(userId);
}

function isLectureComplete(progressItem, weekHasQuiz) {
  return weekHasQuiz ? !!progressItem.quizPassed : !!progressItem.videoComplete;
}

async function buildLeaderboard(courseId, currentUserId, event) {
  const userPoolId = deriveUserPoolId(event);
  const [weeksResult, progressResult, assignmentsResult, userProfiles, enrollmentsResult] = await Promise.all([
    ddb.send(new QueryCommand({
      TableName: COURSES_TABLE,
      KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)',
      ExpressionAttributeValues: {
        ':pk': `COURSE#${courseId}`,
        ':prefix': 'WEEK#',
      },
    })).catch((err) => {
      console.error('Course weeks query failed while building leaderboard:', err);
      return { Items: [] };
    }),
    ddb.send(new ScanCommand({
      TableName: PROGRESS_TABLE,
      FilterExpression: 'courseId = :cid',
      ExpressionAttributeValues: { ':cid': courseId },
    })).catch((err) => {
      console.error('Progress scan failed while building leaderboard:', err);
      return { Items: [] };
    }),
    ddb.send(new ScanCommand({
      TableName: ASSIGNMENTS_TABLE,
      FilterExpression: 'begins_with(pk, :prefix)',
      ExpressionAttributeValues: { ':prefix': `COURSE#${courseId}#` },
    })).catch((err) => {
      console.error('Assignments scan failed while building leaderboard:', err);
      return { Items: [] };
    }),
    listUsersBySub(userPoolId).catch((err) => {
      console.error('Cognito user lookup failed while building leaderboard:', err);
      return new Map();
    }),
    ddb.send(new ScanCommand({
      TableName: ENROLLMENTS_TABLE,
      FilterExpression: 'courseId = :cid',
      ExpressionAttributeValues: { ':cid': courseId }
    })).catch((err) => {
      console.error('Enrollments scan failed while building leaderboard:', err);
      return { Items: [] };
    }),
  ]);

  const isAiCourse = String(courseId).toLowerCase().includes('ai');
  const enrolledUserIds = new Set((enrollmentsResult.Items || []).map(item => item.enrollmentId));
  for (const item of (enrollmentsResult.Items || [])) {
    if (item.userId) enrolledUserIds.add(item.userId);
    if (item.email) enrolledUserIds.add(item.email);
  }

  function hasSupplementalStudentContent(week) {
    return (week.assignments?.length || 0) > 0
      || (week.liveRecordedSessions?.length || 0) > 0
      || (week.calendarEvents?.length || 0) > 0;
  }
  const validWeeks = (weeksResult.Items || []).filter(
    (w) => w.visible === true || hasSupplementalStudentContent(w)
  );

  const profilesByLookup = new Map();
  for (const [sub, prof] of userProfiles.entries()) {
    profilesByLookup.set(sub, prof);
    if (prof.email) profilesByLookup.set(prof.email.toLowerCase(), prof);
    if (prof.username) profilesByLookup.set(prof.username.toLowerCase(), prof);
  }
  const getProfile = (idOrEmail) => {
    if (!idOrEmail) return null;
    return userProfiles.get(idOrEmail) || profilesByLookup.get(String(idOrEmail).toLowerCase()) || null;
  };
  const canonicalCurrentUserId = getProfile(currentUserId)?.sub || currentUserId;

  const weekCategoryMap = new Map(
    validWeeks.map((week) => [
      week.weekId,
      week.category || (String(week.weekId || '').startsWith('rec') ? 'live' : 'module'),
    ]),
  );

  const leaderboardEntries = new Map();
  const gymBestByUserDate = new Map();

  for (const item of (progressResult.Items || [])) {
    const rawItemUserId = item.userId || (item.pk ? item.pk.replace('USER#', '') : null);
    if (!rawItemUserId) continue;
    if (item.courseId && item.courseId !== courseId) continue;
    const matchedProfile = getProfile(rawItemUserId) || getProfile(item.studentEmail);
    const itemUserId = matchedProfile?.sub || rawItemUserId;

    const isEnrolled = enrolledUserIds.has(itemUserId) ||
      enrolledUserIds.has(rawItemUserId) ||
      enrolledUserIds.has(item.userId) ||
      (matchedProfile?.email && enrolledUserIds.has(matchedProfile.email)) ||
      (matchedProfile?.username && enrolledUserIds.has(matchedProfile.username));
    if (enrolledUserIds.size > 0 && !isEnrolled) continue;

    // PM Gym / AI Gym question completion gives score points (deduplicated per canonical user + date)
    if (item.sk && item.sk.startsWith('GYM#')) {
      const entry = getOrCreateEntry(leaderboardEntries, itemUserId, profilesByLookup, canonicalCurrentUserId);
      if (item.studentName && entry.displayName.startsWith('Student ')) {
        entry.displayName = item.studentName;
      }
      let points = typeof item.score === 'number' ? item.score : (isAiCourse ? 20 : 2);
      if ((isAiCourse || item.type === 'ai-gym-response') && points === 1) points = 20;
      const gymDateKey = item.date || String(item.sk).split('#').pop() || item.sk;
      const dedupKey = `${itemUserId}#${gymDateKey}`;
      const prev = gymBestByUserDate.get(dedupKey);
      if (!prev || points > prev.points) {
        gymBestByUserDate.set(dedupKey, { userId: itemUserId, points });
      }
      entry.lastActivity = laterDate(entry.lastActivity, toIso(item.submittedAt));
      continue;
    }

    const itemWeekId = item.weekId || (item.sk ? item.sk.split('#')[2] : null);
    if (!itemWeekId) continue;
    const weekCategory = weekCategoryMap.get(itemWeekId) || (String(itemWeekId).startsWith('rec') ? 'live' : 'module');
    const isLiveSession = weekCategory === 'live';

    const entry = getOrCreateEntry(leaderboardEntries, itemUserId, profilesByLookup, canonicalCurrentUserId);

    // A lecture is considered complete when the video is complete.
    const isComplete = !!item.videoComplete;
    if (isComplete) {
      entry.completedLectures += 1;
      if (!isLiveSession) {
        entry.score += 2;
        entry.totalPoints += 2;
      }
    }
    if (item.quizPassed) {
      entry.completedQuizzes += 1;
    }
    entry.lastActivity = laterDate(entry.lastActivity, toIso(item.videoCompletedAt || item.lastSeen));
  }

  for (const { userId: gUserId, points } of gymBestByUserDate.values()) {
    const entry = leaderboardEntries.get(gUserId);
    if (entry) {
      entry.score += points;
      entry.totalPoints += points;
    }
  }

  const awardedAssignments = new Set();
  for (const item of (assignmentsResult.Items || [])) {
    const rawItemUserId = item.userId || (item.sk ? item.sk.split('#')[1] : null);
    const itemWeekId = item.weekId || (item.pk ? item.pk.split('#')[3] : null);
    if (!rawItemUserId || !itemWeekId) continue;
    const matchedProfile = getProfile(rawItemUserId);
    const itemUserId = matchedProfile?.sub || rawItemUserId;
    if (enrolledUserIds.size > 0 && !enrolledUserIds.has(itemUserId) && !enrolledUserIds.has(rawItemUserId)) continue;

    const uniqueAssignmentId = item.assignmentId || itemWeekId;
    const assignmentKey = `${itemUserId}#${uniqueAssignmentId}`;
    if (awardedAssignments.has(assignmentKey)) continue;
    awardedAssignments.add(assignmentKey);

    const entry = getOrCreateEntry(leaderboardEntries, itemUserId, profilesByLookup, canonicalCurrentUserId);
    entry.assignmentPoints += 10;
    entry.assignmentsSubmitted += 1;
    entry.score += 10;
    entry.totalPoints += 10;
    entry.lastActivity = laterDate(entry.lastActivity, toIso(item.uploadedAt));
  }

  for (const enrollItem of (enrollmentsResult.Items || [])) {
    const rawId = enrollItem.userId || enrollItem.enrollmentId;
    if (!rawId) continue;
    const profile = getProfile(rawId) || getProfile(enrollItem.email);
    const canonicalId = profile?.sub || rawId;
    if (!leaderboardEntries.has(canonicalId)) {
      const created = makeLeaderboardEntry(canonicalId, profile, canonicalCurrentUserId);
      if (enrollItem.name && created.displayName.startsWith('Student ')) created.displayName = enrollItem.name;
      if (enrollItem.email && !created.email) created.email = enrollItem.email;
      leaderboardEntries.set(canonicalId, created);
    }
  }

  if (canonicalCurrentUserId && (enrolledUserIds.size === 0 || enrolledUserIds.has(canonicalCurrentUserId)) && !leaderboardEntries.has(canonicalCurrentUserId)) {
    leaderboardEntries.set(
      canonicalCurrentUserId,
      makeLeaderboardEntry(canonicalCurrentUserId, getProfile(canonicalCurrentUserId), canonicalCurrentUserId),
    );
  }

  return [...leaderboardEntries.values()]
    .sort((a, b) =>
      b.score - a.score ||
      b.completedLectures - a.completedLectures ||
      b.assignmentsSubmitted - a.assignmentsSubmitted ||
      (b.lastActivity || '').localeCompare(a.lastActivity || '') ||
      a.displayName.localeCompare(b.displayName)
    )
    .map((entry, index) => ({
      ...entry,
      // Ensure old and new clients both see the same value.
      totalPoints: entry.score,
      score: entry.score,
      rank: index + 1,
    }));
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin':  FRONTEND_URL,
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Allow-Methods': 'GET,OPTIONS',
  };
}

function res(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json', ...corsHeaders() },
    body: JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return res(200, {});

  const userId = event.requestContext?.authorizer?.claims?.sub;
  if (!userId) return res(401, { message: 'Unauthorized' });

  const courseId = event.pathParameters?.courseId || event.pathParameters?.courseID;
  if (!courseId) return res(400, { message: 'Missing courseId path parameter' });
  const includeLeaderboard = event.queryStringParameters?.includeLeaderboard === 'true';

  // Verify enrollment
  const groupsClaim = event?.requestContext?.authorizer?.claims?.['cognito:groups'];
  const groups = Array.isArray(groupsClaim)
    ? groupsClaim
    : typeof groupsClaim === 'string' ? groupsClaim.split(',') : [];
  const isAdmin = groups.includes('admins');

  if (!isAdmin) {
    try {
      const enrollRes = await ddb.send(new GetCommand({
        TableName: ENROLLMENTS_TABLE,
        Key: { enrollmentId: userId },
      }));
      const enrollment = enrollRes.Item;
      if (!enrollment || enrollment.courseId !== courseId) {
        return res(403, { message: 'Forbidden: you are not enrolled in this course.' });
      }
    } catch (err) {
      console.error('Failed to verify enrollment:', err);
      return res(500, { message: 'Failed to verify enrollment.' });
    }
  }

  // Query all progress items for this student in this course.
  // pk = "USER#<userId>"  AND  sk begins_with "PROGRESS#<courseId>#"
  let items;
  try {
    const result = await ddb.send(new QueryCommand({
      TableName: PROGRESS_TABLE,
      KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)',
      ExpressionAttributeValues: {
        ':pk':     `USER#${userId}`,
        ':prefix': `PROGRESS#${courseId}#`,
      },
    }));
    items = result.Items || [];
  } catch (err) {
    console.error('DynamoDB QueryCommand error:', err);
    return res(500, { message: 'Failed to fetch progress' });
  }

  // DynamoDB Number Sets come back as native JS Set objects.
  // Convert to arrays so they serialise cleanly as JSON for the frontend.
  const progress = items.map((item) => ({
    weekId:           item.weekId,
    courseId:         item.courseId,
    videoComplete:    item.videoComplete    || false,
    videoCompletedAt: item.videoCompletedAt || null,
    watchedSegments:  item.watchedSegments  ? [...item.watchedSegments] : [],
    duration:         item.duration         || 0,
    quizPassed:       item.quizPassed       || false,
    quizScore:        item.quizScore        ?? null,
    quizTotal:        item.quizTotal        ?? null,
    quizAttempts:     item.quizAttempts     || 0,
    lastSeen:         item.lastSeen         || null,
  }));

  if (!includeLeaderboard) {
    return res(200, { progress });
  }

  try {
    const leaderboard = await buildLeaderboard(courseId, userId, event);
    return res(200, { progress, leaderboard });
  } catch (err) {
    console.error('Leaderboard build error:', err);
    return res(200, { progress, leaderboard: [] });
  }
};
