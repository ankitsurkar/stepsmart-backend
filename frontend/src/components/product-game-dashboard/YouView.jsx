import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function YouView() {
  const { user, isAdmin, updateProfile } = useAuth();
  const [name, setName] = useState(user?.profileName || '');
  const [linkedinUrl, setLinkedinUrl] = useState(user?.website || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    setName(user?.profileName || '');
    setLinkedinUrl(user?.website || '');
  }, [user?.profileName, user?.website]);

  const displayName = (user?.profileName || '').trim() || user?.email?.split('@')[0] || user?.username || 'Learner';
  const initial = displayName.charAt(0).toUpperCase() || 'L';

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    const result = await updateProfile(name, linkedinUrl);
    setSaving(false);
    if (result?.error) {
      setMessage({ type: 'error', text: result.error });
    } else {
      setMessage({ type: 'ok', text: 'Profile updated.' });
    }
  }

  return (
    <section className="pgd-you" aria-label="Your profile">
      <h1 className="pgd-page-heading">You</h1>
      <p className="pgd-page-sub">
        Your StepSmart account details.
      </p>

      <div className="pgd-profile-card">
        <div className="pgd-profile-head">
          <div className="pgd-avatar" aria-hidden="true">{initial}</div>
          <div>
            <h2 className="pgd-profile-name">{displayName}</h2>
            {user?.email && <p className="pgd-profile-email">{user.email}</p>}
            <span className="pgd-role-badge">
              {isAdmin ? 'Admin' : 'Learner'}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="pgd-field">
            <label className="pgd-field-label" htmlFor="pgd-profile-name">
              Display name
            </label>
            <input
              id="pgd-profile-name"
              type="text"
              className="pgd-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="pgd-field">
            <label className="pgd-field-label" htmlFor="pgd-profile-email">
              Email
            </label>
            <input
              id="pgd-profile-email"
              type="email"
              className="pgd-input"
              value={user?.email || ''}
              disabled
              readOnly
            />
          </div>

          <div className="pgd-field">
            <label className="pgd-field-label" htmlFor="pgd-profile-linkedin">
              LinkedIn / Website
            </label>
            <input
              id="pgd-profile-linkedin"
              type="url"
              className="pgd-input"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/your-profile"
            />
          </div>

          <div className="pgd-form-actions">
            <button type="submit" className="pgd-btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
            {message && (
              <span
                role="status"
                className={`pgd-form-msg ${message.type === 'ok' ? 'pgd-form-msg--ok' : 'pgd-form-msg--err'}`}
              >
                {message.text}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
