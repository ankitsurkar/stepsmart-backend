const {
  CognitoIdentityProviderClient,
  ListUsersCommand,
  AdminLinkProviderForUserCommand,
} = require('@aws-sdk/client-cognito-identity-provider');

const cognito = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION || 'eu-north-1',
});

// Escape characters that would break Cognito's ListUsers filter syntax.
function escapeFilterValue(value) {
  return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

// Map Cognito's external username prefix (often lowercase, e.g. "google")
// to the exact identity provider name configured in the user pool.
function normalizeProviderName(rawPrefix) {
  const lower = String(rawPrefix || '').toLowerCase();
  if (lower === 'google') return 'Google';
  return rawPrefix;
}

async function findNativeUserByEmail(userPoolId, rawEmail) {
  const normalized = rawEmail.toLowerCase();
  const candidates = [...new Set([normalized, rawEmail])];

  for (const candidate of candidates) {
    const result = await cognito.send(new ListUsersCommand({
      UserPoolId: userPoolId,
      Filter: `email = "${escapeFilterValue(candidate)}"`,
      Limit: 10,
    }));
    const nativeUser = (result.Users || []).find(
      (u) => u.UserStatus !== 'EXTERNAL_PROVIDER'
    );
    if (nativeUser) return nativeUser;
  }

  // Fallback paginated scan in case an older native account has mixed-case email.
  let paginationToken;
  do {
    const page = await cognito.send(new ListUsersCommand({
      UserPoolId: userPoolId,
      Limit: 60,
      PaginationToken: paginationToken,
    }));
    const match = (page.Users || []).find((u) => {
      if (u.UserStatus === 'EXTERNAL_PROVIDER') return false;
      const emailAttr = (u.Attributes || []).find((a) => a.Name === 'email')?.Value;
      return emailAttr && emailAttr.trim().toLowerCase() === normalized;
    });
    if (match) return match;
    paginationToken = page.PaginationToken;
  } while (paginationToken);

  return null;
}

exports.handler = async (event) => {
  // Only intercept external IdP sign-ins (e.g. Google). Admin-created users pass through.
  if (event.triggerSource !== 'PreSignUp_ExternalProvider') {
    return event;
  }

  const userPoolId = event.userPoolId;
  const attrs = event.request?.userAttributes || {};
  const rawEmail = String(attrs.email || '').trim();
  const emailVerified = attrs.email_verified;

  if (!rawEmail) {
    throw new Error('Your Google account did not share an email address.');
  }

  // Only link when the IdP verified email ownership (prevents account takeover).
  if (emailVerified !== 'true' && emailVerified !== true) {
    throw new Error('Please verify your Google email address before signing in.');
  }

  const parts = String(event.userName || '').split('_');
  if (parts.length < 2) {
    console.error('Unexpected external userName format during PreSignUp_ExternalProvider.');
    throw new Error('Unable to link external account.');
  }

  const providerName = normalizeProviderName(parts[0]);
  const providerUserId = parts.slice(1).join('_');

  const nativeUser = await findNativeUserByEmail(userPoolId, rawEmail);

  if (!nativeUser) {
    // Fail closed: block un-enrolled Google accounts.
    console.log(`Blocked un-enrolled ${providerName} login attempt.`);
    throw new Error('No StepSmart account found for this email. Please contact your admin to get access.');
  }

  if (nativeUser.Enabled === false) {
    console.log(`Blocked disabled user ${providerName} login attempt.`);
    throw new Error('Your StepSmart account is disabled. Please contact your admin.');
  }

  try {
    await cognito.send(new AdminLinkProviderForUserCommand({
      UserPoolId: userPoolId,
      DestinationUser: {
        ProviderName: 'Cognito',
        ProviderAttributeValue: nativeUser.Username,
      },
      SourceUser: {
        ProviderName: providerName,
        ProviderAttributeName: 'Cognito_Subject',
        ProviderAttributeValue: providerUserId,
      },
    }));
    console.log(`Linked ${providerName} identity to existing Cognito user.`);
  } catch (err) {
    console.error(`Failed to link ${providerName} identity:`, err.name || err.code, err.message);
    throw new Error('Failed to link your Google account. Please contact your admin.');
  }

  event.response.autoConfirmUser = true;
  event.response.autoVerifyEmail = true;

  // Do NOT log raw event payloads (contains user PII).
  return event;
};
