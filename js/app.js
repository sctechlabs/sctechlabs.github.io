// SmartConnect Technologies — Interactive Platform Logic
(function () {
  const I18N = window.SC_I18N;
  const COURSES = window.SC_COURSES;
  const STORAGE_KEY = 'smartconnect_pilot_state_v1';
  const LIFETIME_PRICE = 399;

  // Persistent State
  const defaultState = {
    lang: 'en',
    track: 'all',
    stage: 'all',
    level: 'all',
    origin: 'all',
    search: '',
    heroStage: 'learn',
    cart: [], // array of course IDs or 'LIFETIME_PASS'
    enrolled: [], // array of course IDs
    hasLifetimePass: false,
    completedLessons: {}, // { courseId: ['m1', ...] }
    launchChecklist: { learned: false, built: false, deployed: false, pitched: false },
    user: null, // { name, email }
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        ...defaultState,
        ...saved,
        completedLessons: saved.completedLessons || {},
        launchChecklist: { ...defaultState.launchChecklist, ...(saved.launchChecklist || {}) },
      };
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  let activeModalCourseId = null;
  let activeLessonIndex = 0;
  let activeModalTab = 'syllabus'; // 'syllabus' | 'outcomes' | 'details'
  let playerLang = state.lang;
  let authMode = 'signin'; // 'signin' | 'signup'

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function isCourseUnlocked(courseId) {
    return state.hasLifetimePass || state.enrolled.includes(courseId);
  }

  function showToast(message) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  // Apply Translations to Static DOM
  function applyTranslations() {
    document.documentElement.lang = state.lang === 'ms' ? 'ms' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    // Toggle Guest (Sign in / Sign up) vs Logged-in (Dashboard + Sign out)
    const isLoggedIn = Boolean(state.user);
    const guestGroup = document.getElementById('guestAuthGroup');
    const userGroup = document.getElementById('userAuthGroup');
    if (guestGroup) guestGroup.hidden = isLoggedIn;
    if (userGroup) userGroup.hidden = !isLoggedIn;

    const mSignIn = document.getElementById('mobileSignInBtn');
    const mSignUp = document.getElementById('mobileSignUpBtn');
    const mDash = document.getElementById('mobileDashboardLink');
    const mOut = document.getElementById('mobileSignOutBtn');
    if (mSignIn) mSignIn.hidden = isLoggedIn;
    if (mSignUp) mSignUp.hidden = isLoggedIn;
    if (mDash) mDash.hidden = !isLoggedIn;
    if (mOut) mOut.hidden = !isLoggedIn;

    syncAuthModalCopy();

    // Update Lifetime buttons if owned
    const heroLife = document.getElementById('heroLifetimeBtn');
    const priceLife = document.getElementById('pricingLifetimeBtn');
    if (state.hasLifetimePass) {
      heroLife.textContent = t('planLifetimeOwned');
      priceLife.textContent = t('planLifetimeOwned');
    } else {
      heroLife.textContent = t('heroCtaPrimary');
      priceLife.textContent = t('planLifetimeCta');
    }

    renderHeroPreview();
    renderCatalog();
    updateBadges();
  }

  // Hero Interactive Stage Preview
  function renderHeroPreview() {
    const container = document.getElementById('heroStagePreview');
    const stageData = {
      learn: {
        en: {
          kicker: 'STAGE 1 · BILINGUAL FOUNDATION',
          desc: 'Example: "Generative AI at Work" — Switch lessons seamlessly between English and Bahasa Malaysia with local workplace templates.',
          cta: 'Filter Learn Courses →',
        },
        ms: {
          kicker: 'FASA 1 · ASAS DWIBAHASA',
          desc: 'Contoh: "AI Generatif di Tempat Kerja" — Tukar pelajaran antara Bahasa Inggeris dan BM dengan templat pejabat tempatan.',
          cta: 'Lihat Kursus Fasa Belajar →',
        },
      },
      build: {
        en: {
          kicker: 'STAGE 2 · REAL CAPSTONE OUTPUT',
          desc: 'Example: Ship a live bilingual web app on GitHub Pages or an automated WhatsApp/Sheets AI agent for SMEs.',
          cta: 'Filter Build Courses →',
        },
        ms: {
          kicker: 'FASA 2 · HASIL PROJEK SEBENAR',
          desc: 'Contoh: Siapkan aplikasi web dwibahasa di GitHub Pages atau ejen automasi WhatsApp/Sheets untuk PKS.',
          cta: 'Lihat Kursus Fasa Bina →',
        },
      },
      launch: {
        en: {
          kicker: 'STAGE 3 · FIRST USERS & LAUNCH',
          desc: 'Example: Publish your finished product, test local RM pricing, and win your first real customers.',
          cta: 'Filter Launch Courses →',
        },
        ms: {
          kicker: 'FASA 3 · PENGGUNA PERTAMA & PELANCARAN',
          desc: 'Contoh: Terbitkan produk siap anda, uji harga dalam RM, dan dapatkan pelanggan pertama anda.',
          cta: 'Lihat Kursus Fasa Lancar →',
        },
      },
    };

    const current = stageData[state.heroStage][state.lang];
    container.innerHTML = `
      <div class="sp-kicker">${current.kicker}</div>
      <p>${current.desc}</p>
      <button type="button" id="heroJumpStageBtn">${current.cta}</button>
    `;

    document.querySelectorAll('.stage-tab').forEach((tab) => {
      const active = tab.dataset.heroStage === state.heroStage;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const jumpBtn = document.getElementById('heroJumpStageBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        state.stage = state.heroStage;
        state.track = 'all';
        document.getElementById('stageFilter').value = state.stage;
        syncTrackTabs();
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  function syncTrackTabs() {
    document.querySelectorAll('.track-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.track === state.track);
    });
  }

  // Render Filtered Course Catalog
  function getFilteredCourses() {
    const q = state.search.trim().toLowerCase();
    return COURSES.filter((c) => {
      if (state.track !== 'all' && c.track !== state.track) return false;
      if (state.stage !== 'all' && c.stage !== state.stage) return false;
      if (state.level !== 'all' && c.level !== state.level) return false;
      if (state.origin !== 'all' && c.origin !== state.origin) return false;
      if (q) {
        const hay = [
          c.title.en,
          c.title.ms,
          c.summary.en,
          c.summary.ms,
          c.projectDeliverable.en,
          c.projectDeliverable.ms,
          c.instructor.name,
          c.track,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getStageLabel(stage) {
    if (stage === 'learn') return state.lang === 'ms' ? 'Belajar' : 'Learn';
    if (stage === 'build') return state.lang === 'ms' ? 'Bina' : 'Build';
    return state.lang === 'ms' ? 'Lancar' : 'Launch';
  }

  function renderCatalog() {
    const grid = document.getElementById('courseGrid');
    const empty = document.getElementById('emptyCatalog');
    const countText = document.getElementById('courseCountText');
    const list = getFilteredCourses();

    countText.textContent = t('showingCount').replace('{count}', list.length);

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map((course) => {
        const unlocked = isCourseUnlocked(course.id);
        const inCart = state.cart.includes(course.id);
        const originLabel =
          course.origin === 'original' ? t('cardOriginalBadge') : t('cardPartnerBadge');
        const instructorRole =
          state.lang === 'ms' ? course.instructor.roleMs : course.instructor.roleEn;

        let actionBtnHtml = '';
        if (unlocked) {
          actionBtnHtml = `<button type="button" class="btn btn-teal" data-open-course="${course.id}">${t('cardStartLearning')}</button>`;
        } else if (inCart) {
          actionBtnHtml = `<button type="button" class="btn btn-outline" data-open-cart="true">${t('cardInCart')} ✓</button>`;
        } else {
          actionBtnHtml = `<button type="button" class="btn btn-primary" data-add-cart="${course.id}">${t('cardAddCart')}</button>`;
        }

        return `
          <article class="course-card">
            <div class="course-thumb">
              <img src="${course.image}" alt="${course.title[state.lang]}" loading="lazy" />
              <div class="thumb-badges-top">
                <span class="pill-stage ${course.stage}">${getStageLabel(course.stage)}</span>
                <span class="pill-origin ${course.origin}">${originLabel}</span>
              </div>
              <span class="thumb-lang-badge">EN · BM</span>
            </div>

            <div class="course-body">
              <h3 class="course-title">${course.title[state.lang]}</h3>
              <p class="course-instructor">${course.instructor.name} · ${instructorRole}</p>

              <div class="course-meta-row">
                <span class="rating-star">★ ${course.rating.toFixed(1)}</span>
                <span>(${course.reviews})</span>
                <span>·</span>
                <span>${course.duration}</span>
                <span>·</span>
                <span>${course.lessonsCount} ${state.lang === 'ms' ? 'pelajaran' : 'lessons'}</span>
              </div>

              <div class="deliverable-box">
                <span>${t('cardBuildLabel')}</span>
                <strong>${course.projectDeliverable[state.lang]}</strong>
              </div>

              <div class="course-footer">
                <div class="price-row">
                  <span class="price-tag">RM${course.priceRM}</span>
                  <span class="lifetime-note">${t('cardLifetimeIncluded')}</span>
                </div>
                <div class="card-actions">
                  <button type="button" class="btn btn-outline" data-open-course="${course.id}">${t('cardPreview')}</button>
                  ${actionBtnHtml}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Update Header Badges
  function updateBadges() {
    const enrolledCount = state.hasLifetimePass ? COURSES.length : state.enrolled.length;
    document.getElementById('enrolledCountBadge').textContent = enrolledCount;
    document.getElementById('cartCountBadge').textContent = state.cart.length;
  }

  // Course Detail & Professional Bilingual Preview & Syllabus Modal
  function openCourseModal(courseId) {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    activeModalCourseId = courseId;
    activeLessonIndex = 0;
    activeModalTab = 'syllabus';
    playerLang = state.lang;
    renderCourseModal();
    document.getElementById('courseModal').hidden = false;
  }

  function renderCourseModal() {
    const course = COURSES.find((c) => c.id === activeModalCourseId);
    if (!course) return;

    const details =
      typeof window.getCourseStudioData === 'function'
        ? window.getCourseStudioData(course)
        : null;
    const flatLessons = [];
    if (details && details.sections) {
      details.sections.forEach((sec) => {
        sec.lessons.forEach((les) => {
          flatLessons.push({ ...les, sectionTitle: sec.title });
        });
      });
    } else {
      course.modules.forEach((m, i) => {
        flatLessons.push({
          id: m.id,
          durationMin: parseInt(m.duration, 10) || 15,
          type: i === course.modules.length - 1 ? 'capstone' : 'video',
          title: m.title,
          script: m.script,
          actionTip: m.actionTip,
          sectionTitle: { en: 'Curriculum', ms: 'Kurikulum' },
        });
      });
    }

    const unlocked = isCourseUnlocked(course.id);
    const inCart = state.cart.includes(course.id);
    const completed = state.completedLessons[course.id] || [];
    const activeMod = flatLessons[activeLessonIndex] || flatLessons[0];
    const isModDone = completed.includes(activeMod.id);
    const canViewMod = unlocked || activeLessonIndex === 0;
    const isMs = state.lang === 'ms';
    const totalMins = flatLessons.reduce((sum, l) => sum + (l.durationMin || 12), 0);
    const durFormatted =
      totalMins >= 60 ? `${Math.floor(totalMins / 60)}h ${totalMins % 60}m` : `${totalMins} min`;

    const body = document.getElementById('courseModalBody');
    body.innerHTML = `
      <div class="cm-pro-hero">
        <div class="cm-pro-media">
          <img src="${course.image}" alt="${course.title[state.lang]}" />
          <div class="cm-media-overlay">
            <span class="pill-stage ${course.stage}">${getStageLabel(course.stage)}</span>
            <span class="showcase-lang-tag">EN · BM</span>
          </div>
        </div>
        <div class="cm-pro-info">
          <div class="cm-pro-kicker">
            <span>${course.origin === 'original' ? t('cardOriginalBadge') : t('cardPartnerBadge')}</span>
            <span>·</span>
            <span>${course.level === 'beginner' ? (isMs ? 'Tahap Asas' : 'Beginner Friendly') : (isMs ? 'Pertengahan' : 'Intermediate')}</span>
            <span>·</span>
            <span>★ ${course.rating.toFixed(1)} (${course.reviews})</span>
          </div>
          <h2 class="cm-title">${course.title[state.lang]}</h2>
          <p class="cm-summary">${details ? details.headline[state.lang] : course.summary[state.lang]}</p>

          <div class="cm-quick-stats">
            <div><strong>${flatLessons.length}</strong><span>${isMs ? 'Modul' : 'Lessons'}</span></div>
            <div><strong>${durFormatted}</strong><span>${isMs ? 'Tempoh' : 'Duration'}</span></div>
            <div><strong>${details ? details.students.toLocaleString() : course.reviews * 12}</strong><span>${isMs ? 'Pelajar' : 'Learners'}</span></div>
            <div><strong>RM${course.priceRM}</strong><span>${isMs ? 'Bayar Sekali' : 'One-Time'}</span></div>
          </div>

          <div class="cm-cta-bar">
            ${
              unlocked
                ? `<a href="dashboard.html#course/${course.id}" class="btn btn-teal">${isMs ? 'Buka di Studio Pelajar →' : 'Open in Learner Studio →'}</a>`
                : `<button type="button" class="btn btn-primary" id="modalAddSingleBtn">
                     ${inCart ? t('cardInCart') + ' ✓' : `${t('cardAddCart')} — RM${course.priceRM}`}
                   </button>
                   <button type="button" class="btn btn-coral" id="modalAddLifetimeBtn">
                     ${isMs ? 'Pas Seumur Hidup — RM399' : 'Lifetime Pass — RM399'}
                   </button>
                   <button type="button" class="btn btn-outline" id="modalTryGmailBtn">
                     ${isMs ? 'Cuba Modul 1 Percuma (Gmail)' : 'Try Module 1 Free (Gmail)'}
                   </button>`
            }
          </div>
        </div>
      </div>

      <!-- Professional Modal Navigation Tabs -->
      <div class="cm-tabs" role="tablist">
        <button type="button" class="cm-tab ${activeModalTab === 'syllabus' ? 'active' : ''}" data-cm-tab="syllabus">
          ${isMs ? 'Silibus & Pratonton Modul 1' : 'Syllabus & Module 1 Preview'}
        </button>
        <button type="button" class="cm-tab ${activeModalTab === 'outcomes' ? 'active' : ''}" data-cm-tab="outcomes">
          ${isMs ? 'Hasil Pembelajaran & Projek' : 'What You’ll Build & Learn'}
        </button>
        <button type="button" class="cm-tab ${activeModalTab === 'details' ? 'active' : ''}" data-cm-tab="details">
          ${isMs ? 'Butiran Kursus & Ulasan' : 'Course Specs & Reviews'}
        </button>
      </div>

      ${
        activeModalTab === 'syllabus'
          ? `
            <div class="lesson-player-box">
              <div class="lp-topbar">
                <div>
                  <strong>${isMs ? 'Pratonton Interaktif Dwibahasa' : 'Interactive Bilingual Lesson Preview'}</strong>
                  <div style="font-size:0.78rem;opacity:0.78;">${activeMod.sectionTitle[playerLang]} · ${activeMod.durationMin} min</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.5rem;">
                  <span style="font-size:0.76rem;opacity:0.85;">${t('modalCaptionLang')}</span>
                  <div class="lp-lang-pills">
                    <button type="button" class="lp-lang-btn ${playerLang === 'en' ? 'active' : ''}" data-player-lang="en">EN</button>
                    <button type="button" class="lp-lang-btn ${playerLang === 'ms' ? 'active' : ''}" data-player-lang="ms">BM</button>
                  </div>
                </div>
              </div>

              <div class="lp-screen">
                ${
                  canViewMod
                    ? `
                      <div class="lp-free-badge">${unlocked ? (isMs ? 'AKSES PENUH AKTIF' : 'FULL ACCESS UNLOCKED') : (isMs ? 'PRATONTON MODUL 1 PERCUMA' : 'FREE MODULE 1 PREVIEW')}</div>
                      <h4>${activeMod.title[playerLang]}</h4>
                      <p>${activeMod.script[playerLang]}</p>
                      <div class="lp-action-tip">${activeMod.actionTip[playerLang]}</div>
                      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">
                        <button type="button" class="btn btn-sm ${isModDone ? 'btn-teal' : 'btn-coral'}" id="toggleLessonDoneBtn">
                          ${isModDone ? t('modalCompleted') : t('modalMarkComplete')}
                        </button>
                        ${
                          !unlocked
                            ? `<button type="button" class="btn btn-sm btn-ghost-light" id="lpStartGmailBtn">
                                 ${isMs ? 'Buka di Studio dengan Gmail →' : 'Open Full Module 1 in Studio →'}
                               </button>`
                            : ''
                        }
                      </div>
                    `
                    : `
                      <h4>🔒 ${activeMod.title[playerLang]}</h4>
                      <p>${
                        isMs
                          ? `Modul ini adalah sebahagian daripada kursus penuh. Buat bayaran sekali RM${course.priceRM} untuk kursus ini atau buka semua 8 kursus dengan Pas Seumur Hidup RM399.`
                          : `This lesson is part of the full course. Pay RM${course.priceRM} once for lifetime access to this course, or unlock all 8 courses with the RM399 Lifetime Pass.`
                      }</p>
                      <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
                        <button type="button" class="btn btn-sm btn-teal" id="unlockSingleFromPlayerBtn">
                          ${isMs ? `Tambah Kursus — RM${course.priceRM}` : `Add Course — RM${course.priceRM}`}
                        </button>
                        <button type="button" class="btn btn-sm btn-coral" id="unlockFromPlayerBtn">
                          ${isMs ? 'Pas Seumur Hidup — RM399' : 'Lifetime Pass — RM399'}
                        </button>
                      </div>
                    `
                }
              </div>
            </div>

            <div class="cm-syllabus-sections">
              ${
                details && details.sections
                  ? (() => {
                      let globalIdx = 0;
                      return details.sections
                        .map((sec) => {
                          const secMins = sec.lessons.reduce((s, l) => s + (l.durationMin || 12), 0);
                          const rowsHtml = sec.lessons
                            .map((les) => {
                              const idx = globalIdx++;
                              const done = completed.includes(les.id);
                              const active = idx === activeLessonIndex;
                              const isFree = idx === 0 && !unlocked;
                              const typeBadge = {
                                video: 'Video',
                                lab: isMs ? 'Makmal' : 'Hands-On Lab',
                                roleplay: isMs ? 'Simulasi' : 'Role Play',
                                capstone: isMs ? 'Projek Akhir' : 'Capstone',
                              }[les.type || 'video'];
                              return `
                                <button type="button" class="lesson-row ${active ? 'active' : ''}" data-lesson-idx="${idx}">
                                  <span class="lesson-row-left">
                                    <span class="lesson-status-dot ${done ? 'done' : ''}">${done ? '✓' : idx + 1}</span>
                                    <span>
                                      <strong>${les.title[playerLang]}</strong>
                                      <div class="cm-lesson-meta">
                                        <span class="cm-type-pill ${les.type || 'video'}">${typeBadge}</span>
                                        <span>${les.durationMin} min</span>
                                      </div>
                                    </span>
                                  </span>
                                  ${
                                    isFree
                                      ? `<span class="lesson-tag-free">${isMs ? 'Pratonton Percuma' : 'Free Preview'}</span>`
                                      : unlocked
                                      ? `<span class="lesson-tag-free">${done ? '✓' : (isMs ? 'Buka' : 'Play')}</span>`
                                      : `<span class="cm-lock-pill">🔒</span>`
                                  }
                                </button>
                              `;
                            })
                            .join('');

                          return `
                            <div class="cm-sec-block">
                              <div class="cm-sec-header">
                                <div>
                                  <strong>${sec.title[state.lang]}</strong>
                                  ${sec.tag ? `<span class="cm-sec-badge">${sec.tag[state.lang]}</span>` : ''}
                                </div>
                                <span class="cm-sec-meta">${sec.lessons.length} ${isMs ? 'pelajaran' : 'lessons'} · ${secMins} min</span>
                              </div>
                              <div class="lesson-list">${rowsHtml}</div>
                            </div>
                          `;
                        })
                        .join('');
                    })()
                  : ''
              }
            </div>
          `
          : activeModalTab === 'outcomes'
          ? `
            <div class="cm-pro-panel">
              <div class="cm-capstone-callout">
                <span class="cm-cap-kicker">${t('modalDeliverable')}</span>
                <h4>${course.projectDeliverable[state.lang]}</h4>
                <p>${
                  isMs
                    ? 'Anda akan menyiapkan projek sebenar ini langkah demi langkah sepanjang kursus untuk portfolio atau perniagaan anda.'
                    : 'You will build and ship this real-world deliverable step-by-step throughout the course for your portfolio or business.'
                }</p>
              </div>

              ${
                details
                  ? `
                    <div class="cm-outcomes-grid">
                      <div class="cm-info-card">
                        <h4>${isMs ? 'Apa yang Akan Anda Kuasai' : 'What You’ll Learn'}</h4>
                        <ul class="cm-check-list">
                          ${details.whatYouLearn[state.lang].map((item) => `<li>${item}</li>`).join('')}
                        </ul>
                      </div>
                      <div class="cm-info-card">
                        <h4>${isMs ? 'Siapa yang Sesuai Menyertai' : 'Who This Course Is For'}</h4>
                        <ul class="cm-check-list">
                          ${details.audience[state.lang].map((item) => `<li>${item}</li>`).join('')}
                        </ul>
                        <h4 style="margin-top:1.1rem;">${isMs ? 'Keperluan & Prasyarat' : 'Requirements'}</h4>
                        <ul class="cm-check-list">
                          ${details.prerequisites[state.lang].map((item) => `<li>${item}</li>`).join('')}
                        </ul>
                      </div>
                    </div>
                  `
                  : ''
              }
            </div>
          `
          : `
            <div class="cm-pro-panel">
              <div class="cm-outcomes-grid">
                <div class="cm-info-card">
                  <h4>${isMs ? 'Spesifikasi Kursus' : 'Course Specifications'}</h4>
                  <div class="cm-spec-list">
                    <div class="cm-spec-row"><span>${isMs ? 'Tahap Kemahiran' : 'Skill Level'}</span><strong>${course.level === 'beginner' ? (isMs ? 'Asas' : 'Beginner') : (isMs ? 'Pertengahan' : 'Intermediate')}</strong></div>
                    <div class="cm-spec-row"><span>${isMs ? 'Bahasa & Kapsyen' : 'Languages & Captions'}</span><strong>English & Bahasa Malaysia</strong></div>
                    <div class="cm-spec-row"><span>${isMs ? 'Jumlah Pelajaran' : 'Total Modules'}</span><strong>${flatLessons.length} (${durFormatted})</strong></div>
                    <div class="cm-spec-row"><span>${isMs ? 'Model Akses' : 'Access Model'}</span><strong>${isMs ? 'Bayaran Sekali · Seumur Hidup' : 'One-Time Payment · Lifetime'}</strong></div>
                    <div class="cm-spec-row"><span>${isMs ? 'Pensijilan' : 'Credential'}</span><strong>${isMs ? 'Sijil Projek Disahkan' : 'Verified Capstone Certificate'}</strong></div>
                    <div class="cm-spec-row"><span>${isMs ? 'Kemas Kini Terakhir' : 'Last Updated'}</span><strong>${details ? details.lastUpdated[state.lang] : '2026'}</strong></div>
                  </div>
                </div>

                <div class="cm-info-card">
                  <h4>${isMs ? 'Pasukan Pengajar' : 'Course Faculty'}</h4>
                  <p style="margin:0 0 0.3rem;"><strong style="color:var(--plum-900);">${course.instructor.name}</strong></p>
                  <p style="margin:0 0 0.7rem;font-size:0.8rem;color:var(--teal-600);font-weight:700;">${isMs ? course.instructor.roleMs : course.instructor.roleEn}</p>
                  <p style="margin:0;font-size:0.86rem;color:var(--ink-700);">${details ? details.instructorBio[state.lang] : ''}</p>
                </div>
              </div>

              ${
                details && details.sampleReviews && details.sampleReviews.length
                  ? `
                    <div class="cm-reviews-wrap">
                      <h4>${isMs ? 'Ulasan Pelajar Disahkan' : 'Verified Learner Reviews'}</h4>
                      ${details.sampleReviews
                        .map(
                          (rev) => `
                          <div class="cm-review-item">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.3rem;">
                              <strong>${rev.name} <small style="font-weight:600;color:var(--ink-500);">· ${rev.role}</small></strong>
                              <span style="color:var(--gold-500);">${'★'.repeat(rev.rating)}</span>
                            </div>
                            <p style="margin:0;font-size:0.86rem;color:var(--ink-700);">${rev.text[state.lang] || rev.text.en}</p>
                          </div>
                        `
                        )
                        .join('')}
                    </div>
                  `
                  : ''
              }
            </div>
          `
      }
    `;

    // Bind modal tabs
    body.querySelectorAll('[data-cm-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeModalTab = btn.dataset.cmTab;
        renderCourseModal();
      });
    });

    // Bind inside modal
    body.querySelectorAll('[data-player-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playerLang = btn.dataset.playerLang;
        renderCourseModal();
      });
    });

    body.querySelectorAll('[data-lesson-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLessonIndex = Number(btn.dataset.lessonIdx);
        renderCourseModal();
      });
    });

    const doneBtn = document.getElementById('toggleLessonDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        const list = state.completedLessons[course.id] || [];
        if (list.includes(activeMod.id)) {
          state.completedLessons[course.id] = list.filter((id) => id !== activeMod.id);
        } else {
          state.completedLessons[course.id] = [...list, activeMod.id];
          if (!unlocked) {
            showToast(
              state.lang === 'ms'
                ? 'Kemajuan pratonton disimpan!'
                : 'Preview progress saved!'
            );
          }
        }
        saveState();
        renderCourseModal();
      });
    }

    const tryGmail = () => {
      closeModal('courseModal');
      if (state.user) {
        window.location.href = `dashboard.html#course/${course.id}`;
      } else {
        openAuthModal('signup');
        const sel = document.getElementById('authStarterCourse');
        if (sel) sel.value = course.id;
      }
    };
    const tryGmailBtn = document.getElementById('modalTryGmailBtn');
    if (tryGmailBtn) tryGmailBtn.addEventListener('click', tryGmail);
    const lpGmailBtn = document.getElementById('lpStartGmailBtn');
    if (lpGmailBtn) lpGmailBtn.addEventListener('click', tryGmail);

    const addSingle = document.getElementById('modalAddSingleBtn');
    if (addSingle) {
      addSingle.addEventListener('click', () => {
        if (inCart) {
          closeModal('courseModal');
          openCart();
        } else {
          addToCart(course.id);
          renderCourseModal();
        }
      });
    }

    const unlockSinglePlayer = document.getElementById('unlockSingleFromPlayerBtn');
    if (unlockSinglePlayer) {
      unlockSinglePlayer.addEventListener('click', () => {
        addToCart(course.id);
        closeModal('courseModal');
        openCart();
      });
    }

    const addLife = document.getElementById('modalAddLifetimeBtn');
    const unlockPlayer = document.getElementById('unlockFromPlayerBtn');
    [addLife, unlockPlayer].forEach((b) => {
      if (b) {
        b.addEventListener('click', () => {
          addLifetimeToCart();
          closeModal('courseModal');
          openCart();
        });
      }
    });
  }

  // Cart Actions
  function addToCart(courseId) {
    if (state.hasLifetimePass || state.enrolled.includes(courseId)) return;
    if (!state.cart.includes(courseId) && !state.cart.includes('LIFETIME_PASS')) {
      state.cart.push(courseId);
      saveState();
      updateBadges();
      renderCatalog();
      showToast(
        state.lang === 'ms' ? 'Kursus ditambah ke troli.' : 'Course added to your cart.'
      );
    }
  }

  function addLifetimeToCart() {
    if (state.hasLifetimePass) {
      openLearning();
      return;
    }
    state.cart = ['LIFETIME_PASS'];
    saveState();
    updateBadges();
    renderCatalog();
    showToast(
      state.lang === 'ms'
        ? 'Pas Akses Seumur Hidup RM399 ditambah ke troli!'
        : 'All-Access Lifetime Pass (RM399) added to cart!'
    );
  }

  function removeFromCart(item) {
    state.cart = state.cart.filter((i) => i !== item);
    saveState();
    updateBadges();
    renderCatalog();
    renderCart();
  }

  function openCart() {
    renderCart();
    document.getElementById('cartDrawer').hidden = false;
  }

  function renderCart() {
    const body = document.getElementById('cartBody');
    if (state.cart.length === 0) {
      body.innerHTML = `
        <p style="color:var(--ink-500);margin-bottom:1.2rem;">${t('cartEmpty')}</p>
        ${
          !state.hasLifetimePass
            ? `<button type="button" class="btn btn-coral btn-block" id="cartQuickLifetime">${t('heroCtaPrimary')}</button>`
            : ''
        }
      `;
      const qBtn = document.getElementById('cartQuickLifetime');
      if (qBtn) {
        qBtn.addEventListener('click', () => {
          addLifetimeToCart();
          renderCart();
        });
      }
      return;
    }

    let total = 0;
    const hasPass = state.cart.includes('LIFETIME_PASS');
    const itemsHtml = state.cart
      .map((item) => {
        if (item === 'LIFETIME_PASS') {
          total += LIFETIME_PRICE;
          return `
            <div class="cart-item" style="border-color:var(--plum-700);background:var(--plum-50);">
              <div class="cart-item-top">
                <div>
                  <strong>${t('planLifetimeName')} (All 8 Courses)</strong>
                  <div style="font-size:0.8rem;color:var(--teal-600);font-weight:700;">${t('planLifetimePer')}</div>
                </div>
                <div style="text-align:right;">
                  <strong>RM${LIFETIME_PRICE}</strong><br/>
                  <button type="button" class="remove-btn" data-remove-cart="LIFETIME_PASS">Remove</button>
                </div>
              </div>
            </div>
          `;
        }
        const c = COURSES.find((x) => x.id === item);
        if (!c) return '';
        total += c.priceRM;
        return `
          <div class="cart-item">
            <div class="cart-item-top">
              <div>
                <strong>${c.title[state.lang]}</strong>
                <div style="font-size:0.78rem;color:var(--ink-500);">${c.duration} · EN & BM</div>
              </div>
              <div style="text-align:right;">
                <strong>RM${c.priceRM}</strong><br/>
                <button type="button" class="remove-btn" data-remove-cart="${c.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    body.innerHTML = `
      ${itemsHtml}
      ${
        !hasPass
          ? `<div class="upsell-box">
              <div>${t('cartUpgradeHint')}</div>
              <button type="button" class="btn btn-sm btn-primary" style="margin-top:0.55rem;" id="switchToLifetimeBtn">
                ${state.lang === 'ms' ? 'Tukar ke Pas Seumur Hidup RM399' : 'Switch to RM399 Lifetime Pass'}
              </button>
            </div>`
          : ''
      }
      <div class="cart-total-row">
        <span>${t('cartTotal')}</span>
        <span>RM${total}</span>
      </div>
      <button type="button" class="btn btn-coral btn-block btn-lg" id="checkoutDemoBtn">
        ${t('cartCheckout')}
      </button>
    `;

    body.querySelectorAll('[data-remove-cart]').forEach((btn) => {
      btn.addEventListener('click', () => removeFromCart(btn.dataset.removeCart));
    });

    const swBtn = document.getElementById('switchToLifetimeBtn');
    if (swBtn) {
      swBtn.addEventListener('click', () => {
        addLifetimeToCart();
        renderCart();
      });
    }

    const checkoutBtn = document.getElementById('checkoutDemoBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (!state.user) {
          closeModal('cartDrawer');
          openAuthModal('signup');
          showToast(
            state.lang === 'ms'
              ? 'Sila log masuk dengan Gmail dahulu untuk melengkapkan pembelian.'
              : 'Please sign in or sign up with Gmail first to complete checkout.'
          );
          return;
        }
        if (state.cart.includes('LIFETIME_PASS')) {
          state.hasLifetimePass = true;
          state.enrolled = COURSES.map((c) => c.id);
        } else {
          state.cart.forEach((id) => {
            if (!state.enrolled.includes(id)) state.enrolled.push(id);
          });
        }
        state.cart = [];
        saveState();
        if (window.SCAuth) {
          window.SCAuth.syncAccountPurchases(state.enrolled, state.hasLifetimePass);
        }
        applyTranslations();
        closeModal('cartDrawer');
        showToast(
          state.lang === 'ms'
            ? 'Pembayaran berjaya! Membuka Studio Pelajar anda...'
            : 'Purchase unlocked! Opening your Learner Studio...'
        );
        window.location.href = 'dashboard.html';
      });
    }
  }

  // My Learning & Project Launchpad Drawer
  function openLearning() {
    renderLearning();
    document.getElementById('learningDrawer').hidden = false;
  }

  function renderLearning() {
    const body = document.getElementById('learningBody');
    const unlockedCourses = COURSES.filter((c) => isCourseUnlocked(c.id));

    if (unlockedCourses.length === 0) {
      body.innerHTML = `
        <p style="color:var(--ink-500);margin-bottom:1.2rem;">${t('learningEmpty')}</p>
        <button type="button" class="btn btn-coral btn-block" id="learningUnlockBtn">${t('heroCtaPrimary')}</button>
        <a href="dashboard.html" class="btn btn-outline btn-block" style="margin-top:0.65rem;text-align:center;">
          ${state.lang === 'ms' ? 'Buka Studio Pelajar Penuh →' : 'Open Full Learner Studio →'}
        </a>
      `;
      document.getElementById('learningUnlockBtn').addEventListener('click', () => {
        closeModal('learningDrawer');
        addLifetimeToCart();
        openCart();
      });
      return;
    }

    const listHtml = unlockedCourses
      .map((c) => {
        const doneCount = (state.completedLessons[c.id] || []).length;
        const pct = Math.round((doneCount / c.modules.length) * 100);
        return `
          <div class="learning-item">
            <div class="cart-item-top">
              <div>
                <strong>${c.title[state.lang]}</strong>
                <div style="font-size:0.78rem;color:var(--teal-600);font-weight:700;margin-top:0.2rem;">
                  ${t('cardBuildLabel')} ${c.projectDeliverable[state.lang]}
                </div>
              </div>
              <span class="pill-stage ${c.stage}">${getStageLabel(c.stage)}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;">
              <span>${t('learningProgress')}: ${pct}% (${doneCount}/${c.modules.length})</span>
              <button type="button" class="btn btn-sm btn-primary" data-resume-course="${c.id}">
                ${state.lang === 'ms' ? 'Buka Pelajaran' : 'Open Lessons'}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    const chk = state.launchChecklist;
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;flex-wrap:wrap;">
        ${
          state.hasLifetimePass
            ? `<span class="showcase-badge">${t('planLifetimeOwned')}</span>`
            : '<span></span>'
        }
        <a href="dashboard.html" class="btn btn-sm btn-coral">
          ${state.lang === 'ms' ? 'Buka Studio Penuh →' : 'Open Full Studio →'}
        </a>
      </div>
      ${listHtml}
      <div class="launchpad-box">
        <h4>${t('learningLaunchCheck')}</h4>
        <label class="check-row">
          <input type="checkbox" data-launch-key="learned" ${chk.learned ? 'checked' : ''} />
          <span>${state.lang === 'ms' ? '1. Belajar: Selesaikan modul teras dwibahasa' : '1. Learn: Complete core bilingual lessons'}</span>
        </label>
        <label class="check-row">
          <input type="checkbox" data-launch-key="built" ${chk.built ? 'checked' : ''} />
          <span>${state.lang === 'ms' ? '2. Bina: Siapkan projek AI / automasi / laman web' : '2. Build: Finish your working AI tool, site, or workflow'}</span>
        </label>
        <label class="check-row">
          <input type="checkbox" data-launch-key="deployed" ${chk.deployed ? 'checked' : ''} />
          <span>${state.lang === 'ms' ? '3. Terbit: Lancarkan prototaip di GitHub atau web' : '3. Ship: Publish live prototype on GitHub or the web'}</span>
        </label>
        <label class="check-row">
          <input type="checkbox" data-launch-key="pitched" ${chk.pitched ? 'checked' : ''} />
          <span>${state.lang === 'ms' ? '4. Lancar: Uji bersama pengguna pertama & sediakan pitch' : '4. Launch: Test with first users & prepare startup pitch'}</span>
        </label>
      </div>
    `;

    body.querySelectorAll('[data-resume-course]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.location.href = `dashboard.html#course/${btn.dataset.resumeCourse}`;
      });
    });

    body.querySelectorAll('[data-launch-key]').forEach((box) => {
      box.addEventListener('change', () => {
        state.launchChecklist[box.dataset.launchKey] = box.checked;
        saveState();
      });
    });
  }

  function syncAuthModalCopy() {
    const isSignup = authMode === 'signup';
    const tabIn = document.getElementById('authTabSignin');
    const tabUp = document.getElementById('authTabSignup');
    if (tabIn) tabIn.classList.toggle('active', !isSignup);
    if (tabUp) tabUp.classList.toggle('active', isSignup);

    const nameWrap = document.getElementById('authNameWrap');
    const nameInput = document.getElementById('authName');
    const starterWrap = document.getElementById('authStarterWrap');
    const starterSelect = document.getElementById('authStarterCourse');
    if (nameWrap) nameWrap.hidden = !isSignup;
    if (nameInput) nameInput.required = isSignup;
    if (starterWrap) starterWrap.hidden = !isSignup;
    if (starterSelect) {
      const currentVal = starterSelect.value;
      starterSelect.innerHTML = COURSES.map(
        (c) => `<option value="${c.id}">${c.title[state.lang]} (Module 1 Free)</option>`
      ).join('');
      if (currentVal) starterSelect.value = currentVal;
    }

    const titleEl = document.getElementById('authModalTitle');
    const subEl = document.getElementById('authModalSub');
    const submitEl = document.getElementById('authSubmitBtn');
    const promptEl = document.getElementById('authSwitchPrompt');
    const switchBtn = document.getElementById('authSwitchModeBtn');

    if (titleEl) titleEl.textContent = isSignup ? t('authTitleSignup') : t('authTitle');
    if (subEl) subEl.textContent = isSignup ? t('authSubSignup') : t('authSub');
    if (submitEl) submitEl.textContent = isSignup ? t('authSubmitSignup') : t('authSubmitSignin');
    if (promptEl) promptEl.textContent = isSignup ? t('authHaveAccount') : t('authNoAccount');
    if (switchBtn) switchBtn.textContent = isSignup ? t('login') : t('signup');
  }

  function openAuthModal(mode = 'signin') {
    authMode = mode;
    const errEl = document.getElementById('authErrorMsg');
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = '';
    }
    syncAuthModalCopy();

    // Render live Google button if Client ID is configured
    const gsiSlot = document.getElementById('googleGsiSlot');
    const gmailFallbackBtn = document.getElementById('gmailContinueToggle');
    if (window.SCAuth && gsiSlot) {
      const liveReady = window.SCAuth.initGoogleIdentity(gsiSlot, () => {
        window.location.href = 'dashboard.html';
      });
      if (gmailFallbackBtn) gmailFallbackBtn.hidden = liveReady;
    }

    // Show saved Gmail quick-pickers on Sign In
    const savedWrap = document.getElementById('savedGmailList');
    if (savedWrap && window.SCAuth) {
      const saved = window.SCAuth.getSavedGmailAccounts();
      if (mode === 'signin' && saved.length > 0) {
        savedWrap.hidden = false;
        savedWrap.innerHTML = saved
          .slice(0, 3)
          .map(
            (acc) => `
            <button type="button" class="saved-gmail-item" data-quick-gmail="${acc.email}">
              <div>
                <strong>${acc.name}</strong>
                <small>${acc.email}</small>
              </div>
              <span style="font-size:0.78rem;font-weight:800;color:var(--teal-600);">${state.lang === 'ms' ? 'Masuk →' : 'Continue →'}</span>
            </button>
          `
          )
          .join('');
        savedWrap.querySelectorAll('[data-quick-gmail]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const res = window.SCAuth.signIn({ email: btn.dataset.quickGmail, provider: 'gmail' });
            if (res.ok) window.location.href = 'dashboard.html';
          });
        });
      } else {
        savedWrap.hidden = true;
        savedWrap.innerHTML = '';
      }
    }

    document.getElementById('authModal').hidden = false;
  }

  function showAuthError(code) {
    const errEl = document.getElementById('authErrorMsg');
    if (!errEl) return;
    const msgs = {
      en: {
        invalid_email: 'Please enter a valid Gmail address (e.g. yourname@gmail.com).',
        gmail_required: 'Please use a Gmail address ending with @gmail.com.',
        weak_password: 'Password must be at least 6 characters.',
        not_found: 'Account not found. Switch to Sign up to create your account.',
        wrong_password: 'Incorrect password. Please try again.',
      },
      ms: {
        invalid_email: 'Sila masukkan alamat Gmail yang sah (cth. nama@gmail.com).',
        gmail_required: 'Sila gunakan alamat Gmail yang berakhir dengan @gmail.com.',
        weak_password: 'Kata laluan mestilah sekurang-kurangnya 6 aksara.',
        not_found: 'Akaun tidak ditemui. Tukar ke Daftar untuk mencipta akaun anda.',
        wrong_password: 'Kata laluan tidak tepat. Sila cuba lagi.',
      },
    };
    errEl.textContent = (msgs[state.lang] && msgs[state.lang][code]) || msgs.en.invalid_email;
    errEl.hidden = false;
  }

  function handleSignOut() {
    if (window.SCAuth) window.SCAuth.signOut();
    state.user = null;
    saveState();
    applyTranslations();
    showToast(state.lang === 'ms' ? 'Anda telah log keluar.' : 'You have signed out.');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  // Wire Up Events
  function initEvents() {
    // Announcement close
    document.getElementById('closeAnnounce').addEventListener('click', () => {
      document.getElementById('announceBar').style.display = 'none';
    });

    // Mobile menu
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      const nav = document.getElementById('mobileNav');
      nav.hidden = !nav.hidden;
    });

    // Language switch
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyTranslations();
        showToast(
          state.lang === 'ms'
            ? 'Bahasa ditukar ke Bahasa Malaysia'
            : 'Language switched to English'
        );
      });
    });

    // Hero interactive stage tabs
    document.querySelectorAll('.stage-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.heroStage = tab.dataset.heroStage;
        renderHeroPreview();
      });
    });

    // Global Search (desktop + mobile sync)
    const searchInput = document.getElementById('globalSearch');
    const mobileSearchInput = document.getElementById('mobileSearchInput');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (mobileSearchInput) mobileSearchInput.value = state.search;
      renderCatalog();
    });
    if (mobileSearchInput) {
      mobileSearchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        searchInput.value = state.search;
        renderCatalog();
      });
      mobileSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          document.getElementById('mobileNav').hidden = true;
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    // Close mobile nav automatically when tapping any nav link inside it
    document.querySelectorAll('#mobileNav a').forEach((link) => {
      link.addEventListener('click', () => {
        document.getElementById('mobileNav').hidden = true;
      });
    });

    // Track Pills
    document.querySelectorAll('.track-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.track = pill.dataset.track;
        syncTrackTabs();
        renderCatalog();
      });
    });

    // Footer Quick Track links
    document.querySelectorAll('[data-quick-track]').forEach((link) => {
      link.addEventListener('click', () => {
        state.track = link.dataset.quickTrack;
        syncTrackTabs();
        renderCatalog();
      });
    });

    // Secondary Filter dropdowns
    document.getElementById('stageFilter').addEventListener('change', (e) => {
      state.stage = e.target.value;
      renderCatalog();
    });
    document.getElementById('levelFilter').addEventListener('change', (e) => {
      state.level = e.target.value;
      renderCatalog();
    });
    document.getElementById('originFilter').addEventListener('change', (e) => {
      state.origin = e.target.value;
      renderCatalog();
    });

    // Reset filters
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      state.track = 'all';
      state.stage = 'all';
      state.level = 'all';
      state.origin = 'all';
      state.search = '';
      searchInput.value = '';
      document.getElementById('stageFilter').value = 'all';
      document.getElementById('levelFilter').value = 'all';
      document.getElementById('originFilter').value = 'all';
      syncTrackTabs();
      renderCatalog();
    });

    // Event delegation on Course Grid
    document.getElementById('courseGrid').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-course]');
      if (openBtn) {
        openCourseModal(openBtn.dataset.openCourse);
        return;
      }
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }
      const cartBtn = e.target.closest('[data-open-cart]');
      if (cartBtn) {
        openCart();
      }
    });

    // Lifetime Pass CTAs
    ['heroLifetimeBtn', 'pricingLifetimeBtn'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => {
        if (state.hasLifetimePass) {
          openLearning();
        } else {
          addLifetimeToCart();
          openCart();
        }
      });
    });

    // Drawers & Modals triggers
    document.getElementById('openCartBtn').addEventListener('click', openCart);
    document.getElementById('openLearningBtn').addEventListener('click', () => {
      if (state.user) {
        window.location.href = 'dashboard.html';
      } else {
        openAuthModal('signin');
      }
    });
    document.getElementById('openSignInBtn').addEventListener('click', () => openAuthModal('signin'));
    document.getElementById('openSignUpBtn').addEventListener('click', () => openAuthModal('signup'));
    document.getElementById('signOutNavBtn').addEventListener('click', handleSignOut);

    // Mobile auth triggers
    document.getElementById('mobileSignInBtn').addEventListener('click', () => {
      document.getElementById('mobileNav').hidden = true;
      openAuthModal('signin');
    });
    document.getElementById('mobileSignUpBtn').addEventListener('click', () => {
      document.getElementById('mobileNav').hidden = true;
      openAuthModal('signup');
    });
    document.getElementById('mobileSignOutBtn').addEventListener('click', () => {
      document.getElementById('mobileNav').hidden = true;
      handleSignOut();
    });

    // Auth modal tabs & Gmail button
    document.querySelectorAll('[data-auth-mode]').forEach((tab) => {
      tab.addEventListener('click', () => openAuthModal(tab.dataset.authMode));
    });
    document.getElementById('authSwitchModeBtn').addEventListener('click', () => {
      openAuthModal(authMode === 'signin' ? 'signup' : 'signin');
    });
    document.getElementById('gmailContinueToggle').addEventListener('click', () => {
      const emailField = document.getElementById('authEmail');
      emailField.focus();
      if (!emailField.value) {
        emailField.placeholder = 'yourname@gmail.com';
      }
    });

    // Close modals/drawers
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop, .drawer-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Platform CTA opens Gmail sign up for 1 free starter module
    const platformCta = document.getElementById('platformStartFreeBtn');
    if (platformCta) {
      platformCta.addEventListener('click', () => {
        if (state.user) window.location.href = 'dashboard.html';
        else openAuthModal('signup');
      });
    }

    // Gmail Sign In / Sign Up Form -> Enter Dashboard immediately after login
    document.getElementById('authForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('authName').value.trim();
      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPassword').value;
      const starterCourseEl = document.getElementById('authStarterCourse');
      const starterCourseId = starterCourseEl ? starterCourseEl.value : COURSES[0].id;

      const res =
        authMode === 'signup'
          ? window.SCAuth.signUp({ name, email, password, starterCourseId })
          : window.SCAuth.signIn({ email, password });

      if (!res.ok) {
        showAuthError(res.error);
        return;
      }

      state = loadState();
      closeModal('authModal');
      window.location.href = 'dashboard.html';
    });

    // Escape key closes active modal/drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['courseModal', 'cartDrawer', 'learningDrawer', 'authModal'].forEach(
          closeModal
        );
      }
    });
  }

  // Boot
  initEvents();
  applyTranslations();
})();
