import { clearStandings } from '../utils/standingsCache';
import { clearEnrollment } from '../utils/enrollmentCache';
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Amplify } from 'aws-amplify';
import {
  signIn,
  signOut,
  confirmSignIn,
  signUp,
  confirmSignUp,
  getCurrentUser,
  fetchAuthSession,
  fetchUserAttributes,
  updateUserAttributes,
  resetPassword,
  confirmResetPassword,
} from 'aws-amplify/auth';
import 'aws-amplify/auth/enable-oauth-listener';
import { Hub } from 'aws-amplify/utils';
import awsConfig from '../config/aws-config';

// Configure Amplify once at module load time.
Amplify.configure(awsConfig);

function getInitialOAuthState() {
  if (typeof window === 'undefined') return { hasCode: false, error: '' };
  const params = new URLSearchParams(window.location.search);
  const error = params.get('error_description') || params.get('error') || '';
  return {
    hasCode: params.has('code') && params.has('state'),
    error,
  };
}

// Capture OAuth query params before Amplify's listener strips them from the URL
// (also keeps React 18 StrictMode remounts from missing an in-flight callback).
let pendingOAuth = getInitialOAuthState();

function getFriendlyErrorMessage(err) {
  if (!err) return 'An unexpected error occurred.';
  
  const name = err.name || err.code || '';
  const message = err.message || '';
  
  switch (name) {
    case 'NotAuthorizedException':
      return 'Incorrect username or password.';
    case 'UserNotFoundException':
      return 'User does not exist.';
    case 'ResourceNotFoundException':
      return 'Authentication service configuration error (User Pool not found). Please verify your User Pool and Client configuration.';
    case 'PasswordResetRequiredException':
      return 'Your password must be reset before you can sign in.';
    case 'UserNotConfirmedException':
      return 'Your account is not confirmed yet. Please verify your email.';
    case 'LimitExceededException':
      return 'Too many failed login attempts. Please try again later.';
    case 'InvalidPasswordException':
      return 'The password does not meet the security requirements.';
    case 'UsernameExistsException':
      return 'An account with this email already exists.';
    case 'CodeMismatchException':
      return 'The verification code is incorrect or has expired.';
    case 'ExpiredCodeException':
      return 'The verification code has expired. Please request a new one.';
    case 'TooManyFailedAttemptsException':
      return 'Too many failed attempts. Please try again later.';
    case 'InvalidParameterException':
      if (message.includes('validation constraints')) {
        return 'Please ensure all fields are filled out correctly.';
      }
      break;
    default:
      break;
  }
  
  if (message) {
    if (message === 'An unknown error has occurred' || message === 'Unknown error') {
      return 'A connection or configuration error occurred. Please check your internet connection or user pool configuration and try again.';
    }
    return message;
  }
  
  return 'Authentication failed. Please try again.';
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState(pendingOAuth.error || '');
  const [loading, setLoading] = useState(true);   // true while checking persisted session
  const newPasswordMissingAttrsRef = useRef([]);

  function clearAuthError() {
    setAuthError('');
  }

  async function loadAuthenticatedUser({ forceRefresh = false, freshLogin = false } = {}) {
    const [currentUser, session] = await Promise.all([
      getCurrentUser(),
      fetchAuthSession(forceRefresh ? { forceRefresh: true } : undefined),
    ]);
    const claims = session.tokens?.idToken?.payload;
    // Restored sessions already contain the profile used by the dashboard.
    const attributes = !forceRefresh && claims?.sub === currentUser.userId && claims?.email
      ? claims : await fetchUserAttributes();
    if (freshLogin) { clearEnrollment(); clearStandings(); }
    const groups = session.tokens?.idToken?.payload?.['cognito:groups'] || [];
    const nextUser = {
      ...currentUser,
      enrollmentKey: claims?.sub === currentUser.userId && claims?.auth_time
        ? JSON.stringify([claims.iss, claims.sub, claims.auth_time, groups]) : null,
      profileName: attributes?.name || '',
      email: attributes?.email || '',
      website: attributes?.website || '',
    };

    setUser(nextUser);
    setIsAdmin(Array.isArray(groups) ? groups.includes('admins') : groups === 'admins');

    return nextUser;
  }

  // On mount, restore any persisted session and handle Cognito OAuth redirect callbacks.
  useEffect(() => {
    let active = true;
    let settled = false;
    let fallbackTimer = null;

    const finish = () => {
      settled = true;
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (active) setLoading(false);
    };

    const unsubscribe = Hub.listen('auth', async ({ payload }) => {
      if (payload.event === 'signInWithRedirect' || payload.event === 'signedIn') {
        pendingOAuth = { hasCode: false, error: '' };
        try {
          await loadAuthenticatedUser({ freshLogin: true });
          if (active) setAuthError('');
        } catch (err) {
          console.error('Failed to load user after OAuth sign-in:', err);
          if (active) {
            setUser(null);
            setIsAdmin(false);
            setAuthError(getFriendlyErrorMessage(err));
          }
        } finally {
          finish();
        }
      } else if (payload.event === 'signInWithRedirect_failure') {
        const message =
          payload?.data?.error?.message ||
          pendingOAuth.error ||
          'Google sign-in failed. Please try again.';
        pendingOAuth = { hasCode: false, error: '' };
        if (active) {
          setUser(null);
          setIsAdmin(false);
          setAuthError(message);
        }
        finish();
      }
    });

    async function restoreSession() {
      if (pendingOAuth.error) {
        const message = pendingOAuth.error;
        pendingOAuth = { hasCode: false, error: '' };
        if (active) {
          setUser(null);
          setIsAdmin(false);
          setAuthError(message);
        }
        finish();
        return;
      }

      try {
        await loadAuthenticatedUser();
        pendingOAuth = { hasCode: false, error: '' };
        finish();
      } catch {
        if (pendingOAuth.hasCode && !settled) {
          // Wait for Amplify's OAuth code exchange Hub event instead of bouncing to /login.
          fallbackTimer = setTimeout(() => {
            pendingOAuth = { hasCode: false, error: '' };
            if (active && !settled) {
              setUser(null);
              setIsAdmin(false);
              setAuthError('Google sign-in timed out. Please try again.');
              finish();
            }
          }, 12000);
          return;
        }
        if (active) {
          setUser(null);
          setIsAdmin(false);
        }
        finish();
      }
    }

    restoreSession();

    return () => {
      active = false;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      unsubscribe();
    };
  }, []);

  // Returns:
  //   { success: true }                  — fully logged in
  //   { requiresNewPassword: true }      — Cognito FORCE_CHANGE_PASSWORD state
  //   { error: string }                  — login failure
  async function login(email, password) {
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const result = await signIn({ username: cleanEmail, password });

      // Cognito sets new accounts to FORCE_CHANGE_PASSWORD.
      // The SRP challenge succeeds, but signIn is not yet complete.
      if (result.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
        newPasswordMissingAttrsRef.current = result.nextStep?.missingAttributes || [];
        return { requiresNewPassword: true };
      }

      await loadAuthenticatedUser({ freshLogin: true });
      return { success: true };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  // Called immediately after login() returns { requiresNewPassword: true }.
  async function completeNewPassword(newPassword, email) {
    try {
      const missing = newPasswordMissingAttrsRef.current || [];
      const fallbackName = (email || '').split('@')[0] || 'Student';
      const options = missing.includes('name')
        ? { userAttributes: { name: fallbackName } }
        : undefined;
      await confirmSignIn({
        challengeResponse: newPassword,
        ...(options ? { options } : {}),
      });
      newPasswordMissingAttrsRef.current = [];
      await loadAuthenticatedUser({ freshLogin: true });
      return { success: true };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  // Triggers the password reset code sending.
  async function triggerResetPassword(email) {
    try {
      const result = await resetPassword({ username: email });
      return { success: true, result };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  // Completes the password reset using the verification code.
  async function completeResetPassword(email, code, newPassword) {
    try {
      await confirmResetPassword({
        username: email,
        confirmationCode: code,
        newPassword,
      });
      return { success: true };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  async function updateDisplayName(name) {
    return updateProfile(name, user?.website || '');
  }

  async function updateProfile(name, linkedinUrl) {
    const nextName = name.trim();
    if (!nextName) {
      return { error: 'Display name cannot be empty.' };
    }

    try {
      await updateUserAttributes({
        userAttributes: {
          name: nextName,
          website: (linkedinUrl || '').trim(),
        },
      });
      await loadAuthenticatedUser({ forceRefresh: true });
      return { success: true };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  async function logout() {
    clearStandings();
    clearEnrollment();
    await signOut();
    setUser(null);
    setIsAdmin(false);
  }

  // Registers a new user with Cognito
  async function register(email, password, fullName) {
    try {
      const result = await signUp({
        username: email,
        password: password,
        options: {
          userAttributes: {
            email: email,
            name: fullName,
          },
        },
      });
      return { success: true, isSignUpComplete: result.isSignUpComplete, nextStep: result.nextStep };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  // Confirms user registration with confirmation code
  async function confirmRegister(email, code) {
    try {
      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });
      return { success: true };
    } catch (err) {
      return { error: getFriendlyErrorMessage(err) };
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, authError, clearAuthError, login, completeNewPassword, triggerResetPassword, completeResetPassword, register, confirmRegister, updateDisplayName, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
