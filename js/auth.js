// SmartConnect Technologies — Shared Gmail Authentication & Access Control
// Rules:
// - Sign up & Sign in require a valid Gmail account (@gmail.com)
// - New Gmail accounts unlock ONLY ONE respective starter module (not the Lifetime Pass)
// - Full course access requires one-time course purchase (RM79-RM129) or RM399 Lifetime Pass
// - Optional live Google OAuth 2.0: paste Web Client ID in SC_AUTH_CONFIG.googleClientId

window.SC_AUTH_CONFIG = {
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
    return loadAccounts().filter((a) => /@(gmail\.com|googlemail\.com)$/i.test(a.email));
  }

  function isValidGmail(email) {
    return /^[^\s@]+@(gmail\.com|googlemail\.com)$/i.test((email || '').trim());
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

  function getFirstLessonIdForCourse(courseId) {
    const courses = window.SC_COURSES || [];
    const course = courses.find((c) => c.id === courseId) || courses[0];
    if (!course) return 'm1';
    if (typeof window.getCourseStudioData === 'function') {
      const details = window.getCourseStudioData(course);
      if (details && details.sections && details.sections[0] && details.sections[0].lessons[0]) {
        return details.sections[0].lessons[0].id;
      }
    }
    return (course.modules && course.modules[0] && course.modules[0].id) || 'm1';
  }

  function completeSession(userObj) {
    const prev = loadPilot();
    const accounts = loadAccounts();
    const emailLower = userObj.email.toLowerCase();
    const existingAcc = accounts.find((a) => a.email.toLowerCase() === emailLower);

    // Determine the single free respective starter module (NOT Lifetime Pass!)
    const defaultCourseId =
      userObj.starterCourseId ||
      (existingAcc && existingAcc.starterCourseId) ||
      prev.starterCourseId ||
      ((window.SC_COURSES && window.SC_COURSES[0] && window.SC_COURSES[0].id) || 'genai-work-toolkit');

    const starterModuleId =
      (existingAcc && existingAcc.starterModuleId) || getFirstLessonIdForCourse(defaultCourseId);

    // Preserve only genuinely paid courses / paid lifetime pass belonging to this account
    const paidCourses = (existingAcc && Array.isArray(existingAcc.paidCourses)) ? existingAcc.paidCourses : [];
    const hasLifetimePass = Boolean(existingAcc && existingAcc.hasLifetimePass);

    const sessionUser = {
      name: userObj.name,
      email: emailLower,
      provider: 'gmail',
      picture: userObj.picture || (existingAcc && existingAcc.picture) || '',
      signedInAt: new Date().toISOString(),
    };

    savePilot({
      user: sessionUser,
      starterCourseId: defaultCourseId,
      starterModuleId,
      enrolled: paidCourses,
      hasLifetimePass,
      completedLessons: prev.completedLessons || {},
    });

    const record = {
      name: sessionUser.name,
      email: sessionUser.email,
      provider: 'gmail',
      picture: sessionUser.picture,
      password: userObj.password || (existingAcc && existingAcc.password) || '',
      starterCourseId: defaultCourseId,
      starterModuleId,
      paidCourses,
      hasLifetimePass,
    };

    const idx = accounts.findIndex((a) => a.email.toLowerCase() === emailLower);
    if (idx >= 0) accounts[idx] = record;
    else accounts.unshift(record);
    saveAccounts(accounts);

    return sessionUser;
  }

  function syncAccountPurchases(paidCourses, hasLifetimePass) {
    const user = getUser();
    if (!user) return;
    const accounts = loadAccounts();
    const idx = accounts.findIndex((a) => a.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      accounts[idx].paidCourses = Array.isArray(paidCourses) ? [...paidCourses] : [];
      accounts[idx].hasLifetimePass = Boolean(hasLifetimePass);
      saveAccounts(accounts);
    }
  }

  function signUp({ name, email, password, starterCourseId }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanName = (name || '').trim() || cleanEmail.split('@')[0];

    if (!isValidGmail(cleanEmail)) {
      return { ok: false, error: 'gmail_required' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'weak_password' };
    }

    const user = completeSession({
      name: cleanName,
      email: cleanEmail,
      password,
      starterCourseId,
    });
    return { ok: true, user };
  }

  function signIn({ email, password }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!isValidGmail(cleanEmail)) {
      return { ok: false, error: 'gmail_required' };
    }

    const accounts = loadAccounts();
    const existing = accounts.find((a) => a.email.toLowerCase() === cleanEmail);

    if (existing && existing.password && password && existing.password !== password) {
      return { ok: false, error: 'wrong_password' };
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
      picture: (existing && existing.picture) || '',
      starterCourseId: existing && existing.starterCourseId,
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
    const clientId = ((window.SC_AUTH_CONFIG && window.SC_AUTH_CONFIG.googleClientId) || '').trim();
    if (!clientId || !buttonContainer || !window.google || !window.google.accounts || !window.google.accounts.id) {
      return false;
    }
    try {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          const payload = decodeJwtPayload(response.credential);
          if (payload && payload.email) {
            if (!isValidGmail(payload.email)) return;
            const user = completeSession({
              name: payload.name || payload.email.split('@')[0],
              email: payload.email,
              picture: payload.picture || '',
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
    isValidGmail,
    signUp,
    signIn,
    signOut,
    syncAccountPurchases,
    initGoogleIdentity,
  };
})();
