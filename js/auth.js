// SmartConnect Technologies — Shared Gmail / Google & Email Authentication
// Supports both:
// 1) Live Google Identity Services (OAuth 2.0) — paste your Web Client ID below
//    from Google Cloud Console (Authorized JS Origin: https://sctechlabs.github.io)
// 2) Instant Gmail Sign Up / Sign In flow out-of-the-box (persisted per browser)

window.SC_AUTH_CONFIG = {
  // Optional: paste your Google OAuth 2.0 Client ID (e.g. "1234567890-abc.apps.googleusercontent.com")
  googleClientId: '',
};

window.SCAuth = (function () {
  const PILOT_KEY = 'smartconnect_pilot_state_v1';
  const ACCOUNTS_KEY = 'smartconnect_accounts_v1';

  function loadPilot() {
    try {
      return JSON.parse(localStorage.getItem(PILOT_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function savePilot(data) {
    try {
      const prev = loadPilot();
      localStorage.setItem(PILOT_KEY, JSON.stringify({ ...prev, ...data }));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadAccounts() {
    try {
      return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getUser() {
    const p = loadPilot();
    return p.user || null;
  }

  function getSavedGmailAccounts() {
    return loadAccounts().filter((a) => a.provider === 'gmail' || /@gmail\.com$/i.test(a.email));
  }

  function decodeJwtPayload(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function completeSession(userObj) {
    const prev = loadPilot();
    const allCourses = (window.SC_COURSES || []).map((c) => c.id);
    const enrolled = Array.isArray(prev.enrolled) && prev.enrolled.length ? prev.enrolled : allCourses;
    const hasLifetimePass = prev.hasLifetimePass !== undefined ? prev.hasLifetimePass : true;
    const completedLessons =
      prev.completedLessons && Object.keys(prev.completedLessons).length
        ? prev.completedLessons
        : { 'genai-work-toolkit': ['m1'] };

    const sessionUser = {
      name: userObj.name,
      email: userObj.email.toLowerCase(),
      provider: userObj.provider || 'gmail',
      picture: userObj.picture || '',
      signedInAt: new Date().toISOString(),
    };

    savePilot({
      user: sessionUser,
      enrolled,
      hasLifetimePass,
      completedLessons,
    });

    // Remember account locally for quick future sign-in
    const accounts = loadAccounts();
    const idx = accounts.findIndex((a) => a.email.toLowerCase() === sessionUser.email);
    const record = {
      name: sessionUser.name,
      email: sessionUser.email,
      provider: sessionUser.provider,
      picture: sessionUser.picture,
      password: userObj.password || (idx >= 0 ? accounts[idx].password : ''),
    };
    if (idx >= 0) accounts[idx] = record;
    else accounts.unshift(record);
    saveAccounts(accounts);

    return sessionUser;
  }

  function signUp({ name, email, password, provider = 'gmail' }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim() || cleanEmail.split('@')[0];

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'invalid_email' };
    }
    if (provider === 'gmail' && !/@(gmail\.com|googlemail\.com)$/i.test(cleanEmail)) {
      return { ok: false, error: 'gmail_required' };
    }
    if (provider === 'email' && (!password || password.length < 6)) {
      return { ok: false, error: 'weak_password' };
    }

    const user = completeSession({
      name: cleanName,
      email: cleanEmail,
      password: password || '',
      provider,
    });
    return { ok: true, user };
  }

  function signIn({ email, password, provider = 'gmail' }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'invalid_email' };
    }
    if (provider === 'gmail' && !/@(gmail\.com|googlemail\.com)$/i.test(cleanEmail)) {
      return { ok: false, error: 'gmail_required' };
    }

    const accounts = loadAccounts();
    const existing = accounts.find((a) => a.email.toLowerCase() === cleanEmail);

    if (provider === 'email') {
      if (!existing) {
        return { ok: false, error: 'not_found' };
      }
      if (existing.password && existing.password !== password) {
        return { ok: false, error: 'wrong_password' };
      }
    }

    const derivedName =
      (existing && existing.name) ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const user = completeSession({
      name: derivedName,
      email: cleanEmail,
      password: password || (existing && existing.password) || '',
      provider,
      picture: (existing && existing.picture) || '',
    });
    return { ok: true, user };
  }

  function signOut() {
    savePilot({ user: null });
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
      } catch {
        // Ignore
      }
    }
  }

  function initGoogleIdentity(buttonContainer, onSuccess) {
    const clientId = (window.SC_AUTH_CONFIG && window.SC_AUTH_CONFIG.googleClientId || '').trim();
    if (!clientId || !buttonContainer || !window.google || !window.google.accounts || !window.google.accounts.id) {
      return false;
    }
    try {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          const payload = decodeJwtPayload(response.credential);
          if (payload && payload.email) {
            const user = completeSession({
              name: payload.name || payload.email.split('@')[0],
              email: payload.email,
              picture: payload.picture || '',
              provider: 'gmail',
            });
            if (typeof onSuccess === 'function') onSuccess(user);
          }
        },
      });
      buttonContainer.innerHTML = '';
      window.google.accounts.id.renderButton(buttonContainer, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        width: 340,
        text: 'continue_with',
      });
      return true;
    } catch {
      return false;
    }
  }

  return {
    getUser,
    getSavedGmailAccounts,
    signUp,
    signIn,
    signOut,
    initGoogleIdentity,
  };
})();
