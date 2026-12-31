// SCTechLabs — Learner Studio & Course Player Engine
// Bilingual (EN & BM), 100% original workspace with full dashboard & player parity.

(function () {
  const COURSES = window.SC_COURSES || [];
  const PILOT_KEY = 'sctechlabs_state_v1';
  const STUDIO_KEY = 'sctechlabs_studio_v1';

  // Bilingual Studio UI Dictionary
  const DICT = {
    en: {
      studioSub: 'Learner Studio',
      railWorkspace: 'WORKSPACE',
      railDiscover: 'DISCOVER',
      tabAllCourses: 'All Courses',
      tabLists: 'Collections',
      tabWishlist: 'Saved Later',
      tabCertifications: 'Credentials',
      tabArchived: 'Archived',
      tabTools: 'Habit Studio',
      railCatalog: 'Explore Catalog',
      railLanguage: 'Language',
      railBackHome: '← Back to SCTechLabs Home',
      btnPlanStudy: 'Schedule Study Time',
      btnBrowseMore: '+ Add Courses',
      greetingMorning: 'Good morning',
      greetingAfternoon: 'Good afternoon',
      greetingEvening: 'Good evening',
      rhythmTitle: 'Weekly Study Rhythm',
      rhythmSub: 'Hit your weekly minute target to grow your learning streak.',
      streakWeeks: '{n} wk streak',
      minutesGoal: '{done} / {goal} course min',
      visitStatus: '{done}/1 visit this week',
      logQuickMin: '+5 min quick log',
      habitTitle: 'Build a steady study habit',
      habitDesc: 'Block 30 minutes twice a week and export reminders straight to your calendar.',
      habitCta: 'Set study schedule',
      habitDismiss: 'Dismiss',
      habitNextPrefix: 'Next study block:',
      resumeKicker: 'PICK UP WHERE YOU LEFT OFF',
      resumeBtn: 'Resume Studio →',
      filterAllTracks: 'All Tracks',
      filterAllProgress: 'All Progress',
      filterNotStarted: 'Not Started',
      filterInProgress: 'In Progress',
      filterCompleted: 'Completed',
      filterAllInstructors: 'All Instructors',
      sortRecent: 'Recently Accessed',
      sortProgress: 'Highest Progress',
      sortTitle: 'Title A–Z',
      sortRating: 'Highest Rated',
      searchCoursesPlaceholder: 'Search my courses...',
      showingCourses: '{n} courses in your studio',
      startCourse: 'Start Studio →',
      continueCourse: 'Continue →',
      completeLabel: '{pct}% complete',
      leaveRating: 'Rate course',
      yourRating: 'Rated {n}★',
      menuAddList: 'Add to Collection',
      menuWishlistAdd: 'Save to Wishlist',
      menuWishlistRemove: 'Remove from Wishlist',
      menuArchive: 'Archive Course',
      menuRestore: 'Restore to Active',
      menuShare: 'Share Course',
      playerBack: 'Studio',
      shareCourse: 'Share',
      syllabusLabel: 'COURSE ROADMAP',
      filterLessonsPlaceholder: 'Filter lessons...',
      btnTranscript: 'Transcript',
      btnQuickNote: '+ Note',
      transcriptHeading: 'Bilingual Lesson Transcript',
      ptabOverview: 'Overview',
      ptabNotes: 'Lesson Notes',
      ptabAnnouncements: 'Updates',
      ptabReviews: 'Reviews',
      ptabTools: 'Habit & Launchpad',
      ptabSearch: 'Search',
      ratingEyebrow: 'YOUR FEEDBACK',
      saveRating: 'Save Rating & Review',
      listsEyebrow: 'ORGANIZE LEARNING',
      listsModalHeading: 'Add to Collection',
      createBtn: 'Create',
      schedEyebrow: 'LEARNING HABIT BUILDER',
      schedHeading: 'Schedule Your Study Rhythm',
      schedDesc: 'Learners who block 30 minutes twice a week are 3× more likely to ship their capstone project.',
      schedTitleLabel: 'Reminder Label',
      schedCourseLabel: 'Focus Course',
      schedTimeLabel: 'Preferred Time',
      schedDurationLabel: 'Session Duration',
      schedDaysLabel: 'Repeat Days',
      schedSaveBtn: 'Save Study Schedule',
      schedIcsBtn: 'Download Calendar (.ics)',
      shareEyebrow: 'SHARE THIS TRACK',
      copyLink: 'Copy',
      markComplete: 'Mark Complete',
      completedBtn: 'Completed ✓',
      showMore: 'Show full details ↓',
      showLess: 'Show less ↑',
      byTheNumbers: 'Course Snapshot',
      instructorTitle: 'Course Mentor',
      whatYouLearn: 'What you’ll build & learn',
      ifYouSkip: 'What happens if you skip this',
      afterCourse: 'What changes after this course',
      prerequisites: 'Requirements & prerequisites',
      whoFor: 'Who this course is for',
      emptyCoursesTitle: 'No matching courses found',
      emptyCoursesDesc: 'Try adjusting your filters or explore more practical AI tracks in the catalog.',
      newCollectionPlaceholder: 'Create a collection (e.g. Weekend AI Builds)...',
      createCollectionBtn: '+ New Collection',
      authSignIn: 'Sign in',
      authSignUp: 'Sign up',
      authSignOut: 'Sign out',
      gateEyebrow: 'LEARNER STUDIO ACCESS',
      gateTitleSignin: 'Sign in with Gmail to enter your dashboard',
      gateTitleSignup: 'Sign up with Gmail — Unlock 1 Free Starter Module',
      gateDescSignin: 'Sign in with your Gmail account (@gmail.com) to access your unlocked modules, notes, and study rhythm.',
      gateDescSignup: 'Create your account with Gmail (@gmail.com) to try 1 respective starter module free. Upgrade anytime with one-time pricing.',
      gateGmailBtn: 'Continue with Gmail',
      gateNameLabel: 'Full Name',
      gateStarterLabel: 'Choose Your 1 Free Starter Module',
      gateGmailLabel: 'Gmail Address (@gmail.com only)',
      gatePassLabel: 'Password',
      gateSubmitSignin: 'Sign in & Enter Dashboard',
      gateSubmitSignup: 'Sign up & Unlock 1 Starter Module',
      railUpgradeLabel: '★ Lifetime Pass — RM299',
      railPersonal: 'PERSONAL & BILLING',
      tabMessages: 'Messages',
      tabAccount: 'Account & Billing',
      tabAccountShort: 'Account',
      quickCoursesLabel: 'Quick Jump',
      notifEyebrow: 'ACTIVITY FEED',
      notifTitle: 'Notifications',
      markAllRead: 'Mark all read',
    },
    ms: {
      studioSub: 'Studio Pelajar',
      railWorkspace: 'RUANG KERJA',
      railDiscover: 'TEROKA',
      tabAllCourses: 'Semua Kursus',
      tabLists: 'Koleksi Saya',
      tabWishlist: 'Disimpan',
      tabCertifications: 'Sijil & Projek',
      tabArchived: 'Diarkibkan',
      tabTools: 'Studio Tabiat',
      railCatalog: 'Teroka Katalog',
      railLanguage: 'Bahasa',
      railBackHome: '← Kembali ke Utama SCTechLabs',
      btnPlanStudy: 'Jadual Masa Belajar',
      btnBrowseMore: '+ Tambah Kursus',
      greetingMorning: 'Selamat pagi',
      greetingAfternoon: 'Selamat tengah hari',
      greetingEvening: 'Selamat petang',
      rhythmTitle: 'Rentak Belajar Mingguan',
      rhythmSub: 'Capai sasaran minit mingguan untuk mengekalkan momentum belajar anda.',
      streakWeeks: 'Rekod {n} minggu',
      minutesGoal: '{done} / {goal} minit kursus',
      visitStatus: '{done}/1 lawatan minggu ini',
      logQuickMin: '+5 min log pantas',
      habitTitle: 'Bina tabiat belajar konsisten',
      habitDesc: 'Tetapkan 30 minit dua kali seminggu dan eksport peringatan terus ke kalendar anda.',
      habitCta: 'Tetapkan jadual belajar',
      habitDismiss: 'Tutup',
      habitNextPrefix: 'Sesi seterusnya:',
      resumeKicker: 'SAMBUNG DI MANA ANDA BERHENTI',
      resumeBtn: 'Sambung Studio →',
      filterAllTracks: 'Semua Trek',
      filterAllProgress: 'Semua Kemajuan',
      filterNotStarted: 'Belum Mula',
      filterInProgress: 'Sedang Belajar',
      filterCompleted: 'Selesai',
      filterAllInstructors: 'Semua Pengajar',
      sortRecent: 'Baru Diakses',
      sortProgress: 'Kemajuan Tertinggi',
      sortTitle: 'Tajuk A–Z',
      sortRating: 'Penilaian Tertinggi',
      searchCoursesPlaceholder: 'Cari kursus saya...',
      showingCourses: '{n} kursus dalam studio anda',
      startCourse: 'Mula Studio →',
      continueCourse: 'Teruskan →',
      completeLabel: '{pct}% selesai',
      leaveRating: 'Nilai kursus',
      yourRating: 'Dinilai {n}★',
      menuAddList: 'Tambah ke Koleksi',
      menuWishlistAdd: 'Simpan ke Senarai Hajat',
      menuWishlistRemove: 'Buang dari Disimpan',
      menuArchive: 'Arkibkan Kursus',
      menuRestore: 'Pulihkan ke Aktif',
      menuShare: 'Kongsi Kursus',
      playerBack: 'Studio',
      shareCourse: 'Kongsi',
      syllabusLabel: 'PELAN KURSUS',
      filterLessonsPlaceholder: 'Tapis pelajaran...',
      btnTranscript: 'Transkrip',
      btnQuickNote: '+ Nota',
      transcriptHeading: 'Transkrip Pelajaran Dwibahasa',
      ptabOverview: 'Ringkasan',
      ptabNotes: 'Nota Pelajaran',
      ptabAnnouncements: 'Pengumuman',
      ptabReviews: 'Ulasan',
      ptabTools: 'Tabiat & Pelancar',
      ptabSearch: 'Cari',
      ratingEyebrow: 'MAKLUM BALAS ANDA',
      saveRating: 'Simpan Penilaian & Ulasan',
      listsEyebrow: 'SUSUN PEMBELAJARAN',
      listsModalHeading: 'Tambah ke Koleksi',
      createBtn: 'Cipta',
      schedEyebrow: 'PEMBINA TABIAT BELAJAR',
      schedHeading: 'Jadualkan Rentak Belajar Anda',
      schedDesc: 'Pelajar yang menjadualkan 30 minit dua kali seminggu 3× lebih berjaya menyiapkan projek akhir.',
      schedTitleLabel: 'Label Peringatan',
      schedCourseLabel: 'Kursus Fokus',
      schedTimeLabel: 'Masa Pilihan',
      schedDurationLabel: 'Tempoh Sesi',
      schedDaysLabel: 'Hari Ulangan',
      schedSaveBtn: 'Simpan Jadual Belajar',
      schedIcsBtn: 'Muat Turun Kalendar (.ics)',
      shareEyebrow: 'KONGSI TREK INI',
      copyLink: 'Salin',
      markComplete: 'Tanda Selesai',
      completedBtn: 'Selesai ✓',
      showMore: 'Lihat butiran penuh ↓',
      showLess: 'Ringkaskan ↑',
      byTheNumbers: 'Ringkasan Kursus',
      instructorTitle: 'Mentor Kursus',
      whatYouLearn: 'Apa yang akan anda bina & pelajari',
      ifYouSkip: 'Apa berlaku jika anda langkau ini',
      afterCourse: 'Perubahan selepas kursus ini',
      prerequisites: 'Keperluan & prasyarat',
      whoFor: 'Untuk siapa kursus ini',
      emptyCoursesTitle: 'Tiada kursus sepadan ditemui',
      emptyCoursesDesc: 'Cuba ubah penapis anda atau teroka lebih banyak trek AI praktikal dalam katalog.',
      newCollectionPlaceholder: 'Cipta koleksi baharu (cth. Projek Hujung Minggu)...',
      createCollectionBtn: '+ Koleksi Baharu',
      authSignIn: 'Log masuk',
      authSignUp: 'Daftar',
      authSignOut: 'Log keluar',
      gateEyebrow: 'AKSES STUDIO PELAJAR',
      gateTitleSignin: 'Log masuk dengan Gmail untuk masuk ke papan pemuka',
      gateTitleSignup: 'Daftar dengan Gmail — Buka 1 Modul Permulaan Percuma',
      gateDescSignin: 'Log masuk dengan akaun Gmail (@gmail.com) anda untuk mengakses modul, nota, dan rentak belajar anda.',
      gateDescSignup: 'Cipta akaun Gmail (@gmail.com) anda untuk mencuba 1 modul permulaan percuma. Naik taraf bila-bila masa dengan bayaran sekali.',
      gateGmailBtn: 'Teruskan dengan Gmail',
      gateNameLabel: 'Nama Penuh',
      gateStarterLabel: 'Pilih 1 Modul Permulaan Percuma Anda',
      gateGmailLabel: 'Alamat Gmail (@gmail.com sahaja)',
      gatePassLabel: 'Kata Laluan',
      gateSubmitSignin: 'Log Masuk & Buka Papan Pemuka',
      gateSubmitSignup: 'Daftar & Buka 1 Modul Permulaan',
      railUpgradeLabel: '★ Pas Seumur Hidup — RM299',
      railPersonal: 'AKAUN & BIL',
      tabMessages: 'Mesej',
      tabAccount: 'Akaun & Pembayaran',
      tabAccountShort: 'Akaun',
      quickCoursesLabel: 'Akses Pantas',
      notifEyebrow: 'AKTIVITI TERKINI',
      notifTitle: 'Notifikasi',
      markAllRead: 'Tandakan semua dibaca',
    },
  };

  // Load shared pilot state from index.html + rich studio state
  function loadPilotState() {
    try {
      const saved = JSON.parse(localStorage.getItem(PILOT_KEY) || '{}');
      return {
        lang: saved.lang || 'en',
        enrolled: Array.isArray(saved.enrolled) ? saved.enrolled : [],
        hasLifetimePass: Boolean(saved.hasLifetimePass),
        starterCourseId: saved.starterCourseId || (COURSES[0] ? COURSES[0].id : 'genai-work-toolkit'),
        starterModuleId: saved.starterModuleId || 'm1',
        completedLessons: saved.completedLessons || {},
        launchChecklist: saved.launchChecklist || {
          learned: false,
          built: false,
          deployed: false,
          pitched: false,
        },
        user: saved.user || null,
        cart: Array.isArray(saved.cart) ? saved.cart : [],
      };
    } catch {
      return {
        lang: 'en',
        enrolled: [],
        hasLifetimePass: false,
        starterCourseId: COURSES[0] ? COURSES[0].id : 'genai-work-toolkit',
        starterModuleId: 'm1',
        completedLessons: {},
        launchChecklist: { learned: false, built: false, deployed: false, pitched: false },
        user: null,
        cart: [],
      };
    }
  }

  function loadStudioState() {
    const todayIdx = (new Date().getDay() + 6) % 7; // 0 = Mon .. 6 = Sun
    const defaults = {
      activeTab: 'courses',
      filterTrack: 'all',
      filterProgress: 'all',
      filterInstructor: 'all',
      sortBy: 'recent',
      searchQuery: '',
      dismissedHabitCard: false,
      streakWeeks: 1,
      weeklyMinutes: 14,
      weeklyGoal: 30,
      weeklyVisits: 1,
      activeDays: [todayIdx],
      lastAccessed: {
        'genai-work-toolkit': Date.now() - 1000 * 60 * 15,
        'build-websites-ai-github': Date.now() - 1000 * 60 * 120,
      },
      wishlist: ['agentic-workflows-knowledge'],
      archived: [],
      lists: [
        {
          id: 'list-weekend',
          name: 'Weekend AI Launch Sprint',
          courseIds: ['genai-work-toolkit', 'build-websites-ai-github'],
        },
      ],
      reminders: [
        {
          id: 'rem-1',
          title: 'Evening AI Build Sprint',
          courseId: 'genai-work-toolkit',
          days: ['Tue', 'Thu', 'Sat'],
          time: '20:30',
          duration: 30,
        },
      ],
      ratings: {}, // { courseId: { stars, comment, date } }
      notes: {
        'genai-work-toolkit': [
          {
            id: 'note-seed-1',
            lessonId: 'm1',
            timestampSec: 94,
            tag: 'Prompt',
            text: 'Use Context + Role + Output + Constraints (C.R.O.C) for every formal BM/EN stakeholder report.',
            createdAt: 'Today',
          },
        ],
      },
      overviewExpanded: false,
      accountSubTab: 'settings',
      activeThreadId: 'th-faculty',
      credits: 0,
      redeemedCodes: [],
      prefs: { studyReminders: true, courseUpdates: true },
      paymentMethods: [
        { id: 'pm-fpx', type: 'FPX Online Banking', label: 'Maybank2u / CIMB Clicks (FPX)', isDefault: true },
        { id: 'pm-tng', type: 'eWallet', label: 'Touch ’n Go eWallet', isDefault: false },
      ],
      purchases: [],
      notifications: [
        {
          id: 'n-welcome',
          unread: true,
          time: 'Just now',
          title: { en: '1 Free Starter Module Ready', ms: '1 Modul Permulaan Percuma Sedia' },
          body: {
            en: 'Your Gmail starter module is unlocked in the Learner Studio. Open Module 1 to begin!',
            ms: 'Modul permulaan Gmail anda telah dibuka di Studio Pelajar. Buka Modul 1 untuk bermula!',
          },
          targetTab: 'courses',
        },
        {
          id: 'n-rhythm',
          unread: true,
          time: 'Today',
          title: { en: 'Set Your Weekly Study Rhythm', ms: 'Tetapkan Rentak Belajar Mingguan' },
          body: {
            en: 'Block 30 minutes twice a week in Habit Studio and export an .ics calendar reminder.',
            ms: 'Tetapkan 30 minit dua kali seminggu di Studio Tabiat dan eksport peringatan kalendar .ics.',
          },
          targetTab: 'tools',
        },
        {
          id: 'n-promo',
          unread: false,
          time: '2 days ago',
          title: { en: 'RM299 All-Access Lifetime Pass Available', ms: 'Pas Seumur Hidup RM299 Kini Tersedia' },
          body: {
            en: 'Pay once to unlock all 8 bilingual courses and every future update with zero monthly fees.',
            ms: 'Bayar sekali untuk membuka kesemua 8 kursus dwibahasa tanpa yuran bulanan.',
          },
          targetTab: 'account',
        },
      ],
      messages: [
        {
          id: 'th-faculty',
          sender: 'SCTechLabs AI & Venture Faculty',
          role: { en: 'Curriculum Mentor Team', ms: 'Pasukan Mentor Kurikulum' },
          unread: true,
          items: [
            {
              from: 'incoming',
              time: 'Today · 09:15',
              text: {
                en: 'Welcome to SCTechLabs Learner Studio! Start with your unlocked Module 1, bookmark key prompts in Lesson Notes, and reply here anytime you have a question about a lab.',
                ms: 'Selamat datang ke Studio Pelajar SCTechLabs! Mulakan dengan Modul 1 anda, simpan prompt penting dalam Nota Pelajaran, dan balas di sini jika ada soalan.',
              },
            },
          ],
        },
        {
          id: 'th-support',
          sender: 'SCTechLabs Learner Support',
          role: { en: 'Billing & Technical Desk', ms: 'Meja Bil & Teknikal' },
          unread: false,
          items: [
            {
              from: 'incoming',
              time: 'Yesterday',
              text: {
                en: 'Need help with one-time course purchases, FPX payments, or redeeming a voucher code (try WELCOME20)? Send us a message here.',
                ms: 'Perlukan bantuan dengan bayaran sekali kursus, FPX, atau menebus baucar (cuba WELCOME20)? Hantar mesej kepada kami di sini.',
              },
            },
          ],
        },
      ],
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STUDIO_KEY) || 'null');
      if (!saved) return defaults;
      const merged = { ...defaults, ...saved };
      if (!merged.activeDays.includes(todayIdx)) {
        merged.activeDays.push(todayIdx);
      }
      return merged;
    } catch {
      return defaults;
    }
  }

  let pilot = loadPilotState();
  let studio = loadStudioState();
  let gateMode = 'signin';

  // Ensure new Gmail user has their 1 respective starter module configured (NOT Lifetime Pass!)
  function ensureStarterModuleAssigned() {
    if (!pilot.starterCourseId && COURSES[0]) {
      pilot.starterCourseId = COURSES[0].id;
    }
    const starterCourse = getCourseById(pilot.starterCourseId) || COURSES[0];
    if (starterCourse && !pilot.starterModuleId) {
      const flat = getFlatLessons(starterCourse);
      pilot.starterModuleId = flat[0] ? flat[0].id : 'm1';
    }
    saveAll();
  }

  function isCourseFullyUnlocked(courseId) {
    return pilot.hasLifetimePass || pilot.enrolled.includes(courseId);
  }

  function isLessonUnlocked(courseId, lessonId) {
    if (isCourseFullyUnlocked(courseId)) return true;
    return courseId === pilot.starterCourseId && lessonId === pilot.starterModuleId;
  }

  function unlockSingleCourse(courseId) {
    if (!pilot.enrolled.includes(courseId)) {
      pilot.enrolled.push(courseId);
    }
    saveAll();
    if (window.SCAuth) {
      window.SCAuth.syncAccountPurchases(pilot.enrolled, pilot.hasLifetimePass);
    }
    const c = getCourseById(courseId);
    if (c) {
      studio.purchases.unshift({
        id: `INV-${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }),
        item: c.title.en,
        amount: `RM${c.priceRM}`,
        method: (studio.paymentMethods.find((p) => p.isDefault) || { type: 'FPX Online Banking' }).type,
        status: 'Paid · One-Time',
      });
      studio.notifications.unshift({
        id: `n-buy-${Date.now()}`,
        unread: true,
        time: 'Just now',
        title: { en: `Course Unlocked: ${c.title.en}`, ms: `Kursus Dibuka: ${c.title.ms}` },
        body: {
          en: `One-time payment (RM${c.priceRM}) confirmed. Receipt saved in Purchase History.`,
          ms: `Bayaran sekali (RM${c.priceRM}) disahkan. Resit disimpan dalam Sejarah Pembelian.`,
        },
        targetTab: 'account',
      });
      saveAll();
    }
    showToast(
      pilot.lang === 'ms'
        ? `Akses penuh dibuka untuk "${c ? c.title.ms : ''}" (RM${c ? c.priceRM : ''})!`
        : `Full course unlocked: "${c ? c.title.en : ''}" (RM${c ? c.priceRM : ''} one-time)!`
    );
    if (player.courseId) renderPlayerView();
    else renderAllDashboard();
  }

  function unlockLifetimePass() {
    pilot.hasLifetimePass = true;
    pilot.enrolled = COURSES.map((c) => c.id);
    studio.purchases.unshift({
      id: `INV-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }),
      item: 'SCTechLabs All-Access Lifetime Pass (All 8 Courses)',
      amount: 'RM299',
      method: (studio.paymentMethods.find((p) => p.isDefault) || { type: 'FPX Online Banking' }).type,
      status: 'Paid · Lifetime',
    });
    studio.notifications.unshift({
      id: `n-life-${Date.now()}`,
      unread: true,
      time: 'Just now',
      title: { en: 'RM299 All-Access Lifetime Pass Active!', ms: 'Pas Seumur Hidup RM299 Kini Aktif!' },
      body: {
        en: 'All 8 bilingual courses and future curriculum releases are now unlocked forever.',
        ms: 'Kesemua 8 kursus dwibahasa dan kemas kini masa hadapan kini dibuka selamanya.',
      },
      targetTab: 'courses',
    });
    saveAll();
    if (window.SCAuth) {
      window.SCAuth.syncAccountPurchases(pilot.enrolled, true);
    }
    showToast(
      pilot.lang === 'ms'
        ? 'Pas Seumur Hidup RM299 diaktifkan! Semua 8 kursus kini dibuka.'
        : 'RM299 All-Access Lifetime Pass activated! All 8 courses are now unlocked.'
    );
    if (player.courseId) renderPlayerView();
    else renderAllDashboard();
  }

  function saveAll() {
    try {
      const existingPilot = JSON.parse(localStorage.getItem(PILOT_KEY) || '{}');
      localStorage.setItem(PILOT_KEY, JSON.stringify({ ...existingPilot, ...pilot }));
      localStorage.setItem(STUDIO_KEY, JSON.stringify(studio));
    } catch {
      // Ignore quota errors
    }
  }

  function t(key, vars = {}) {
    let str = (DICT[pilot.lang] && DICT[pilot.lang][key]) || DICT.en[key] || key;
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, vars[k]);
    });
    return str;
  }

  function showToast(msg) {
    const stack = document.getElementById('studioToastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  // Helpers for course lessons & completion
  function getCourseById(id) {
    return COURSES.find((c) => c.id === id);
  }

  function getFlatLessons(course) {
    const details = window.getCourseStudioData(course);
    const flat = [];
    details.sections.forEach((sec) => {
      sec.lessons.forEach((les) => {
        flat.push({ ...les, sectionId: sec.id, sectionTitle: sec.title });
      });
    });
    return flat;
  }

  function getCourseProgress(course) {
    const lessons = getFlatLessons(course);
    const doneIds = pilot.completedLessons[course.id] || [];
    const doneCount = lessons.filter((l) => doneIds.includes(l.id)).length;
    const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
    return { doneCount, totalCount: lessons.length, pct, lessons };
  }

  function getOwnedCourses() {
    if (pilot.hasLifetimePass) return COURSES;
    const ids = new Set(pilot.enrolled);
    if (pilot.starterCourseId) ids.add(pilot.starterCourseId);
    return COURSES.filter((c) => ids.has(c.id));
  }

  function getStageLabel(stage) {
    if (stage === 'learn') return pilot.lang === 'ms' ? 'Belajar' : 'Learn';
    if (stage === 'build') return pilot.lang === 'ms' ? 'Bina' : 'Build';
    return pilot.lang === 'ms' ? 'Lancar' : 'Launch';
  }

  function getTrackLabel(track) {
    const map = {
      genai: { en: 'Generative AI at Work', ms: 'AI Generatif di Tempat Kerja' },
      building: { en: 'Building with AI', ms: 'Membina dengan AI' },
      automation: { en: 'Automation & AI Agents', ms: 'Automasi & Ejen AI' },
      startup: { en: 'Startup Creation', ms: 'Penciptaan Startup' },
    };
    return (map[track] && map[track][pilot.lang]) || track;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  // =====================================================================
  // ACTIVE PLAYER STATE
  // =====================================================================
  const player = {
    courseId: null,
    lessonId: null,
    isPlaying: false,
    currentSec: 0,
    totalSec: 720,
    speed: 1,
    captionLang: pilot.lang,
    activeTab: 'overview',
    collapsedSections: {},
    notesFilter: 'lesson',
    searchQuery: '',
    timerHandle: null,
    accumulatedSec: 0,
  };

  let modalTargetCourseId = null;
  let pendingStarValue = 0;

  // =====================================================================
  // LANGUAGE & STATIC TEXT APPLICATION
  // =====================================================================
  function applyStaticI18n() {
    document.documentElement.lang = pilot.lang === 'ms' ? 'ms' : 'en';
    document.querySelectorAll('[data-d-i18n]').forEach((el) => {
      const key = el.getAttribute('data-d-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-d-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-d-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === pilot.lang);
    });
  }

  // =====================================================================
  // VIEW 1: DASHBOARD RENDERING
  // =====================================================================
  function renderProfileAndRailCounts() {
    const name = (pilot.user && pilot.user.name) || 'Pilot Builder';
    const initials = name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
    document.getElementById('profileInitials').textContent = initials || 'SC';
    document.getElementById('profileName').textContent = name;
    document.getElementById('profileTier').textContent = pilot.hasLifetimePass
      ? pilot.lang === 'ms'
        ? 'Pas Seumur Hidup · Aktif'
        : 'Lifetime Pass · Active'
      : pilot.enrolled.length > 0
      ? pilot.lang === 'ms'
        ? `${pilot.enrolled.length} Kursus Dibayar`
        : `${pilot.enrolled.length} Course(s) Unlocked`
      : pilot.lang === 'ms'
      ? 'Akses Permulaan · 1 Modul'
      : 'Starter Access · 1 Module';

    const upgBtn = document.getElementById('railUpgradeLifetimeBtn');
    if (upgBtn) upgBtn.hidden = pilot.hasLifetimePass;

    const hour = new Date().getHours();
    const greetKey =
      hour < 12 ? 'greetingMorning' : hour < 18 ? 'greetingAfternoon' : 'greetingEvening';
    const firstName = name.split(' ')[0];
    document.getElementById('studioGreeting').textContent = `${t(greetKey)}, ${firstName}`;

    const dateStr = new Date().toLocaleDateString(pilot.lang === 'ms' ? 'ms-MY' : 'en-MY', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    document.getElementById('studioDateKicker').textContent = `SCTECHLABS LEARNER STUDIO · ${dateStr.toUpperCase()}`;

    const mobAv = document.getElementById('mobileAvatarInitials');
    if (mobAv) mobAv.textContent = initials || 'SC';

    const owned = getOwnedCourses();
    const activeOwned = owned.filter((c) => !studio.archived.includes(c.id));
    const certsCount = owned.filter((c) => getCourseProgress(c).pct === 100).length;

    document.getElementById('countAllCourses').textContent = activeOwned.length;
    document.getElementById('countLists').textContent = studio.lists.length;
    document.getElementById('countWishlist').textContent = studio.wishlist.length;
    document.getElementById('countCerts').textContent = certsCount;
    document.getElementById('countArchived').textContent = studio.archived.length;
    document.getElementById('countReminders').textContent = studio.reminders.length;

    const unreadNotifs = (studio.notifications || []).filter((n) => n.unread).length;
    const unreadMsgs = (studio.messages || []).filter((m) => m.unread).length;

    const miniAv = document.getElementById('headerAvatarMini');
    if (miniAv) miniAv.textContent = initials || 'SC';

    const nBadge = document.getElementById('notifUnreadBadge');
    if (nBadge) {
      nBadge.textContent = unreadNotifs > 9 ? '9+' : unreadNotifs;
      nBadge.classList.toggle('zero', unreadNotifs === 0);
    }
    const mBadge = document.getElementById('msgUnreadBadge');
    if (mBadge) {
      mBadge.textContent = unreadMsgs > 9 ? '9+' : unreadMsgs;
      mBadge.classList.toggle('zero', unreadMsgs === 0);
    }
    const railMsg = document.getElementById('countMessages');
    if (railMsg) railMsg.textContent = unreadMsgs;

    // Show Bento Command Strip on learning views; hide on Messages / Account for focused layout
    const bento = document.getElementById('bentoStrip');
    if (bento) {
      bento.hidden = studio.activeTab === 'messages' || studio.activeTab === 'account';
    }

    document.querySelectorAll('.rail-item[data-tab], .mobile-bnav-item[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === studio.activeTab);
    });
  }

  // Render Quick Jump Active Courses Popover
  function renderQuickCoursesPopover() {
    const pop = document.getElementById('quickCoursesPopover');
    if (!pop) return;
    const activeOwned = getOwnedCourses().filter((c) => !studio.archived.includes(c.id));
    const sorted = [...activeOwned].sort(
      (a, b) => (studio.lastAccessed[b.id] || 0) - (studio.lastAccessed[a.id] || 0)
    );

    pop.innerHTML = `
      <div class="qp-head">
        <strong>${pilot.lang === 'ms' ? 'Kursus Aktif Anda' : 'Your Active Courses'}</strong>
        <span style="font-size:0.74rem;color:var(--ink-500);font-weight:700;">${sorted.length}</span>
      </div>
      ${sorted
        .slice(0, 4)
        .map((c) => {
          const p = getCourseProgress(c);
          const full = isCourseFullyUnlocked(c.id);
          return `
            <div class="qp-item" data-qp-launch="${c.id}">
              <div class="qp-thumb"><img src="${c.image}" alt="${c.title[pilot.lang]}" /></div>
              <div class="qp-info">
                <strong>${c.title[pilot.lang]}</strong>
                <div class="sc-prog-bar" style="margin-top:0.35rem;height:5px;">
                  <div class="sc-prog-fill" style="width:${p.pct}%"></div>
                </div>
                <small>${
                  p.pct > 0
                    ? `${p.pct}% · ${pilot.lang === 'ms' ? 'Sambung' : 'Resume'}`
                    : full
                    ? pilot.lang === 'ms'
                      ? 'Mula belajar →'
                      : 'Start learning →'
                    : pilot.lang === 'ms'
                    ? 'Modul 1 Percuma →'
                    : 'Module 1 Free →'
                }</small>
              </div>
            </div>
          `;
        })
        .join('')}
      <div style="padding-top:0.65rem;margin-top:0.5rem;border-top:1px solid var(--border);display:flex;gap:0.5rem;">
        <button type="button" class="sc-btn sc-btn-plum sc-btn-sm sc-btn-block" id="qpViewAllBtn">
          ${pilot.lang === 'ms' ? 'Lihat Semua Kursus' : 'Open All Courses'}
        </button>
      </div>
    `;

    pop.querySelectorAll('[data-qp-launch]').forEach((item) => {
      item.addEventListener('click', () => {
        pop.hidden = true;
        openCoursePlayer(item.dataset.qpLaunch);
      });
    });
    const allBtn = document.getElementById('qpViewAllBtn');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        pop.hidden = true;
        switchDashboardTab('courses');
      });
    }
  }

  // Render Redesigned Floating Account & Navigation Popover (Image 2 functions, 100% SCTechLabs look)
  function renderAccountMenuPopover() {
    const pop = document.getElementById('accountMenuPopover');
    if (!pop) return;
    const isMs = pilot.lang === 'ms';
    const user = pilot.user || { name: 'Builder', email: '' };
    const initials = user.name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
    const unreadNotifs = (studio.notifications || []).filter((n) => n.unread).length;
    const unreadMsgs = (studio.messages || []).filter((m) => m.unread).length;

    pop.innerHTML = `
      <div class="acc-pop-hero">
        <div class="acc-pop-avatar">${initials || 'SC'}</div>
        <div style="min-width:0;">
          <strong>${user.name}</strong>
          <small>${user.email}</small>
        </div>
      </div>

      <div class="acc-pop-group">
        <button type="button" class="acc-pop-item" data-ap-tab="courses">
          <span>${isMs ? 'Pembelajaran Saya' : 'My Learning'}</span>
          <span class="acc-pop-pill soft">${getOwnedCourses().length}</span>
        </button>
        <button type="button" class="acc-pop-item" data-ap-tab="wishlist">
          <span>${isMs ? 'Disimpan / Senarai Hajat' : 'Saved / Wishlist'}</span>
          <span class="acc-pop-pill soft">${studio.wishlist.length}</span>
        </button>
        <button type="button" class="acc-pop-item" data-ap-tab="lists">
          <span>${isMs ? 'Koleksi Saya' : 'My Collections'}</span>
        </button>
        <button type="button" class="acc-pop-item" data-ap-tab="certifications">
          <span>${isMs ? 'Sijil & Projek' : 'Credentials'}</span>
        </button>
      </div>

      <div class="acc-pop-group">
        <button type="button" class="acc-pop-item" id="apOpenNotifs">
          <span>${isMs ? 'Notifikasi' : 'Notifications'}</span>
          ${unreadNotifs > 0 ? `<span class="acc-pop-pill coral">${unreadNotifs > 9 ? '9+' : unreadNotifs}</span>` : ''}
        </button>
        <button type="button" class="acc-pop-item" data-ap-tab="messages">
          <span>${isMs ? 'Mesej & Mentor' : 'Messages'}</span>
          ${unreadMsgs > 0 ? `<span class="acc-pop-pill teal">${unreadMsgs > 9 ? '9+' : unreadMsgs}</span>` : ''}
        </button>
      </div>

      <div class="acc-pop-group">
        <button type="button" class="acc-pop-item" data-ap-acc="settings"><span>${isMs ? 'Tetapan Akaun' : 'Account Settings'}</span></button>
        <button type="button" class="acc-pop-item" data-ap-acc="payments"><span>${isMs ? 'Kaedah Pembayaran' : 'Payment Methods'}</span></button>
        <button type="button" class="acc-pop-item" data-ap-acc="plans"><span>${isMs ? 'Akses & Pelan' : 'Access & Plans'}</span></button>
        <button type="button" class="acc-pop-item" data-ap-acc="credits">
          <span>${isMs ? 'Kredit SCTechLabs' : 'SCTechLabs Credits'}</span>
          <span class="acc-pop-pill soft">RM${studio.credits.toFixed(0)}</span>
        </button>
        <button type="button" class="acc-pop-item" data-ap-acc="history"><span>${isMs ? 'Sejarah Pembelian' : 'Purchase History'}</span></button>
      </div>

      <div class="acc-pop-group">
        <button type="button" class="acc-pop-item" id="apToggleLang">
          <span>${isMs ? 'Bahasa' : 'Language'}</span>
          <span class="acc-pop-pill soft">${pilot.lang === 'ms' ? 'Bahasa Malaysia' : 'English'}</span>
        </button>
        <button type="button" class="acc-pop-item danger" id="apSignOut">
          <span>${isMs ? 'Log Keluar' : 'Sign out'}</span>
        </button>
      </div>
    `;

    pop.querySelectorAll('[data-ap-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pop.hidden = true;
        switchDashboardTab(btn.dataset.apTab);
      });
    });

    pop.querySelectorAll('[data-ap-acc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pop.hidden = true;
        studio.accountSubTab = btn.dataset.apAcc;
        switchDashboardTab('account');
      });
    });

    document.getElementById('apOpenNotifs').addEventListener('click', () => {
      pop.hidden = true;
      renderNotificationsDrawer();
      document.getElementById('notifDrawer').hidden = false;
    });

    document.getElementById('apToggleLang').addEventListener('click', () => {
      pilot.lang = pilot.lang === 'en' ? 'ms' : 'en';
      player.captionLang = pilot.lang;
      saveAll();
      renderAllDashboard();
      renderAccountMenuPopover();
    });

    document.getElementById('apSignOut').addEventListener('click', () => {
      if (window.SCAuth) window.SCAuth.signOut();
      pilot.user = null;
      window.location.href = 'index.html';
    });
  }

  // Render Slide-Over Notifications Drawer
  function renderNotificationsDrawer() {
    const body = document.getElementById('notifListBody');
    if (!body) return;
    const list = studio.notifications || [];
    if (list.length === 0) {
      body.innerHTML = `<p style="color:var(--ink-500);font-size:0.86rem;">${
        pilot.lang === 'ms' ? 'Tiada notifikasi buat masa ini.' : 'You are all caught up!'
      }</p>`;
      return;
    }
    body.innerHTML = list
      .map(
        (n) => `
        <div class="notif-card ${n.unread ? 'unread' : ''}" data-notif-id="${n.id}" data-notif-tab="${n.targetTab || 'courses'}">
          <strong>${n.title[pilot.lang] || n.title.en}</strong>
          <p>${n.body[pilot.lang] || n.body.en}</p>
          <small>${n.time}</small>
        </div>
      `
      )
      .join('');

    body.querySelectorAll('[data-notif-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const item = studio.notifications.find((n) => n.id === card.dataset.notifId);
        if (item) item.unread = false;
        saveAll();
        closeModal('notifDrawer');
        renderProfileAndRailCounts();
        if (card.dataset.notifTab) switchDashboardTab(card.dataset.notifTab);
      });
    });
  }

  function renderBentoCommandStrip() {
    const rhythmEl = document.getElementById('rhythmCard');
    const habitEl = document.getElementById('habitPromptCard');

    const dayLabels =
      pilot.lang === 'ms'
        ? ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd']
        : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const todayIdx = (new Date().getDay() + 6) % 7;
    const minPct = Math.min(100, Math.round((studio.weeklyMinutes / studio.weeklyGoal) * 100));

    // Calculate current week window label
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - todayIdx);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const fmt = (d) =>
      d.toLocaleDateString(pilot.lang === 'ms' ? 'ms-MY' : 'en-US', {
        month: 'short',
        day: 'numeric',
      });
    const weekSpan = `${fmt(monday)} – ${fmt(sunday)}`;

    rhythmEl.innerHTML = `
      <div class="rhythm-top">
        <div>
          <h2>${t('rhythmTitle')}</h2>
          <p>${t('rhythmSub')}</p>
        </div>
        <span class="streak-badge-pill">🔥 ${t('streakWeeks', { n: studio.streakWeeks })}</span>
      </div>
      <div class="rhythm-days" aria-label="Weekly activity days">
        ${dayLabels
          .map((lbl, idx) => {
            const done = studio.activeDays.includes(idx);
            const isToday = idx === todayIdx;
            return `
              <div class="r-day ${done ? 'done' : ''} ${isToday ? 'today' : ''}">
                <span>${lbl}</span>
                <span class="r-dot"></span>
              </div>
            `;
          })
          .join('')}
      </div>
      <div class="rhythm-meter-row">
        <div class="meter-wrap">
          <div class="meter-labels">
            <strong>${t('minutesGoal', { done: studio.weeklyMinutes, goal: studio.weeklyGoal })}</strong>
            <span>${weekSpan}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${minPct}%"></div>
          </div>
        </div>
        <div class="rhythm-meta-chips">
          <span class="meta-chip">✓ ${t('visitStatus', { done: studio.weeklyVisits })}</span>
          <button type="button" class="text-link-btn" id="quickLogMinBtn">${t('logQuickMin')}</button>
        </div>
      </div>
    `;

    document.getElementById('quickLogMinBtn').addEventListener('click', () => {
      addStudyMinutes(5);
      showToast(
        pilot.lang === 'ms'
          ? '+5 minit ditambah ke rentak mingguan anda!'
          : '+5 study minutes logged to your weekly rhythm!'
      );
    });

    // Habit / Schedule Bento Card
    if (studio.dismissedHabitCard && studio.reminders.length === 0) {
      habitEl.innerHTML = `
        <div class="habit-head">
          <div class="habit-copy">
            <h3>${t('tabTools')}</h3>
            <p>${t('habitDesc')}</p>
          </div>
        </div>
        <div class="habit-actions">
          <button type="button" class="sc-btn sc-btn-outline sc-btn-sm" id="reopenHabitSchedBtn">${t('habitCta')}</button>
        </div>
      `;
      document.getElementById('reopenHabitSchedBtn').addEventListener('click', () => openSchedulerModal());
    } else if (studio.reminders.length > 0) {
      const nextRem = studio.reminders[0];
      const remCourse = getCourseById(nextRem.courseId);
      habitEl.innerHTML = `
        <div class="habit-head">
          <div class="habit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          </div>
          <div class="habit-copy">
            <h3>${nextRem.title}</h3>
            <p>${remCourse ? remCourse.title[pilot.lang] : ''}</p>
          </div>
        </div>
        <div class="next-session-pill">
          <span>${t('habitNextPrefix')} <strong>${nextRem.days.join(', ')} · ${nextRem.time}</strong></span>
          <span>${nextRem.duration}m</span>
        </div>
        <div class="habit-actions">
          <button type="button" class="sc-btn sc-btn-plum sc-btn-sm" id="habitAddAnotherBtn">${t('habitCta')}</button>
          <button type="button" class="text-link-btn" id="habitOpenToolsBtn">${t('tabTools')} →</button>
        </div>
      `;
      document.getElementById('habitAddAnotherBtn').addEventListener('click', () => openSchedulerModal());
      document.getElementById('habitOpenToolsBtn').addEventListener('click', () => switchDashboardTab('tools'));
    } else {
      habitEl.innerHTML = `
        <div class="habit-head">
          <div class="habit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          </div>
          <div class="habit-copy">
            <h3>${t('habitTitle')}</h3>
            <p>${t('habitDesc')}</p>
          </div>
        </div>
        <div class="habit-actions">
          <button type="button" class="sc-btn sc-btn-coral sc-btn-sm" id="habitStartBtn">${t('habitCta')}</button>
          <button type="button" class="text-link-btn" id="habitDismissBtn">${t('habitDismiss')}</button>
        </div>
      `;
      document.getElementById('habitStartBtn').addEventListener('click', () => openSchedulerModal());
      document.getElementById('habitDismissBtn').addEventListener('click', () => {
        studio.dismissedHabitCard = true;
        saveAll();
        renderBentoCommandStrip();
      });
    }
  }

  function addStudyMinutes(mins) {
    const prevGoalMet = studio.weeklyMinutes >= studio.weeklyGoal;
    studio.weeklyMinutes += mins;
    const todayIdx = (new Date().getDay() + 6) % 7;
    if (!studio.activeDays.includes(todayIdx)) studio.activeDays.push(todayIdx);
    if (!prevGoalMet && studio.weeklyMinutes >= studio.weeklyGoal) {
      studio.streakWeeks += 1;
      showToast(
        pilot.lang === 'ms'
          ? 'Tahniah! Sasaran mingguan dicapai — rekod mingguan anda bertambah!'
          : 'Weekly target hit! Your learning streak just increased!'
      );
    }
    saveAll();
    if (!document.getElementById('dashboardView').hidden) {
      renderBentoCommandStrip();
    }
  }

  function renderResumeSpotlight() {
    const box = document.getElementById('resumeSpotlight');
    if (studio.activeTab !== 'courses') {
      box.hidden = true;
      return;
    }

    const activeOwned = getOwnedCourses().filter((c) => !studio.archived.includes(c.id));
    if (activeOwned.length === 0) {
      box.hidden = true;
      return;
    }

    // Pick most recently accessed course
    const sorted = [...activeOwned].sort(
      (a, b) => (studio.lastAccessed[b.id] || 0) - (studio.lastAccessed[a.id] || 0)
    );
    const topCourse = sorted[0];
    const prog = getCourseProgress(topCourse);
    const doneIds = pilot.completedLessons[topCourse.id] || [];
    const nextLesson = prog.lessons.find((l) => !doneIds.includes(l.id)) || prog.lessons[0];

    box.hidden = false;
    box.innerHTML = `
      <div class="resume-thumb">
        <img src="${topCourse.image}" alt="${topCourse.title[pilot.lang]}" />
      </div>
      <div class="resume-body">
        <span class="resume-kicker">${t('resumeKicker')}</span>
        <h2>${topCourse.title[pilot.lang]}</h2>
        <p class="resume-next-lesson">
          ${pilot.lang === 'ms' ? 'Seterusnya:' : 'Up next:'} <strong>${nextLesson ? nextLesson.title[pilot.lang] : ''}</strong>
        </p>
        <div class="resume-bar-wrap">
          <div class="resume-bar"><div style="width:${prog.pct}%"></div></div>
          <span>${prog.pct}% (${prog.doneCount}/${prog.totalCount})</span>
        </div>
      </div>
      <button type="button" class="sc-btn sc-btn-coral" id="resumeTopCourseBtn">${t('resumeBtn')}</button>
    `;

    document.getElementById('resumeTopCourseBtn').addEventListener('click', () => {
      openCoursePlayer(topCourse.id, nextLesson ? nextLesson.id : null);
    });
  }

  // Render Reusable Editorial Studio Course Card
  function renderCourseCardHtml(course, context = 'courses') {
    const prog = getCourseProgress(course);
    const fullUnlocked = isCourseFullyUnlocked(course.id);
    const isArchived = studio.archived.includes(course.id);
    const isWishlisted = studio.wishlist.includes(course.id);
    const userRating = studio.ratings[course.id];
    const starsFilled = userRating ? '★'.repeat(userRating.stars) + '☆'.repeat(5 - userRating.stars) : '☆☆☆☆☆';

    return `
      <article class="sc-course-card" data-card-id="${course.id}">
        <div class="sc-card-media" data-launch-course="${course.id}">
          <img src="${course.image}" alt="${course.title[pilot.lang]}" loading="lazy" />
          <span class="card-stage-pill ${course.stage}">${getStageLabel(course.stage)}</span>
          <div class="card-media-bottom">
            <span>${getTrackLabel(course.track)}</span>
            <span>${course.duration}</span>
          </div>
        </div>

        <div class="card-menu-wrap">
          <button type="button" class="card-menu-trigger" data-toggle-menu="${course.id}" aria-label="Course options">⋮</button>
          <div class="card-dropdown" id="menu-${context}-${course.id}" hidden>
            <button type="button" data-action="list" data-cid="${course.id}">📁 ${t('menuAddList')}</button>
            <button type="button" data-action="wishlist" data-cid="${course.id}">
              ${isWishlisted ? `★ ${t('menuWishlistRemove')}` : `☆ ${t('menuWishlistAdd')}`}
            </button>
            <button type="button" data-action="archive" data-cid="${course.id}">
              ${isArchived ? `↩ ${t('menuRestore')}` : `📦 ${t('menuArchive')}`}
            </button>
            <button type="button" data-action="share" data-cid="${course.id}">🔗 ${t('menuShare')}</button>
          </div>
        </div>

        <div class="sc-card-body">
          ${
            !fullUnlocked
              ? `<div><span class="starter-pill-badge">🔓 ${
                  pilot.lang === 'ms' ? 'Permulaan · 1 Modul Dibuka' : 'Starter · 1 Module Unlocked'
                }</span></div>`
              : ''
          }
          <h3 class="sc-card-title" data-launch-course="${course.id}">${course.title[pilot.lang]}</h3>
          <div class="sc-card-instructor">${course.instructor.name}</div>
          <div class="sc-card-project">
            ${pilot.lang === 'ms' ? 'Projek:' : 'Build:'} ${course.projectDeliverable[pilot.lang]}
          </div>

          <div class="sc-card-progress-block">
            <div class="sc-prog-top">
              <span>${prog.pct > 0 ? t('completeLabel', { pct: prog.pct }) : (pilot.lang === 'ms' ? 'Sedia dimulakan' : 'Ready to start')}</span>
              <span>${prog.doneCount}/${prog.totalCount}</span>
            </div>
            <div class="sc-prog-bar">
              <div class="sc-prog-fill" style="width:${prog.pct}%"></div>
            </div>
          </div>

          <div class="sc-card-footer">
            ${
              fullUnlocked
                ? `<button type="button" class="card-rate-btn" data-open-rating="${course.id}">
                     <span class="stars-inline">${starsFilled}</span>
                     <span>${userRating ? t('yourRating', { n: userRating.stars }) : t('leaveRating')}</span>
                   </button>`
                : `<button type="button" class="text-link-btn" data-buy-single="${course.id}">
                     ${pilot.lang === 'ms' ? `Buka Penuh RM${course.priceRM}` : `Unlock Full RM${course.priceRM}`}
                   </button>`
            }
            <button type="button" class="sc-btn sc-btn-sm ${prog.pct > 0 ? 'sc-btn-teal' : 'sc-btn-plum'}" data-launch-course="${course.id}">
              ${prog.pct > 0 ? t('continueCourse') : t('startCourse')}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderWorkspacePanel() {
    const panel = document.getElementById('workspacePanel');
    const tab = studio.activeTab;

    if (tab === 'courses') {
      renderAllCoursesTab(panel);
    } else if (tab === 'lists') {
      renderListsTab(panel);
    } else if (tab === 'wishlist') {
      renderWishlistTab(panel);
    } else if (tab === 'certifications') {
      renderCertificationsTab(panel);
    } else if (tab === 'archived') {
      renderArchivedTab(panel);
    } else if (tab === 'tools') {
      renderHabitStudioTab(panel);
    } else if (tab === 'messages') {
      renderMessagesTab(panel);
    } else if (tab === 'account') {
      renderAccountTab(panel);
    }
  }

  // Messages / Mentor Inbox Workspace Tab
  function renderMessagesTab(panel) {
    const threads = studio.messages || [];
    const active = threads.find((th) => th.id === studio.activeThreadId) || threads[0];
    if (active && active.unread) {
      active.unread = false;
      saveAll();
      renderProfileAndRailCounts();
    }

    panel.innerHTML = `
      <div class="ws-header">
        <h2>${t('tabMessages')}</h2>
      </div>
      <div class="inbox-grid">
        <div class="inbox-threads">
          ${threads
            .map((th) => {
              const last = th.items[th.items.length - 1];
              const lastText = last ? (typeof last.text === 'string' ? last.text : last.text[pilot.lang]) : '';
              return `
                <button type="button" class="thread-btn ${active && th.id === active.id ? 'active' : ''}" data-select-thread="${th.id}">
                  <strong>
                    <span>${th.sender}</span>
                    ${th.unread ? '<span style="color:var(--coral-500);">●</span>' : ''}
                  </strong>
                  <small>${lastText}</small>
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="inbox-chat">
          ${
            active
              ? `
                <div class="chat-head">
                  <strong>${active.sender}</strong>
                  <small>${active.role[pilot.lang]}</small>
                </div>
                <div class="chat-messages" id="chatMessagesBox">
                  ${active.items
                    .map((m) => {
                      const txt = typeof m.text === 'string' ? m.text : m.text[pilot.lang];
                      return `
                        <div class="chat-bubble ${m.from}">
                          <div>${txt}</div>
                          <small>${m.time}</small>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
                <form class="chat-compose" id="chatComposeForm">
                  <input type="text" id="chatComposeInput" required placeholder="${
                    pilot.lang === 'ms' ? 'Tulis mesej kepada mentor atau sokongan...' : 'Write a message to faculty or support...'
                  }" />
                  <button type="submit" class="sc-btn sc-btn-plum sc-btn-sm">${pilot.lang === 'ms' ? 'Hantar' : 'Send'}</button>
                </form>
              `
              : ''
          }
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-select-thread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.activeThreadId = btn.dataset.selectThread;
        saveAll();
        renderWorkspacePanel();
      });
    });

    const form = document.getElementById('chatComposeForm');
    if (form && active) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('chatComposeInput').value.trim();
        if (!val) return;
        active.items.push({
          from: 'outgoing',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: val,
        });
        saveAll();
        renderWorkspacePanel();
        showToast(pilot.lang === 'ms' ? 'Mesej dihantar!' : 'Message sent!');
      });
    }
  }

  // Account & Billing Hub (Settings, Payment Methods, My Access & Plans, Credits & Vouchers, Purchase History)
  function renderAccountTab(panel) {
    const sub = studio.accountSubTab || 'settings';
    const isMs = pilot.lang === 'ms';
    const user = pilot.user || { name: 'Learner', email: '' };

    const subTabsHtml = `
      <div class="account-subtabs" role="tablist">
        <button type="button" class="acc-subtab ${sub === 'settings' ? 'active' : ''}" data-acc-sub="settings">${isMs ? 'Tetapan Akaun' : 'Account Settings'}</button>
        <button type="button" class="acc-subtab ${sub === 'payments' ? 'active' : ''}" data-acc-sub="payments">${isMs ? 'Kaedah Pembayaran' : 'Payment Methods'}</button>
        <button type="button" class="acc-subtab ${sub === 'plans' ? 'active' : ''}" data-acc-sub="plans">${isMs ? 'Akses & Pelan' : 'My Access & Plans'}</button>
        <button type="button" class="acc-subtab ${sub === 'credits' ? 'active' : ''}" data-acc-sub="credits">${isMs ? 'Kredit & Baucar' : 'Credits & Vouchers'}</button>
        <button type="button" class="acc-subtab ${sub === 'history' ? 'active' : ''}" data-acc-sub="history">${isMs ? 'Sejarah Pembelian' : 'Purchase History'}</button>
      </div>
    `;

    let bodyHtml = '';

    if (sub === 'settings') {
      bodyHtml = `
        <div class="tools-grid">
          <div class="tool-box">
            <h3>${isMs ? 'Profil & Akaun Gmail' : 'Profile & Gmail Identity'}</h3>
            <p>${isMs ? 'Kemaskini nama paparan dan keutamaan bahasa anda.' : 'Update your display name and bilingual preferences.'}</p>
            <form id="accSettingsForm" class="studio-form">
              <label>
                <span>${isMs ? 'Nama Paparan' : 'Display Name'}</span>
                <input type="text" id="accNameInput" value="${user.name}" required />
              </label>
              <label>
                <span>${isMs ? 'Akaun Gmail Disahkan' : 'Verified Gmail Account'}</span>
                <input type="email" value="${user.email}" readonly style="opacity:0.75;" />
              </label>
              <label>
                <span>${isMs ? 'Bahasa Platform' : 'Platform Language'}</span>
                <select id="accLangSelect">
                  <option value="en" ${pilot.lang === 'en' ? 'selected' : ''}>English</option>
                  <option value="ms" ${pilot.lang === 'ms' ? 'selected' : ''}>Bahasa Malaysia</option>
                </select>
              </label>
              <button type="submit" class="sc-btn sc-btn-plum sc-btn-sm">${isMs ? 'Simpan Tetapan' : 'Save Settings'}</button>
            </form>
          </div>

          <div class="tool-box">
            <h3>${isMs ? 'Keutamaan Notifikasi' : 'Notification Preferences'}</h3>
            <p>${isMs ? 'Kawal peringatan belajar dan pengumuman kursus.' : 'Control your study reminders and curriculum updates.'}</p>
            <label class="check-row">
              <input type="checkbox" id="prefStudyChk" ${studio.prefs.studyReminders ? 'checked' : ''} />
              <span>${isMs ? 'Peringatan rentak belajar mingguan' : 'Weekly study rhythm reminders'}</span>
            </label>
            <label class="check-row">
              <input type="checkbox" id="prefUpdatesChk" ${studio.prefs.courseUpdates ? 'checked' : ''} />
              <span>${isMs ? 'Kemas kini modul baharu & klinik projek' : 'New module releases & live project clinics'}</span>
            </label>
          </div>
        </div>
      `;
    } else if (sub === 'payments') {
      bodyHtml = `
        <div class="tools-grid">
          <div class="tool-box">
            <h3>${isMs ? 'Kaedah Pembayaran Disimpan' : 'Saved Payment Methods'}</h3>
            <p>${isMs ? 'Digunakan untuk pembelian sekali kursus atau Pas Seumur Hidup RM299.' : 'Used for one-time course purchases or the RM299 Lifetime Pass.'}</p>
            ${studio.paymentMethods
              .map(
                (pm) => `
                <div class="pay-method-card">
                  <div>
                    <strong>${pm.type} ${pm.isDefault ? '<span class="starter-pill-badge">Default</span>' : ''}</strong>
                    <small style="display:block;color:var(--ink-500);">${pm.label}</small>
                  </div>
                  <div style="display:flex;gap:0.45rem;">
                    ${!pm.isDefault ? `<button type="button" class="text-link-btn" data-set-default-pm="${pm.id}">${isMs ? 'Jadikan Utama' : 'Set Default'}</button>` : ''}
                    ${studio.paymentMethods.length > 1 ? `<button type="button" class="text-link-btn" data-del-pm="${pm.id}">&times;</button>` : ''}
                  </div>
                </div>
              `
              )
              .join('')}
          </div>

          <div class="tool-box">
            <h3>${isMs ? 'Tambah Kaedah Pembayaran' : 'Add Payment Method'}</h3>
            <p>${isMs ? 'Menyokong FPX Malaysia, Kad Debit/Kredit, dan e-Dompet.' : 'Supports Malaysian FPX, Visa/Mastercard, and local eWallets.'}</p>
            <form id="addPayMethodForm" class="studio-form">
              <label>
                <span>${isMs ? 'Jenis Pembayaran' : 'Method Type'}</span>
                <select id="newPmType">
                  <option value="FPX Online Banking">FPX Online Banking (MY)</option>
                  <option value="Visa / Mastercard">Visa / Mastercard</option>
                  <option value="Touch ’n Go eWallet">Touch ’n Go eWallet</option>
                  <option value="GrabPay">GrabPay</option>
                </select>
              </label>
              <label>
                <span>${isMs ? 'Label / 4 Digit Akhir' : 'Label / Bank or Last 4 Digits'}</span>
                <input type="text" id="newPmLabel" required placeholder="e.g. Maybank2u or Visa •••• 4242" />
              </label>
              <button type="submit" class="sc-btn sc-btn-plum sc-btn-sm">${isMs ? '+ Tambah Kaedah' : '+ Add Payment Method'}</button>
            </form>
          </div>
        </div>
      `;
    } else if (sub === 'plans') {
      bodyHtml = `
        <div class="tool-box">
          <h3>${isMs ? 'Status Akses Semasa Anda' : 'Your Current Access & Plans'}</h3>
          <p>${isMs ? 'SCTechLabs menggunakan bayaran sekali sahaja — tiada yuran langganan bulanan.' : 'SCTechLabs uses one-time payments only — zero recurring monthly subscriptions.'}</p>
          <div class="credit-hero-card">
            <div>
              <span style="font-size:0.74rem;letter-spacing:0.1em;font-weight:800;color:#9EE7D8;">
                ${pilot.hasLifetimePass ? 'ALL-ACCESS LIFETIME PASS' : 'ONE-TIME / STARTER ACCESS'}
              </span>
              <strong>${
                pilot.hasLifetimePass
                  ? isMs
                    ? 'Pas Seumur Hidup Aktif ✓'
                    : 'Lifetime Pass Active ✓'
                  : pilot.enrolled.length > 0
                  ? `${pilot.enrolled.length} ${isMs ? 'Kursus Dibuka Penuh' : 'Paid Course(s) Unlocked'}`
                  : isMs
                  ? 'Akses Permulaan · 1 Modul Percuma'
                  : 'Starter Account · 1 Free Module'
              }</strong>
            </div>
            ${
              !pilot.hasLifetimePass
                ? `<button type="button" class="sc-btn sc-btn-coral" id="accUpgradeLifetimeBtn">
                     ${isMs ? 'Naik Taraf Pas Seumur Hidup — RM299' : 'Upgrade to Lifetime Pass — RM299'}
                   </button>`
                : ''
            }
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--ink-700);">
            ${
              isMs
                ? 'Setiap kursus yang dibeli pada harga masing-masing (RM39–RM59) kekal dalam akaun anda seumur hidup.'
                : 'Every course purchased at its respective one-time price (RM39–RM59) remains unlocked in your account for life.'
            }
          </p>
        </div>
      `;
    } else if (sub === 'credits') {
      bodyHtml = `
        <div class="tools-grid">
          <div class="tool-box">
            <h3>${isMs ? 'Baki Kredit SCTechLabs' : 'SCTechLabs Credits Balance'}</h3>
            <p>${isMs ? 'Gunakan kredit atau baucar ke atas pembelian kursus atau Pas Seumur Hidup RM299.' : 'Apply credits or promotional vouchers toward any one-time course or the RM299 Lifetime Pass.'}</p>
            <div class="credit-hero-card">
              <div>
                <span style="font-size:0.74rem;letter-spacing:0.1em;font-weight:800;color:#9EE7D8;">AVAILABLE BALANCE</span>
                <strong>RM${studio.credits.toFixed(2)}</strong>
              </div>
            </div>
          </div>

          <div class="tool-box">
            <h3>${isMs ? 'Tebus Kod Baucar' : 'Redeem Voucher Code'}</h3>
            <p>${isMs ? 'Cuba kod: WELCOME20 (RM20) atau SMART50 (RM50).' : 'Try promo codes: WELCOME20 (RM20 credit) or SMART50 (RM50 credit).'}</p>
            <form id="redeemVoucherForm" class="inline-create-form">
              <input type="text" id="voucherCodeInput" required placeholder="e.g. WELCOME20" style="text-transform:uppercase;" />
              <button type="submit" class="sc-btn sc-btn-coral sc-btn-sm">${isMs ? 'Tebus' : 'Redeem'}</button>
            </form>
            ${
              studio.redeemedCodes.length
                ? `<p style="margin:0.85rem 0 0;font-size:0.8rem;color:var(--teal-600);font-weight:700;">${
                    isMs ? 'Kod ditebus:' : 'Redeemed:'
                  } ${studio.redeemedCodes.join(', ')}</p>`
                : ''
            }
          </div>
        </div>
      `;
    } else if (sub === 'history') {
      bodyHtml = `
        <div class="tool-box">
          <h3>${isMs ? 'Sejarah Pembelian & Resit' : 'Purchase History & Receipts'}</h3>
          <p>${isMs ? 'Rekod semua pembelian sekali kursus dan Pas Seumur Hidup anda.' : 'Records of all your one-time course purchases and Lifetime Pass upgrades.'}</p>
          ${
            studio.purchases.length === 0
              ? `<p style="font-size:0.88rem;color:var(--ink-500);margin:0;">${
                  isMs
                    ? 'Belum ada transaksi berbayar. Anda kini menggunakan 1 modul permulaan percuma.'
                    : 'No paid transactions yet. You are currently on your 1 free starter module.'
                }</p>`
              : `<div class="history-table-wrap">
                   <table class="history-table">
                     <thead>
                       <tr>
                         <th>${isMs ? 'Resit' : 'Receipt ID'}</th>
                         <th>${isMs ? 'Tarikh' : 'Date'}</th>
                         <th>${isMs ? 'Item' : 'Item'}</th>
                         <th>${isMs ? 'Kaedah' : 'Method'}</th>
                         <th>${isMs ? 'Jumlah' : 'Amount'}</th>
                         <th>${isMs ? 'Status' : 'Status'}</th>
                       </tr>
                     </thead>
                     <tbody>
                       ${studio.purchases
                         .map(
                           (p) => `
                           <tr>
                             <td><strong>${p.id}</strong></td>
                             <td>${p.date}</td>
                             <td>${p.item}</td>
                             <td>${p.method}</td>
                             <td><strong>${p.amount}</strong></td>
                             <td><span class="starter-pill-badge" style="background:var(--teal-100);color:var(--teal-700);border-color:transparent;">${p.status}</span></td>
                           </tr>
                         `
                         )
                         .join('')}
                     </tbody>
                   </table>
                 </div>`
          }
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="ws-header">
        <h2>${t('tabAccount')}</h2>
      </div>
      ${subTabsHtml}
      ${bodyHtml}
    `;

    panel.querySelectorAll('[data-acc-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.accountSubTab = btn.dataset.accSub;
        saveAll();
        renderWorkspacePanel();
      });
    });

    const settingsForm = document.getElementById('accSettingsForm');
    if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = document.getElementById('accNameInput').value.trim();
        const newLang = document.getElementById('accLangSelect').value;
        if (newName && pilot.user) pilot.user.name = newName;
        pilot.lang = newLang;
        player.captionLang = newLang;
        saveAll();
        renderAllDashboard();
        showToast(pilot.lang === 'ms' ? 'Tetapan akaun dikemaskini!' : 'Account settings saved!');
      });
    }
    const prefStudy = document.getElementById('prefStudyChk');
    if (prefStudy) {
      prefStudy.addEventListener('change', () => {
        studio.prefs.studyReminders = prefStudy.checked;
        saveAll();
      });
    }
    const prefUpd = document.getElementById('prefUpdatesChk');
    if (prefUpd) {
      prefUpd.addEventListener('change', () => {
        studio.prefs.courseUpdates = prefUpd.checked;
        saveAll();
      });
    }

    const addPmForm = document.getElementById('addPayMethodForm');
    if (addPmForm) {
      addPmForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = document.getElementById('newPmType').value;
        const label = document.getElementById('newPmLabel').value.trim();
        if (!label) return;
        studio.paymentMethods.push({ id: `pm-${Date.now()}`, type, label, isDefault: false });
        saveAll();
        renderWorkspacePanel();
        showToast(isMs ? 'Kaedah pembayaran ditambah!' : 'Payment method added!');
      });
    }
    panel.querySelectorAll('[data-set-default-pm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.paymentMethods.forEach((p) => (p.isDefault = p.id === btn.dataset.setDefaultPm));
        saveAll();
        renderWorkspacePanel();
      });
    });
    panel.querySelectorAll('[data-del-pm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.paymentMethods = studio.paymentMethods.filter((p) => p.id !== btn.dataset.delPm);
        if (!studio.paymentMethods.some((p) => p.isDefault) && studio.paymentMethods[0]) {
          studio.paymentMethods[0].isDefault = true;
        }
        saveAll();
        renderWorkspacePanel();
      });
    });

    const accUpg = document.getElementById('accUpgradeLifetimeBtn');
    if (accUpg) accUpg.addEventListener('click', unlockLifetimePass);

    const voucherForm = document.getElementById('redeemVoucherForm');
    if (voucherForm) {
      voucherForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('voucherCodeInput').value.trim().toUpperCase();
        const valid = { WELCOME20: 20, SMART50: 50 };
        if (!valid[code]) {
          showToast(isMs ? 'Kod baucar tidak sah. Cuba WELCOME20 atau SMART50.' : 'Invalid voucher code. Try WELCOME20 or SMART50.');
          return;
        }
        if (studio.redeemedCodes.includes(code)) {
          showToast(isMs ? 'Kod baucar ini telah ditebus.' : 'This voucher code has already been redeemed.');
          return;
        }
        studio.credits += valid[code];
        studio.redeemedCodes.push(code);
        saveAll();
        renderWorkspacePanel();
        showToast(isMs ? `RM${valid[code]} kredit ditambah ke akaun anda!` : `RM${valid[code]} credit added to your account!`);
      });
    }
  }

  function renderAllCoursesTab(panel) {
    const owned = getOwnedCourses().filter((c) => !studio.archived.includes(c.id));
    const instructors = [...new Set(owned.map((c) => c.instructor.name))];

    let filtered = owned.filter((c) => {
      if (studio.filterTrack !== 'all' && c.track !== studio.filterTrack) return false;
      if (studio.filterInstructor !== 'all' && c.instructor.name !== studio.filterInstructor) return false;
      const pct = getCourseProgress(c).pct;
      if (studio.filterProgress === 'not_started' && pct > 0) return false;
      if (studio.filterProgress === 'in_progress' && (pct === 0 || pct === 100)) return false;
      if (studio.filterProgress === 'completed' && pct < 100) return false;
      if (studio.searchQuery.trim()) {
        const q = studio.searchQuery.trim().toLowerCase();
        const hay = `${c.title.en} ${c.title.ms} ${c.instructor.name} ${c.projectDeliverable.en} ${c.projectDeliverable.ms}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (studio.sortBy === 'progress') return getCourseProgress(b).pct - getCourseProgress(a).pct;
      if (studio.sortBy === 'title') return a.title[pilot.lang].localeCompare(b.title[pilot.lang]);
      if (studio.sortBy === 'rating') return b.rating - a.rating;
      return (studio.lastAccessed[b.id] || 0) - (studio.lastAccessed[a.id] || 0);
    });

    panel.innerHTML = `
      <div class="ws-header">
        <h2>${t('tabAllCourses')}</h2>
      </div>

      <div class="filter-deck">
        <div class="filter-selects">
          <select id="fTrack">
            <option value="all">${t('filterAllTracks')}</option>
            <option value="genai" ${studio.filterTrack === 'genai' ? 'selected' : ''}>${getTrackLabel('genai')}</option>
            <option value="building" ${studio.filterTrack === 'building' ? 'selected' : ''}>${getTrackLabel('building')}</option>
            <option value="automation" ${studio.filterTrack === 'automation' ? 'selected' : ''}>${getTrackLabel('automation')}</option>
            <option value="startup" ${studio.filterTrack === 'startup' ? 'selected' : ''}>${getTrackLabel('startup')}</option>
          </select>

          <select id="fProgress">
            <option value="all">${t('filterAllProgress')}</option>
            <option value="not_started" ${studio.filterProgress === 'not_started' ? 'selected' : ''}>${t('filterNotStarted')}</option>
            <option value="in_progress" ${studio.filterProgress === 'in_progress' ? 'selected' : ''}>${t('filterInProgress')}</option>
            <option value="completed" ${studio.filterProgress === 'completed' ? 'selected' : ''}>${t('filterCompleted')}</option>
          </select>

          <select id="fInstructor">
            <option value="all">${t('filterAllInstructors')}</option>
            ${instructors
              .map(
                (inst) =>
                  `<option value="${inst}" ${studio.filterInstructor === inst ? 'selected' : ''}>${inst}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="filter-search-box">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="9" r="6"/><path d="m17 17-3.5-3.5"/></svg>
          <input type="search" id="fSearch" value="${studio.searchQuery}" placeholder="${t('searchCoursesPlaceholder')}" />
        </div>
      </div>

      <div class="ws-subbar">
        <span>${t('showingCourses', { n: filtered.length })}</span>
        <div>
          <select id="fSort" style="border:1px solid var(--border);border-radius:999px;padding:0.35rem 0.8rem;font-size:0.8rem;font-weight:700;background:#fff;">
            <option value="recent" ${studio.sortBy === 'recent' ? 'selected' : ''}>${t('sortRecent')}</option>
            <option value="progress" ${studio.sortBy === 'progress' ? 'selected' : ''}>${t('sortProgress')}</option>
            <option value="title" ${studio.sortBy === 'title' ? 'selected' : ''}>${t('sortTitle')}</option>
            <option value="rating" ${studio.sortBy === 'rating' ? 'selected' : ''}>${t('sortRating')}</option>
          </select>
        </div>
      </div>

      ${
        filtered.length
          ? `<div class="studio-course-grid">${filtered.map((c) => renderCourseCardHtml(c, 'courses')).join('')}</div>`
          : `<div class="empty-panel">
               <h3>${t('emptyCoursesTitle')}</h3>
               <p>${t('emptyCoursesDesc')}</p>
               <button type="button" class="sc-btn sc-btn-outline" id="resetStudioFiltersBtn">Reset Filters</button>
             </div>`
      }

      ${
        !pilot.hasLifetimePass
          ? (() => {
              const lockedOthers = COURSES.filter((c) => !isCourseFullyUnlocked(c.id));
              return `
                <div class="unlock-catalog-band">
                  <div class="unlock-banner">
                    <div>
                      <h3>${
                        pilot.lang === 'ms'
                          ? 'Buka Semua 8 Kursus dengan Pas Seumur Hidup RM299'
                          : 'Unlock All 8 Courses Forever with the RM299 Lifetime Pass'
                      }</h3>
                      <p>${
                        pilot.lang === 'ms'
                          ? 'Atau buka mana-mana kursus individu di bawah pada harga bayaran sekali masing-masing (RM39–RM59).'
                          : 'Or purchase any individual course below at its respective one-time price (RM39–RM59) — zero monthly fees.'
                      }</p>
                    </div>
                    <button type="button" class="sc-btn sc-btn-coral" id="dashUpgradeLifetimeBtn">
                      ${pilot.lang === 'ms' ? 'Buka Pas Seumur Hidup — RM299' : 'Unlock Lifetime Pass — RM299'}
                    </button>
                  </div>

                  <div class="ws-header">
                    <h2>${pilot.lang === 'ms' ? 'Kursus Tersedia untuk Dibuka (Bayaran Sekali)' : 'Available Courses to Unlock (One-Time Payment)'}</h2>
                  </div>

                  <div class="studio-course-grid">
                    ${lockedOthers
                      .map(
                        (c) => `
                        <article class="sc-course-card">
                          <div class="sc-card-media" style="cursor:default;">
                            <img src="${c.image}" alt="${c.title[pilot.lang]}" loading="lazy" />
                            <span class="card-stage-pill ${c.stage}">${getStageLabel(c.stage)}</span>
                            <div class="card-media-bottom">
                              <span>🔒 ${pilot.lang === 'ms' ? 'Bayaran Sekali' : 'One-Time'}</span>
                              <span>RM${c.priceRM}</span>
                            </div>
                          </div>
                          <div class="sc-card-body">
                            <h3 class="sc-card-title" style="cursor:default;">${c.title[pilot.lang]}</h3>
                            <div class="sc-card-instructor">${c.instructor.name} · ${c.duration}</div>
                            <div class="sc-card-project">${pilot.lang === 'ms' ? 'Projek:' : 'Build:'} ${c.projectDeliverable[pilot.lang]}</div>
                            <div class="sc-card-footer">
                              <strong style="font-family:var(--font-serif);font-size:1.15rem;color:var(--plum-950);">RM${c.priceRM}</strong>
                              <button type="button" class="sc-btn sc-btn-plum sc-btn-sm" data-buy-single="${c.id}">
                                ${pilot.lang === 'ms' ? `Buka Kursus (RM${c.priceRM})` : `Unlock Course (RM${c.priceRM})`}
                              </button>
                            </div>
                          </div>
                        </article>
                      `
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })()
          : ''
      }
    `;

    const upgDashBtn = document.getElementById('dashUpgradeLifetimeBtn');
    if (upgDashBtn) {
      upgDashBtn.addEventListener('click', unlockLifetimePass);
    }

    document.getElementById('fTrack').addEventListener('change', (e) => {
      studio.filterTrack = e.target.value;
      saveAll();
      renderWorkspacePanel();
    });
    document.getElementById('fProgress').addEventListener('change', (e) => {
      studio.filterProgress = e.target.value;
      saveAll();
      renderWorkspacePanel();
    });
    document.getElementById('fInstructor').addEventListener('change', (e) => {
      studio.filterInstructor = e.target.value;
      saveAll();
      renderWorkspacePanel();
    });
    document.getElementById('fSort').addEventListener('change', (e) => {
      studio.sortBy = e.target.value;
      saveAll();
      renderWorkspacePanel();
    });
    const searchBox = document.getElementById('fSearch');
    searchBox.addEventListener('input', (e) => {
      studio.searchQuery = e.target.value;
      renderWorkspacePanel();
      const refreshed = document.getElementById('fSearch');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
      }
    });

    const resetBtn = document.getElementById('resetStudioFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        studio.filterTrack = 'all';
        studio.filterProgress = 'all';
        studio.filterInstructor = 'all';
        studio.searchQuery = '';
        saveAll();
        renderWorkspacePanel();
      });
    }
  }

  function renderListsTab(panel) {
    panel.innerHTML = `
      <div class="ws-header">
        <h2>${t('tabLists')}</h2>
        <form id="newCollectionForm" class="inline-create-form" style="min-width:300px;">
          <input type="text" id="newCollectionName" placeholder="${t('newCollectionPlaceholder')}" required />
          <button type="submit" class="sc-btn sc-btn-plum sc-btn-sm">${t('createCollectionBtn')}</button>
        </form>
      </div>
      ${
        studio.lists.length === 0
          ? `<div class="empty-panel">
               <h3>${pilot.lang === 'ms' ? 'Belum ada koleksi' : 'No collections yet'}</h3>
               <p>${pilot.lang === 'ms' ? 'Susun kursus anda mengikut projek atau matlamat mingguan.' : 'Group courses by capstone project, team goal, or weekend sprint.'}</p>
             </div>`
          : studio.lists
              .map((list) => {
                const items = list.courseIds.map(getCourseById).filter(Boolean);
                return `
                  <div class="collection-card">
                    <div class="collection-head">
                      <div>
                        <h3>${list.name}</h3>
                        <small style="color:var(--ink-500);">${items.length} ${pilot.lang === 'ms' ? 'kursus' : 'courses'}</small>
                      </div>
                      <button type="button" class="text-link-btn" data-delete-list="${list.id}">
                        ${pilot.lang === 'ms' ? 'Padam koleksi' : 'Delete collection'}
                      </button>
                    </div>
                    ${
                      items.length
                        ? `<div class="studio-course-grid">${items.map((c) => renderCourseCardHtml(c, list.id)).join('')}</div>`
                        : `<p style="font-size:0.86rem;color:var(--ink-500);margin:0;">${
                            pilot.lang === 'ms'
                              ? 'Gunakan menu ⋮ pada mana-mana kursus untuk menambahnya ke koleksi ini.'
                              : 'Use the ⋮ menu on any course card to add courses to this collection.'
                          }</p>`
                    }
                  </div>
                `;
              })
              .join('')
      }
    `;

    document.getElementById('newCollectionForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('newCollectionName').value.trim();
      if (!val) return;
      studio.lists.push({ id: `list-${Date.now()}`, name: val, courseIds: [] });
      saveAll();
      renderProfileAndRailCounts();
      renderWorkspacePanel();
      showToast(pilot.lang === 'ms' ? `Koleksi "${val}" dicipta.` : `Collection "${val}" created.`);
    });

    panel.querySelectorAll('[data-delete-list]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.lists = studio.lists.filter((l) => l.id !== btn.dataset.deleteList);
        saveAll();
        renderProfileAndRailCounts();
        renderWorkspacePanel();
      });
    });
  }

  function renderWishlistTab(panel) {
    const items = studio.wishlist.map(getCourseById).filter(Boolean);
    panel.innerHTML = `
      <div class="ws-header"><h2>${t('tabWishlist')}</h2></div>
      ${
        items.length
          ? `<div class="studio-course-grid">${items.map((c) => renderCourseCardHtml(c, 'wish')).join('')}</div>`
          : `<div class="empty-panel">
               <h3>${pilot.lang === 'ms' ? 'Tiada kursus disimpan' : 'Your saved list is empty'}</h3>
               <p>${pilot.lang === 'ms' ? 'Simpan kursus untuk dilawati kemudian menggunakan menu ⋮.' : 'Bookmark courses you want to tackle next using the ⋮ menu on any card.'}</p>
               <button type="button" class="sc-btn sc-btn-plum" id="goAllFromWish">${t('tabAllCourses')}</button>
             </div>`
      }
    `;
    const btn = document.getElementById('goAllFromWish');
    if (btn) btn.addEventListener('click', () => switchDashboardTab('courses'));
  }

  function renderCertificationsTab(panel) {
    const owned = getOwnedCourses();
    const completed = owned.filter((c) => getCourseProgress(c).pct === 100);
    const inProg = owned.filter((c) => getCourseProgress(c).pct < 100);

    panel.innerHTML = `
      <div class="ws-header"><h2>${t('tabCertifications')}</h2></div>
      ${
        completed.length
          ? `<div class="studio-course-grid" style="margin-bottom:1.5rem;">
               ${completed
                 .map(
                   (c) => `
                   <div class="cert-card">
                     <div class="cert-seal">★</div>
                     <span class="modal-eyebrow">${pilot.lang === 'ms' ? 'SIJIL & PROJEK DISAHKAN' : 'VERIFIED CAPSTONE CREDENTIAL'}</span>
                     <h3 style="margin:0;font-family:var(--font-serif);color:var(--plum-950);">${c.title[pilot.lang]}</h3>
                     <p style="margin:0;font-size:0.82rem;color:var(--ink-700);">${c.projectDeliverable[pilot.lang]}</p>
                     <button type="button" class="sc-btn sc-btn-plum sc-btn-sm" data-view-cert="${c.id}">
                       ${pilot.lang === 'ms' ? 'Lihat Sijil' : 'View & Print Credential'}
                     </button>
                   </div>
                 `
                 )
                 .join('')}
             </div>`
          : `<div class="empty-panel" style="margin-bottom:1.5rem;">
               <h3>${pilot.lang === 'ms' ? 'Lengkapkan 100% kursus untuk membuka sijil projek anda' : 'Complete 100% of any course to unlock your Capstone Credential'}</h3>
               <p>${pilot.lang === 'ms' ? 'Setiap sijil SCTechLabs turut memaparkan projek AI atau startup sebenar yang telah anda bina.' : 'Every SCTechLabs credential verifies both course completion and your shipped AI or venture deliverable.'}</p>
             </div>`
      }

      <div class="collection-card">
        <h3 style="margin:0 0 0.85rem;font-family:var(--font-serif);color:var(--plum-950);">
          ${pilot.lang === 'ms' ? 'Laluan Sijil Sedang Berjalan' : 'Credentials in Progress'}
        </h3>
        ${inProg
          .slice(0, 4)
          .map((c) => {
            const p = getCourseProgress(c);
            return `
              <div class="reminder-item">
                <div>
                  <strong>${c.title[pilot.lang]}</strong>
                  <small>${p.doneCount}/${p.totalCount} ${pilot.lang === 'ms' ? 'pelajaran selesai' : 'lessons completed'} (${p.pct}%)</small>
                </div>
                <button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-launch-course="${c.id}">
                  ${t('continueCourse')}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    panel.querySelectorAll('[data-view-cert]').forEach((btn) => {
      btn.addEventListener('click', () => openCertificateModal(btn.dataset.viewCert));
    });
  }

  function renderArchivedTab(panel) {
    const items = studio.archived.map(getCourseById).filter(Boolean);
    panel.innerHTML = `
      <div class="ws-header"><h2>${t('tabArchived')}</h2></div>
      ${
        items.length
          ? `<div class="studio-course-grid">${items.map((c) => renderCourseCardHtml(c, 'arch')).join('')}</div>`
          : `<div class="empty-panel">
               <h3>${pilot.lang === 'ms' ? 'Tiada kursus diarkibkan' : 'No archived courses'}</h3>
               <p>${pilot.lang === 'ms' ? 'Kursus yang anda arkibkan akan muncul di sini dan boleh dipulihkan bila-bila masa.' : 'Courses you archive stay safe here and can be restored anytime.'}</p>
             </div>`
      }
    `;
  }

  function renderHabitStudioTab(panel) {
    const chk = pilot.launchChecklist;
    panel.innerHTML = `
      <div class="ws-header">
        <h2>${t('tabTools')}</h2>
        <button type="button" class="sc-btn sc-btn-coral sc-btn-sm" id="toolsAddSchedBtn">+ ${t('btnPlanStudy')}</button>
      </div>

      <div class="tools-grid">
        <div class="tool-box">
          <h3>${pilot.lang === 'ms' ? 'Jadual & Peringatan Belajar' : 'Learning Schedules & Calendar Sync'}</h3>
          <p>${t('schedDesc')}</p>
          ${
            studio.reminders.length === 0
              ? `<p style="font-size:0.84rem;color:var(--ink-500);">${pilot.lang === 'ms' ? 'Tiada peringatan dijadualkan lagi.' : 'No study reminders scheduled yet.'}</p>`
              : studio.reminders
                  .map((r) => {
                    const c = getCourseById(r.courseId);
                    return `
                      <div class="reminder-item">
                        <div>
                          <strong>${r.title}</strong>
                          <small>${c ? c.title[pilot.lang] : 'SCTechLabs Studio'} · ${r.days.join(', ')} @ ${r.time} (${r.duration}m)</small>
                        </div>
                        <div style="display:flex;gap:0.4rem;">
                          <button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-export-rem="${r.id}">.ics</button>
                          <button type="button" class="text-link-btn" data-del-rem="${r.id}">&times;</button>
                        </div>
                      </div>
                    `;
                  })
                  .join('')
          }

          <div style="margin-top:1.2rem;padding-top:1rem;border-top:1px solid var(--border);">
            <strong style="font-size:0.84rem;display:block;margin-bottom:0.5rem;">
              ${pilot.lang === 'ms' ? 'Sasaran Minit Mingguan:' : 'Weekly Minute Target:'}
            </strong>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              ${[15, 30, 45, 60]
                .map(
                  (m) =>
                    `<button type="button" class="day-chip ${studio.weeklyGoal === m ? 'active' : ''}" data-set-goal="${m}">${m} min</button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="tool-box">
          <h3>${pilot.lang === 'ms' ? 'Senarai Semak Belajar → Bina → Lancar' : 'Learn → Build → Launch Readiness'}</h3>
          <p>${pilot.lang === 'ms' ? 'Jejaki kemajuan daripada pelajaran pertama sehingga pelancaran produk sebenar.' : 'Track your journey from bilingual lessons to a shipped AI product and first users.'}</p>
          <label class="check-row">
            <input type="checkbox" data-launch-chk="learned" ${chk.learned ? 'checked' : ''} />
            <span>${pilot.lang === 'ms' ? '1. Belajar: Selesaikan modul teras dwibahasa' : '1. Learn: Complete core bilingual lessons'}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" data-launch-chk="built" ${chk.built ? 'checked' : ''} />
            <span>${pilot.lang === 'ms' ? '2. Bina: Siapkan alat AI / laman web / automasi' : '2. Build: Finish your working AI tool, site, or workflow'}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" data-launch-chk="deployed" ${chk.deployed ? 'checked' : ''} />
            <span>${pilot.lang === 'ms' ? '3. Terbit: Lancarkan prototaip di GitHub atau web' : '3. Ship: Publish live prototype on GitHub or the web'}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" data-launch-chk="pitched" ${chk.pitched ? 'checked' : ''} />
            <span>${pilot.lang === 'ms' ? '4. Lancar: Uji bersama pengguna pertama & sediakan pitch' : '4. Launch: Test with first users & prepare startup pitch'}</span>
          </label>
        </div>
      </div>
    `;

    document.getElementById('toolsAddSchedBtn').addEventListener('click', () => openSchedulerModal());
    panel.querySelectorAll('[data-del-rem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.reminders = studio.reminders.filter((r) => r.id !== btn.dataset.delRem);
        saveAll();
        renderAllDashboard();
      });
    });
    panel.querySelectorAll('[data-export-rem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rem = studio.reminders.find((r) => r.id === btn.dataset.exportRem);
        if (rem) downloadIcsFile(rem);
      });
    });
    panel.querySelectorAll('[data-set-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        studio.weeklyGoal = Number(btn.dataset.setGoal);
        saveAll();
        renderBentoCommandStrip();
        renderWorkspacePanel();
      });
    });
    panel.querySelectorAll('[data-launch-chk]').forEach((box) => {
      box.addEventListener('change', () => {
        pilot.launchChecklist[box.dataset.launchChk] = box.checked;
        saveAll();
      });
    });
  }

  function switchDashboardTab(tab) {
    studio.activeTab = tab;
    saveAll();
    closeMobileRail();
    renderAllDashboard();
  }

  function renderAllDashboard() {
    applyStaticI18n();
    renderProfileAndRailCounts();
    renderBentoCommandStrip();
    renderResumeSpotlight();
    renderWorkspacePanel();
  }

  // =====================================================================
  // VIEW 2: COURSE LEARNING STUDIO / PLAYER
  // =====================================================================
  function openCoursePlayer(courseId, specificLessonId = null) {
    const course = getCourseById(courseId);
    if (!course) return;

    stopPlayback();
    player.courseId = courseId;
    studio.lastAccessed[courseId] = Date.now();
    saveAll();

    const flat = getFlatLessons(course);
    const doneIds = pilot.completedLessons[courseId] || [];
    const chosen =
      flat.find((l) => l.id === specificLessonId) ||
      flat.find((l) => !doneIds.includes(l.id)) ||
      flat[0];

    player.lessonId = chosen ? chosen.id : null;
    player.currentSec = 0;
    player.totalSec = (chosen ? chosen.durationMin : 12) * 60;
    player.captionLang = pilot.lang;
    player.activeTab = 'overview';
    player.searchQuery = '';

    document.getElementById('dashboardView').hidden = true;
    document.getElementById('playerView').hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (window.location.hash !== `#course/${courseId}`) {
      history.replaceState(null, '', `#course/${courseId}`);
    }

    renderPlayerView();
  }

  function exitCoursePlayer() {
    stopPlayback();
    player.courseId = null;
    document.getElementById('playerView').hidden = true;
    document.getElementById('dashboardView').hidden = false;
    history.replaceState(null, '', window.location.pathname);
    renderAllDashboard();
  }

  function renderPlayerView() {
    const course = getCourseById(player.courseId);
    if (!course) return;
    applyStaticI18n();

    const prog = getCourseProgress(course);
    document.getElementById('ptTrackBadge').textContent = getStageLabel(course.stage);
    document.getElementById('ptCourseTitle').textContent = course.title[pilot.lang];

    const userRating = studio.ratings[course.id];
    document.getElementById('ptRateLabel').textContent = userRating
      ? t('yourRating', { n: userRating.stars })
      : t('leaveRating');

    document.getElementById('ptMiniRing').style.setProperty('--pct', `${prog.pct}%`);
    document.getElementById('ptProgressText').textContent = `${prog.pct}%`;

    // Progress Popover Content
    document.getElementById('ptProgressPopover').innerHTML = `
      <strong style="display:block;font-size:0.9rem;color:var(--plum-950);margin-bottom:0.25rem;">
        ${prog.doneCount} / ${prog.totalCount} ${pilot.lang === 'ms' ? 'pelajaran selesai' : 'lessons completed'}
      </strong>
      <div class="sc-prog-bar" style="margin:0.55rem 0;">
        <div class="sc-prog-fill" style="width:${prog.pct}%"></div>
      </div>
      <p style="margin:0.45rem 0 0;font-size:0.78rem;color:var(--ink-500);">
        ${
          prog.pct === 100
            ? pilot.lang === 'ms'
              ? 'Tahniah! Sijil Capstone anda sedia dilihat.'
              : 'Congratulations! Your Capstone Credential is unlocked.'
            : pilot.lang === 'ms'
            ? 'Lengkapkan semua pelajaran untuk membuka Sijil Capstone anda.'
            : 'Complete all lessons to unlock your verified Capstone Credential.'
        }
      </p>
      ${
        prog.pct === 100
          ? `<button type="button" class="sc-btn sc-btn-teal sc-btn-sm sc-btn-block" style="margin-top:0.7rem;" id="popCertBtn">View Credential</button>`
          : ''
      }
    `;
    const popCertBtn = document.getElementById('popCertBtn');
    if (popCertBtn) {
      popCertBtn.addEventListener('click', () => openCertificateModal(course.id));
    }

    renderSyllabusRail(course);
    renderTheaterStage(course);
    renderPlayerTabsBar(course);
    renderPlayerTabBody(course);
  }

  function renderSyllabusRail(course) {
    const details = window.getCourseStudioData(course);
    const prog = getCourseProgress(course);
    const doneIds = pilot.completedLessons[course.id] || [];
    const filterQ = (document.getElementById('syllabusQuickSearch').value || '').trim().toLowerCase();

    document.getElementById('syllabusStats').textContent = `${prog.doneCount} / ${prog.totalCount} ${
      pilot.lang === 'ms' ? 'pelajaran' : 'lessons'
    } (${prog.pct}%)`;
    document.getElementById('syllabusProgressFill').style.width = `${prog.pct}%`;

    const acc = document.getElementById('syllabusAccordion');
    acc.innerHTML = details.sections
      .map((sec) => {
        const visibleLessons = sec.lessons.filter((l) => {
          if (!filterQ) return true;
          return `${l.title.en} ${l.title.ms}`.toLowerCase().includes(filterQ);
        });
        if (visibleLessons.length === 0) return '';

        const secDone = sec.lessons.filter((l) => doneIds.includes(l.id)).length;
        const secMin = sec.lessons.reduce((sum, l) => sum + (l.durationMin || 10), 0);
        const isCollapsed = Boolean(player.collapsedSections[sec.id]) && !filterQ;

        return `
          <div class="syl-section">
            <button type="button" class="syl-sec-btn" data-toggle-sec="${sec.id}">
              <div>
                <strong>${sec.title[pilot.lang]}</strong>
                <div class="syl-sec-meta">
                  <span>${secDone}/${sec.lessons.length} · ${secMin} min</span>
                  ${sec.tag ? `<span class="syl-sec-tag">${sec.tag[pilot.lang]}</span>` : ''}
                </div>
              </div>
              <span>${isCollapsed ? '▾' : '▴'}</span>
            </button>
            ${
              isCollapsed
                ? ''
                : `<div class="syl-lessons">
                     ${visibleLessons
                       .map((les) => {
                         const active = les.id === player.lessonId;
                         const checked = doneIds.includes(les.id);
                         const unlocked = isLessonUnlocked(course.id, les.id);
                         const typeLabel = {
                           video: pilot.lang === 'ms' ? 'Video' : 'Video',
                           lab: pilot.lang === 'ms' ? 'Makmal' : 'Lab',
                           roleplay: pilot.lang === 'ms' ? 'Simulasi' : 'Role Play',
                           capstone: pilot.lang === 'ms' ? 'Projek' : 'Capstone',
                         }[les.type || 'video'];
                         return `
                           <div class="syl-lesson-row ${active ? 'active' : ''} ${unlocked ? '' : 'locked'}" data-select-lesson="${les.id}">
                             ${
                               unlocked
                                 ? `<input type="checkbox" class="syl-check" data-check-lesson="${les.id}" ${checked ? 'checked' : ''} aria-label="Mark complete" />`
                                 : `<span class="syl-lock-icon" title="Locked">🔒</span>`
                             }
                             <div class="syl-lesson-info">
                               <span>${les.title[pilot.lang]}</span>
                               <div class="syl-lesson-sub">
                                 <span class="type-chip ${les.type || 'video'}">${typeLabel}</span>
                                 <span>${les.durationMin} min</span>
                                 ${!unlocked ? `<span style="color:var(--coral-600);font-weight:700;">${pilot.lang === 'ms' ? 'Terkunci' : 'Locked'}</span>` : ''}
                               </div>
                             </div>
                           </div>
                         `;
                       })
                       .join('')}
                   </div>`
            }
          </div>
        `;
      })
      .join('');

    acc.querySelectorAll('[data-toggle-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.toggleSec;
        player.collapsedSections[sid] = !player.collapsedSections[sid];
        renderSyllabusRail(course);
      });
    });

    acc.querySelectorAll('[data-check-lesson]').forEach((chk) => {
      chk.addEventListener('click', (e) => e.stopPropagation());
      chk.addEventListener('change', () => {
        toggleLessonCompletion(course.id, chk.dataset.checkLesson, chk.checked);
      });
    });

    acc.querySelectorAll('[data-select-lesson]').forEach((row) => {
      row.addEventListener('click', () => {
        selectLesson(course, row.dataset.selectLesson);
      });
    });
  }

  function selectLesson(course, lessonId) {
    stopPlayback();
    const flat = getFlatLessons(course);
    const les = flat.find((l) => l.id === lessonId) || flat[0];
    if (!les) return;
    player.lessonId = les.id;
    player.currentSec = 0;
    player.totalSec = (les.durationMin || 12) * 60;
    renderSyllabusRail(course);
    renderTheaterStage(course);
    if (player.activeTab === 'notes') renderPlayerTabBody(course);
  }

  function toggleLessonCompletion(courseId, lessonId, forceVal = null) {
    const arr = pilot.completedLessons[courseId] || [];
    const exists = arr.includes(lessonId);
    const shouldBeDone = forceVal !== null ? forceVal : !exists;
    if (shouldBeDone && !exists) {
      arr.push(lessonId);
      addStudyMinutes(3);
    } else if (!shouldBeDone && exists) {
      const idx = arr.indexOf(lessonId);
      if (idx >= 0) arr.splice(idx, 1);
    }
    pilot.completedLessons[courseId] = arr;
    saveAll();
    const course = getCourseById(courseId);
    if (course) renderPlayerView();
  }

  function renderTheaterStage(course) {
    const flat = getFlatLessons(course);
    const idx = flat.findIndex((l) => l.id === player.lessonId);
    const les = flat[idx] || flat[0];
    if (!les) return;

    const doneIds = pilot.completedLessons[course.id] || [];
    const isDone = doneIds.includes(les.id);
    const unlocked = isLessonUnlocked(course.id, les.id);

    document.getElementById('stageSectionChip').textContent = les.sectionTitle[pilot.lang];
    document.getElementById('stageTypeChip').textContent = !unlocked
      ? pilot.lang === 'ms'
        ? '🔒 Modul Terkunci'
        : '🔒 Locked Module'
      : les.type === 'capstone'
      ? pilot.lang === 'ms'
        ? 'Projek Akhir'
        : 'Capstone Build'
      : les.type === 'lab'
      ? pilot.lang === 'ms'
        ? 'Makmal Praktikal'
        : 'Hands-On Lab'
      : les.type === 'roleplay'
      ? pilot.lang === 'ms'
        ? 'Simulasi Interaktif'
        : 'Interactive Role Play'
      : pilot.lang === 'ms'
      ? 'Pelajaran Dwibahasa'
      : 'Bilingual Lesson';

    document.getElementById('theaterDeliverableHint').textContent = `${
      pilot.lang === 'ms' ? 'Hasil Projek:' : 'Course Build:'
    } ${course.projectDeliverable[pilot.lang]}`;
    document.getElementById('theaterLessonTitle').textContent = les.title[pilot.lang];

    const actionCard = document.getElementById('theaterActionCard');
    const bigPlay = document.getElementById('bigPlayBtn');
    const capWrap = document.getElementById('theaterCaptions');

    if (!unlocked) {
      stopPlayback();
      bigPlay.hidden = true;
      capWrap.hidden = true;
      actionCard.innerHTML = `
        <div class="theater-lock-box">
          <h4>🔒 ${pilot.lang === 'ms' ? 'Buka Modul Penuh Kursus Ini' : 'Unlock the Full Course Modules'}</h4>
          <p>${
            pilot.lang === 'ms'
              ? `Akaun permulaan Gmail anda merangkumi 1 modul percuma. Buat bayaran sekali RM${course.priceRM} untuk membuka semua modul kursus ini, atau pilih Pas Seumur Hidup RM299 untuk semua 8 kursus.`
              : `Your Gmail starter account includes 1 free respective module. Pay RM${course.priceRM} once to unlock every module in this course, or choose the RM299 Lifetime Pass for all 8 courses.`
          }</p>
          <div class="theater-lock-actions">
            <button type="button" class="sc-btn sc-btn-teal sc-btn-sm" id="stageUnlockSingleBtn">
              ${pilot.lang === 'ms' ? `Buka Kursus Ini — RM${course.priceRM}` : `Unlock This Course — RM${course.priceRM}`}
            </button>
            <button type="button" class="sc-btn sc-btn-coral sc-btn-sm" id="stageUnlockLifetimeBtn">
              ${pilot.lang === 'ms' ? 'Pas Seumur Hidup — RM299' : 'Lifetime Pass — RM299'}
            </button>
          </div>
        </div>
      `;
      document.getElementById('stageUnlockSingleBtn').addEventListener('click', () => unlockSingleCourse(course.id));
      document.getElementById('stageUnlockLifetimeBtn').addEventListener('click', unlockLifetimePass);
    } else {
      bigPlay.hidden = false;
      actionCard.textContent = les.actionTip[pilot.lang];
      // Captions
      if (player.captionLang === 'off') {
        capWrap.hidden = true;
      } else {
        capWrap.hidden = false;
        document.getElementById('captionLangPill').textContent = player.captionLang === 'ms' ? 'BM' : 'EN';
        document.getElementById('captionText').textContent = les.script[player.captionLang] || les.script.en;
      }
    }

    document.querySelectorAll('.cap-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cap === player.captionLang);
    });

    // Transcript panel content
    document.getElementById('transcriptBody').innerHTML = unlocked
      ? `
        <div class="transcript-col">
          <strong>English (EN)</strong>
          <p style="margin:0;">${les.script.en}</p>
        </div>
        <div class="transcript-col">
          <strong>Bahasa Malaysia (BM)</strong>
          <p style="margin:0;">${les.script.ms}</p>
        </div>
      `
      : `<p style="margin:0;color:var(--ink-500);font-size:0.86rem;">${
          pilot.lang === 'ms' ? 'Buka kursus ini untuk membaca transkrip penuh.' : 'Unlock this course to read the full bilingual transcript.'
        }</p>`;

    // Complete button state
    const compBtn = document.getElementById('markCompleteBtn');
    compBtn.disabled = !unlocked;
    compBtn.textContent = isDone ? t('completedBtn') : `✓ ${t('markComplete')}`;
    compBtn.classList.toggle('done', isDone);

    // Prev / Next availability
    document.getElementById('prevLessonBtn').disabled = idx <= 0;
    document.getElementById('nextLessonBtn').disabled = idx >= flat.length - 1;

    updateTimeDisplay();
    updatePlayIcons();
  }

  function updateTimeDisplay() {
    document.getElementById('currentTimeDisplay').textContent = formatTime(player.currentSec);
    document.getElementById('totalTimeDisplay').textContent = formatTime(player.totalSec);
    const pct = player.totalSec ? Math.min(100, Math.round((player.currentSec / player.totalSec) * 100)) : 0;
    document.getElementById('lessonScrubber').value = pct;
  }

  function updatePlayIcons() {
    const playSvg = '<path d="M8 5.5v13l11-6.5-11-6.5Z"/>';
    const pauseSvg = '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
    document.getElementById('bigPlayIcon').innerHTML = player.isPlaying ? pauseSvg : playSvg;
    document.getElementById('ctrlPlayIcon').innerHTML = player.isPlaying ? pauseSvg : playSvg;
    document.getElementById('stagePlayingBadge').hidden = !player.isPlaying;
    document.getElementById('speedBtn').textContent = `${player.speed}x`;
  }

  function togglePlayback() {
    if (!isLessonUnlocked(player.courseId, player.lessonId)) {
      showToast(
        pilot.lang === 'ms'
          ? 'Modul ini terkunci. Buka kursus penuh atau Pas Seumur Hidup RM299.'
          : 'This module is locked. Unlock the full course or RM299 Lifetime Pass.'
      );
      return;
    }
    if (player.isPlaying) {
      stopPlayback();
    } else {
      player.isPlaying = true;
      updatePlayIcons();
      player.timerHandle = setInterval(() => {
        player.currentSec += player.speed;
        player.accumulatedSec += 1;
        // Every 15 real seconds of studio playback logs +1 course min to streak
        if (player.accumulatedSec >= 15) {
          player.accumulatedSec = 0;
          addStudyMinutes(1);
        }
        if (player.currentSec >= player.totalSec) {
          player.currentSec = player.totalSec;
          stopPlayback();
          toggleLessonCompletion(player.courseId, player.lessonId, true);
          showToast(
            pilot.lang === 'ms' ? 'Pelajaran ditanda selesai!' : 'Lesson completed & logged!'
          );
        }
        updateTimeDisplay();
      }, 1000);
    }
  }

  function stopPlayback() {
    player.isPlaying = false;
    if (player.timerHandle) {
      clearInterval(player.timerHandle);
      player.timerHandle = null;
    }
    updatePlayIcons();
  }

  // Player Workspace Tabs
  function renderPlayerTabsBar(course) {
    const courseNotes = studio.notes[course.id] || [];
    document.getElementById('notesTabCount').textContent = courseNotes.length;
    document.querySelectorAll('.seg-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ptab === player.activeTab);
    });
  }

  function renderPlayerTabBody(course) {
    const container = document.getElementById('playerTabContent');
    const details = window.getCourseStudioData(course);
    const flat = getFlatLessons(course);
    const tab = player.activeTab;

    if (tab === 'overview') {
      const totalMins = flat.reduce((s, l) => s + (l.durationMin || 10), 0);
      const hrs = Math.floor(totalMins / 60);
      const remM = totalMins % 60;
      const totalDurLabel = hrs > 0 ? `${hrs}h ${remM}m` : `${remM} min`;
      const instInitials = course.instructor.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('');

      container.innerHTML = `
        <div class="overview-asymmetric">
          <div>
            <h3 class="ov-headline">${details.headline[pilot.lang]}</h3>
            <div class="ov-metrics-strip">
              <div class="ov-metric-pill">
                <strong>★ ${course.rating}</strong>
                <span>${course.reviews} ${pilot.lang === 'ms' ? 'ulasan' : 'ratings'}</span>
              </div>
              <div class="ov-metric-pill">
                <strong>${details.students.toLocaleString()}</strong>
                <span>${pilot.lang === 'ms' ? 'Pelajar' : 'Learners'}</span>
              </div>
              <div class="ov-metric-pill">
                <strong>${totalDurLabel}</strong>
                <span>${flat.length} ${pilot.lang === 'ms' ? 'pelajaran' : 'lessons'}</span>
              </div>
              <div class="ov-metric-pill">
                <strong>EN & BM</strong>
                <span>${pilot.lang === 'ms' ? 'Kemas kini' : 'Updated'} ${details.lastUpdated[pilot.lang]}</span>
              </div>
            </div>

            <div class="ov-inline-habit">
              <div>
                <strong style="display:block;color:var(--plum-950);font-size:0.92rem;">${t('habitTitle')}</strong>
                <span style="font-size:0.8rem;color:var(--ink-700);">${t('habitDesc')}</span>
              </div>
              <button type="button" class="sc-btn sc-btn-coral sc-btn-sm" id="ovSchedBtn">${t('habitCta')}</button>
            </div>

            <div class="ov-block">
              <h4>${pilot.lang === 'ms' ? 'Gambaran Keseluruhan' : 'Course Overview'}</h4>
              ${details.description[pilot.lang].map((p) => `<p>${p}</p>`).join('')}
            </div>

            <div class="ov-block">
              <h4>${t('whatYouLearn')}</h4>
              <ul class="ov-checklist">
                ${details.whatYouLearn[pilot.lang].map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </div>

            ${
              studio.overviewExpanded
                ? `
                  <div class="ov-block">
                    <h4>${t('ifYouSkip')}</h4>
                    <ul class="ov-checklist warn">
                      ${details.skipConsequences[pilot.lang].map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="ov-block">
                    <h4>${t('afterCourse')}</h4>
                    <ul class="ov-checklist">
                      ${details.afterCourse[pilot.lang].map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="ov-block">
                    <h4>${t('prerequisites')}</h4>
                    <ul class="ov-checklist">
                      ${details.prerequisites[pilot.lang].map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>

                  <div class="ov-block">
                    <h4>${t('whoFor')}</h4>
                    <ul class="ov-checklist">
                      ${details.audience[pilot.lang].map((item) => `<li>${item}</li>`).join('')}
                    </ul>
                  </div>
                `
                : ''
            }

            <button type="button" class="sc-btn sc-btn-outline sc-btn-sm" id="toggleOvExpandBtn">
              ${studio.overviewExpanded ? t('showLess') : t('showMore')}
            </button>
          </div>

          <aside class="ov-side-stack">
            <div class="snapshot-card">
              <h4>${t('byTheNumbers')}</h4>
              <div class="snapshot-list">
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Tahap' : 'Skill level'}</span><strong>${course.level === 'beginner' ? (pilot.lang === 'ms' ? 'Asas' : 'Beginner') : (pilot.lang === 'ms' ? 'Pertengahan' : 'Intermediate')}</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Pelajar' : 'Learners'}</span><strong>${details.students.toLocaleString()}</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Bahasa' : 'Languages'}</span><strong>English & Bahasa Malaysia</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Kapsyen' : 'Captions'}</span><strong>EN & BM</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Pelajaran' : 'Lectures'}</span><strong>${flat.length}</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Jumlah Tempoh' : 'Total Studio Time'}</span><strong>${totalDurLabel}</strong></div>
                <div class="snapshot-row"><span>${pilot.lang === 'ms' ? 'Akses' : 'Access'}</span><strong>Web, iOS & Android · Lifetime</strong></div>
              </div>
            </div>

            <div class="instructor-spot-card">
              <h4>${t('instructorTitle')}</h4>
              <div class="inst-header">
                <div class="inst-avatar">${instInitials}</div>
                <div>
                  <strong>${course.instructor.name}</strong>
                  <small>${pilot.lang === 'ms' ? course.instructor.roleMs : course.instructor.roleEn}</small>
                </div>
              </div>
              <p>${details.instructorBio[pilot.lang]}</p>
            </div>
          </aside>
        </div>
      `;

      document.getElementById('ovSchedBtn').addEventListener('click', () => openSchedulerModal(course.id));
      document.getElementById('toggleOvExpandBtn').addEventListener('click', () => {
        studio.overviewExpanded = !studio.overviewExpanded;
        saveAll();
        renderPlayerTabBody(course);
      });
      return;
    }

    if (tab === 'notes') {
      const allNotes = studio.notes[course.id] || [];
      const visibleNotes =
        player.notesFilter === 'lesson'
          ? allNotes.filter((n) => n.lessonId === player.lessonId)
          : allNotes;

      container.innerHTML = `
        <form class="note-composer" id="noteComposerForm">
          <div class="note-composer-top">
            <span class="timestamp-pill">⏱ ${formatTime(player.currentSec)}</span>
            <div style="display:flex;gap:0.4rem;align-items:center;">
              <select id="noteTagSelect" style="border:1px solid var(--border);border-radius:999px;padding:0.28rem 0.7rem;font-size:0.78rem;font-weight:700;background:#fff;">
                <option value="Insight">Insight</option>
                <option value="Prompt">Prompt</option>
                <option value="Action">Action Item</option>
              </select>
              <select id="notesFilterSelect" style="border:1px solid var(--border);border-radius:999px;padding:0.28rem 0.7rem;font-size:0.78rem;font-weight:700;background:#fff;">
                <option value="lesson" ${player.notesFilter === 'lesson' ? 'selected' : ''}>${pilot.lang === 'ms' ? 'Pelajaran Semasa' : 'Current Lesson'}</option>
                <option value="all" ${player.notesFilter === 'all' ? 'selected' : ''}>${pilot.lang === 'ms' ? 'Semua Pelajaran' : 'All Lessons'}</option>
              </select>
            </div>
          </div>
          <textarea id="noteInputBox" rows="3" required placeholder="${
            pilot.lang === 'ms'
              ? 'Tulis nota, idea prompt, atau langkah projek pada cap masa ini...'
              : 'Capture a key takeaway, prompt formula, or build note at this timestamp...'
          }"></textarea>
          <button type="submit" class="sc-btn sc-btn-plum sc-btn-sm">${
            pilot.lang === 'ms' ? 'Simpan Nota' : 'Save Timestamped Note'
          }</button>
        </form>

        ${
          visibleNotes.length === 0
            ? `<p style="color:var(--ink-500);font-size:0.88rem;">${
                pilot.lang === 'ms'
                  ? 'Tiada nota lagi di sini. Tambah nota pertama anda di atas!'
                  : 'No notes here yet. Capture your first timestamped note above!'
              }</p>`
            : visibleNotes
                .map((n) => {
                  const lesObj = flat.find((l) => l.id === n.lessonId);
                  return `
                    <div class="note-card">
                      <div class="note-card-head">
                        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                          <button type="button" class="note-seek-btn" data-seek-lesson="${n.lessonId}" data-seek-sec="${n.timestampSec}">
                            ▶ ${formatTime(n.timestampSec)}
                          </button>
                          <span class="type-chip lab">${n.tag}</span>
                          <small style="color:var(--ink-500);font-weight:600;">${lesObj ? lesObj.title[pilot.lang] : ''}</small>
                        </div>
                        <button type="button" class="text-link-btn" data-del-note="${n.id}">
                          ${pilot.lang === 'ms' ? 'Padam' : 'Delete'}
                        </button>
                      </div>
                      <p>${n.text}</p>
                    </div>
                  `;
                })
                .join('')
        }
      `;

      document.getElementById('notesFilterSelect').addEventListener('change', (e) => {
        player.notesFilter = e.target.value;
        renderPlayerTabBody(course);
      });

      document.getElementById('noteComposerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const text = document.getElementById('noteInputBox').value.trim();
        if (!text) return;
        const tag = document.getElementById('noteTagSelect').value;
        if (!studio.notes[course.id]) studio.notes[course.id] = [];
        studio.notes[course.id].unshift({
          id: `note-${Date.now()}`,
          lessonId: player.lessonId,
          timestampSec: Math.floor(player.currentSec),
          tag,
          text,
          createdAt: new Date().toLocaleDateString(),
        });
        saveAll();
        renderPlayerTabsBar(course);
        renderPlayerTabBody(course);
        showToast(pilot.lang === 'ms' ? 'Nota disimpan!' : 'Timestamped note saved!');
      });

      container.querySelectorAll('[data-seek-sec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetLes = btn.dataset.seekLesson;
          if (targetLes !== player.lessonId) selectLesson(course, targetLes);
          player.currentSec = Number(btn.dataset.seekSec);
          updateTimeDisplay();
        });
      });

      container.querySelectorAll('[data-del-note]').forEach((btn) => {
        btn.addEventListener('click', () => {
          studio.notes[course.id] = (studio.notes[course.id] || []).filter(
            (n) => n.id !== btn.dataset.delNote
          );
          saveAll();
          renderPlayerTabsBar(course);
          renderPlayerTabBody(course);
        });
      });
      return;
    }

    if (tab === 'announcements') {
      container.innerHTML = details.announcements
        .map(
          (a) => `
          <article class="announce-card">
            <small style="color:var(--teal-600);font-weight:800;">${course.instructor.name} · ${a.date[pilot.lang]}</small>
            <h4>${a.title[pilot.lang]}</h4>
            <p>${a.body[pilot.lang]}</p>
          </article>
        `
        )
        .join('');
      return;
    }

    if (tab === 'reviews') {
      const userRev = studio.ratings[course.id];
      const allRevs = [
        ...(userRev
          ? [
              {
                name: (pilot.user && pilot.user.name) || 'You',
                role: pilot.lang === 'ms' ? 'Ulasan Anda' : 'Your Review',
                rating: userRev.stars,
                date: { en: 'Just now', ms: 'Baru sahaja' },
                text: { en: userRev.comment || 'Great practical course!', ms: userRev.comment || 'Kursus praktikal yang hebat!' },
              },
            ]
          : []),
        ...details.sampleReviews,
      ];

      container.innerHTML = `
        <div class="reviews-summary">
          <div class="rev-big-score">
            <strong>${course.rating}</strong>
            <div class="stars-gold">★★★★★</div>
            <small style="color:var(--ink-500);">${course.reviews} ${pilot.lang === 'ms' ? 'ulasan' : 'ratings'}</small>
            <div style="margin-top:0.65rem;">
              <button type="button" class="sc-btn sc-btn-plum sc-btn-sm" id="revWriteBtn">
                ${userRev ? (pilot.lang === 'ms' ? 'Kemaskini Ulasan' : 'Edit Your Review') : t('leaveRating')}
              </button>
            </div>
          </div>
          <div class="rev-bars">
            ${[
              [5, 86],
              [4, 11],
              [3, 2],
              [2, 1],
              [1, 0],
            ]
              .map(
                ([star, pct]) => `
                <div class="rev-bar-row">
                  <span>${star}★</span>
                  <div class="rev-track"><div style="width:${pct}%"></div></div>
                  <span>${pct}%</span>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        ${allRevs
          .map(
            (r) => `
            <article class="review-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;gap:0.5rem;">
                <div>
                  <strong style="color:var(--plum-950);">${r.name}</strong>
                  <small style="color:var(--ink-500);margin-left:0.4rem;">${r.role}</small>
                </div>
                <span style="color:var(--gold-500);font-weight:800;">${'★'.repeat(r.rating)}</span>
              </div>
              <p>${r.text[pilot.lang] || r.text.en}</p>
            </article>
          `
          )
          .join('')}
      `;

      document.getElementById('revWriteBtn').addEventListener('click', () => openRatingModal(course.id));
      return;
    }

    if (tab === 'tools') {
      const courseRems = studio.reminders.filter((r) => r.courseId === course.id);
      const chk = pilot.launchChecklist;
      container.innerHTML = `
        <div class="tools-grid">
          <div class="tool-box">
            <h3>${pilot.lang === 'ms' ? 'Peringatan Belajar Kursus Ini' : 'Study Schedule for This Course'}</h3>
            <p>${t('schedDesc')}</p>
            <button type="button" class="sc-btn sc-btn-coral sc-btn-sm" id="ptSchedNowBtn" style="margin-bottom:1rem;">+ ${t('btnPlanStudy')}</button>
            ${
              courseRems.length === 0
                ? `<p style="font-size:0.84rem;color:var(--ink-500);">${pilot.lang === 'ms' ? 'Belum ada jadual khusus untuk kursus ini.' : 'No reminder set for this course yet.'}</p>`
                : courseRems
                    .map(
                      (r) => `
                      <div class="reminder-item">
                        <div>
                          <strong>${r.title}</strong>
                          <small>${r.days.join(', ')} @ ${r.time} (${r.duration}m)</small>
                        </div>
                        <button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-ics-pt="${r.id}">.ics</button>
                      </div>
                    `
                    )
                    .join('')
            }
          </div>

          <div class="tool-box">
            <h3>${pilot.lang === 'ms' ? 'Pelancar Projek Akhir' : 'Capstone Launchpad Checklist'}</h3>
            <p>${course.projectDeliverable[pilot.lang]}</p>
            <label class="check-row"><input type="checkbox" data-pt-chk="learned" ${chk.learned ? 'checked' : ''} /><span>${pilot.lang === 'ms' ? '1. Belajar: Fahami konsep teras' : '1. Learn: Complete core lessons'}</span></label>
            <label class="check-row"><input type="checkbox" data-pt-chk="built" ${chk.built ? 'checked' : ''} /><span>${pilot.lang === 'ms' ? '2. Bina: Siapkan hasil projek' : '2. Build: Finish capstone project'}</span></label>
            <label class="check-row"><input type="checkbox" data-pt-chk="deployed" ${chk.deployed ? 'checked' : ''} /><span>${pilot.lang === 'ms' ? '3. Terbit: Kongsi pautan aktif' : '3. Ship: Publish live demo / repo'}</span></label>
            <label class="check-row"><input type="checkbox" data-pt-chk="pitched" ${chk.pitched ? 'checked' : ''} /><span>${pilot.lang === 'ms' ? '4. Lancar: Uji dengan pengguna pertama' : '4. Launch: Test with first real users'}</span></label>
          </div>
        </div>
      `;

      document.getElementById('ptSchedNowBtn').addEventListener('click', () => openSchedulerModal(course.id));
      container.querySelectorAll('[data-ics-pt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rem = studio.reminders.find((r) => r.id === btn.dataset.icsPt);
          if (rem) downloadIcsFile(rem);
        });
      });
      container.querySelectorAll('[data-pt-chk]').forEach((box) => {
        box.addEventListener('change', () => {
          pilot.launchChecklist[box.dataset.ptChk] = box.checked;
          saveAll();
        });
      });
      return;
    }

    if (tab === 'search') {
      const q = player.searchQuery.trim().toLowerCase();
      const hits = [];
      if (q) {
        flat.forEach((l) => {
          const hay = `${l.title.en} ${l.title.ms} ${l.script.en} ${l.script.ms} ${l.actionTip.en} ${l.actionTip.ms}`.toLowerCase();
          if (hay.includes(q)) {
            hits.push({ kind: 'Lesson', lessonId: l.id, title: l.title[pilot.lang], snippet: l.script[pilot.lang] });
          }
        });
        (studio.notes[course.id] || []).forEach((n) => {
          if (n.text.toLowerCase().includes(q)) {
            hits.push({ kind: 'Note', lessonId: n.lessonId, sec: n.timestampSec, title: `Note @ ${formatTime(n.timestampSec)}`, snippet: n.text });
          }
        });
      }

      container.innerHTML = `
        <div class="course-search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="9" r="6"/><path d="m17 17-3.5-3.5"/></svg>
          <input type="search" id="inCourseSearchInput" value="${player.searchQuery}" placeholder="${
            pilot.lang === 'ms'
              ? 'Cari dalam pelajaran, kapsyen EN/BM, dan nota anda...'
              : 'Search across lessons, EN/BM transcripts, and your notes...'
          }" />
        </div>
        ${
          !q
            ? `<p style="color:var(--ink-500);font-size:0.86rem;">${
                pilot.lang === 'ms' ? 'Taip kata kunci seperti "prompt", "GitHub", atau "PDF".' : 'Type a keyword like "prompt", "GitHub", or "citation" to jump straight to that moment.'
              }</p>`
            : hits.length === 0
            ? `<p style="color:var(--ink-500);font-size:0.86rem;">${pilot.lang === 'ms' ? 'Tiada padanan ditemui.' : 'No matching lessons or notes found.'}</p>`
            : hits
                .map(
                  (h) => `
                  <div class="search-hit" data-jump-les="${h.lessonId}" data-jump-sec="${h.sec || 0}">
                    <div>
                      <span class="type-chip ${h.kind === 'Note' ? 'capstone' : 'lab'}">${h.kind}</span>
                      <strong style="display:block;margin:0.25rem 0 0.2rem;color:var(--plum-950);">${h.title}</strong>
                      <small style="color:var(--ink-500);">${h.snippet.slice(0, 140)}...</small>
                    </div>
                    <span style="font-weight:800;color:var(--teal-600);">→</span>
                  </div>
                `
                )
                .join('')
        }
      `;

      const inp = document.getElementById('inCourseSearchInput');
      inp.addEventListener('input', (e) => {
        player.searchQuery = e.target.value;
        renderPlayerTabBody(course);
        const ref = document.getElementById('inCourseSearchInput');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });

      container.querySelectorAll('[data-jump-les]').forEach((el) => {
        el.addEventListener('click', () => {
          selectLesson(course, el.dataset.jumpLes);
          if (Number(el.dataset.jumpSec) > 0) {
            player.currentSec = Number(el.dataset.jumpSec);
            updateTimeDisplay();
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }
  }

  // =====================================================================
  // MODALS (Rating, Collections, Scheduler + .ics, Share, Certificate)
  // =====================================================================
  function openRatingModal(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    modalTargetCourseId = courseId;
    const existing = studio.ratings[courseId];
    pendingStarValue = existing ? existing.stars : 5;

    document.getElementById('ratingModalCourseTitle').textContent = course.title[pilot.lang];
    document.getElementById('ratingCommentInput').value = existing ? existing.comment || '' : '';
    syncStarPickerUI();
    document.getElementById('ratingModal').hidden = false;
  }

  function syncStarPickerUI() {
    const labels =
      pilot.lang === 'ms'
        ? ['', 'Perlu penambahbaikan', 'Sederhana', 'Baik', 'Sangat baik', 'Cemerlang — sangat praktikal!']
        : ['', 'Needs improvement', 'Fair', 'Good', 'Very good', 'Outstanding — super practical!'];
    document.querySelectorAll('#starPicker .star-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.star) <= pendingStarValue);
    });
    document.getElementById('starRatingLabel').textContent = labels[pendingStarValue] || '';
  }

  function openListModal(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    modalTargetCourseId = courseId;
    document.getElementById('listModalTitle').textContent = course.title[pilot.lang];
    renderListModalChecks();
    document.getElementById('listModal').hidden = false;
  }

  function renderListModalChecks() {
    const wrap = document.getElementById('listModalCheckboxes');
    if (studio.lists.length === 0) {
      wrap.innerHTML = `<p style="font-size:0.84rem;color:var(--ink-500);margin:0;">${
        pilot.lang === 'ms' ? 'Cipta koleksi pertama anda di bawah.' : 'Create your first collection below.'
      }</p>`;
      return;
    }
    wrap.innerHTML = studio.lists
      .map((l) => {
        const checked = l.courseIds.includes(modalTargetCourseId);
        return `
          <label class="check-row">
            <input type="checkbox" data-list-toggle="${l.id}" ${checked ? 'checked' : ''} />
            <span><strong>${l.name}</strong> (${l.courseIds.length})</span>
          </label>
        `;
      })
      .join('');

    wrap.querySelectorAll('[data-list-toggle]').forEach((box) => {
      box.addEventListener('change', () => {
        const list = studio.lists.find((l) => l.id === box.dataset.listToggle);
        if (!list) return;
        if (box.checked) {
          if (!list.courseIds.includes(modalTargetCourseId)) list.courseIds.push(modalTargetCourseId);
        } else {
          list.courseIds = list.courseIds.filter((id) => id !== modalTargetCourseId);
        }
        saveAll();
        renderProfileAndRailCounts();
        if (studio.activeTab === 'lists') renderWorkspacePanel();
      });
    });
  }

  function openSchedulerModal(preselectCourseId = null) {
    const sel = document.getElementById('schedCourseSelect');
    sel.innerHTML = getOwnedCourses()
      .map(
        (c) =>
          `<option value="${c.id}" ${c.id === preselectCourseId ? 'selected' : ''}>${c.title[pilot.lang]}</option>`
      )
      .join('');
    document.getElementById('schedTitleInput').value =
      pilot.lang === 'ms' ? 'Sesi Bina AI Mingguan' : 'Weekly AI Build Sprint';
    document.getElementById('schedulerModal').hidden = false;
  }

  function buildScheduleFromForm() {
    const days = [...document.querySelectorAll('#schedDaysGroup .day-chip.active')].map(
      (b) => b.dataset.day
    );
    return {
      id: `rem-${Date.now()}`,
      title: document.getElementById('schedTitleInput').value.trim() || 'SCTechLabs Study Session',
      courseId: document.getElementById('schedCourseSelect').value,
      time: document.getElementById('schedTimeInput').value || '20:30',
      duration: Number(document.getElementById('schedDurationSelect').value) || 30,
      days: days.length ? days : ['Tue', 'Thu'],
    };
  }

  function downloadIcsFile(rem) {
    const course = getCourseById(rem.courseId);
    const dayMap = { Mon: 'MO', Tue: 'TU', Wed: 'WE', Thu: 'TH', Fri: 'FR', Sat: 'SA', Sun: 'SU' };
    const byDay = rem.days.map((d) => dayMap[d] || 'TU').join(',');
    const [hh, mm] = (rem.time || '20:30').split(':').map(Number);
    const start = new Date();
    start.setHours(hh, mm, 0, 0);
    const end = new Date(start.getTime() + rem.duration * 60000);
    const fmtIcs = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//SCTechLabs//Learner Studio//EN',
      'BEGIN:VEVENT',
      `UID:${rem.id}@sctechlabs.github.io`,
      `DTSTAMP:${fmtIcs(new Date())}`,
      `DTSTART:${fmtIcs(start)}`,
      `DTEND:${fmtIcs(end)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`,
      `SUMMARY:SCTechLabs Study — ${rem.title}`,
      `DESCRIPTION:Focus course: ${course ? course.title.en : 'SCTechLabs Learner Studio'} (https://sctechlabs.github.io/dashboard.html)`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sctechlabs-study-rhythm.ics';
    a.click();
    URL.revokeObjectURL(url);
    showToast(pilot.lang === 'ms' ? 'Fail kalendar (.ics) dimuat turun!' : 'Calendar reminder (.ics) downloaded!');
  }

  function openShareModal(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    document.getElementById('shareModalTitle').textContent = course.title[pilot.lang];
    const url = `${window.location.origin}${window.location.pathname}#course/${course.id}`;
    document.getElementById('shareUrlInput').value = url;
    document.getElementById('shareModal').hidden = false;
  }

  function openCertificateModal(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    const learnerName = (pilot.user && pilot.user.name) || 'SCTechLabs Builder';
    document.getElementById('certPreviewBody').innerHTML = `
      <div class="cert-frame">
        <img src="assets/images/logo.jpg" alt="SCTechLabs Logo" class="cert-logo-img" />
        <span class="cert-kicker">SCTECHLABS · VERIFIED CAPSTONE CREDENTIAL</span>
        <h2>${learnerName}</h2>
        <p style="margin:0.25rem 0;color:var(--ink-500);font-size:0.86rem;">
          ${pilot.lang === 'ms' ? 'telah berjaya menamatkan trek praktikal dwibahasa' : 'has successfully completed the practical bilingual track'}
        </p>
        <div class="cert-course">${course.title[pilot.lang]}</div>
        <p style="font-size:0.84rem;color:var(--teal-700);font-weight:700;margin:0.5rem 0 1.2rem;">
          ${pilot.lang === 'ms' ? 'Hasil Projek:' : 'Verified Build:'} ${course.projectDeliverable[pilot.lang]}
        </p>
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--ink-500);border-top:1px solid var(--border);padding-top:0.8rem;">
          <span>Mentor: ${course.instructor.name}</span>
          <span>sctechlabs.github.io</span>
        </div>
      </div>
      <div style="margin-top:1rem;text-align:right;">
        <button type="button" class="sc-btn sc-btn-plum sc-btn-sm" onclick="window.print()">
          ${pilot.lang === 'ms' ? 'Cetak / Simpan PDF' : 'Print / Save PDF'}
        </button>
      </div>
    `;
    document.getElementById('certModal').hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function closeMobileRail() {
    document.getElementById('studioRail').classList.remove('open');
    document.getElementById('railBackdrop').hidden = true;
  }

  // =====================================================================
  // WIRE EVENTS & BOOT
  // =====================================================================
  function initEvents() {
    // Mobile rail toggle (top bar + bottom nav More button)
    const openMobileRail = () => {
      document.getElementById('studioRail').classList.add('open');
      document.getElementById('railBackdrop').hidden = false;
    };
    document.getElementById('openMobileRailBtn').addEventListener('click', openMobileRail);
    const moreBtn = document.getElementById('bottomNavMoreBtn');
    if (moreBtn) moreBtn.addEventListener('click', openMobileRail);
    document.getElementById('closeMobileRailBtn').addEventListener('click', closeMobileRail);
    document.getElementById('railBackdrop').addEventListener('click', closeMobileRail);

    // Rail & mobile bottom nav tab switching
    document.querySelectorAll('.rail-item[data-tab], .mobile-bnav-item[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchDashboardTab(btn.dataset.tab));
    });

    // Bilingual switchers
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        pilot.lang = btn.dataset.lang;
        player.captionLang = pilot.lang;
        saveAll();
        if (!pilot.user) {
          renderAuthGate();
        } else if (player.courseId) {
          renderPlayerView();
        } else {
          renderAllDashboard();
        }
        showToast(pilot.lang === 'ms' ? 'Bahasa ditukar ke Bahasa Malaysia' : 'Language switched to English');
      });
    });

    // Dashboard Sign Out & Rail Lifetime Pass Upgrade
    document.getElementById('studioSignOutBtn').addEventListener('click', () => {
      if (window.SCAuth) window.SCAuth.signOut();
      pilot.user = null;
      window.location.href = 'index.html';
    });
    document.getElementById('railUpgradeLifetimeBtn').addEventListener('click', unlockLifetimePass);

    // Auth Gate controls (Gmail-only, no password)
    document.querySelectorAll('[data-gate-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gateMode = btn.dataset.gateMode;
        renderAuthGate();
      });
    });
    document.getElementById('gateAuthForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('gateNameInput').value.trim();
      const email = document.getElementById('gateEmailInput').value.trim();
      const starterEl = document.getElementById('gateStarterSelect');
      const starterCourseId = starterEl ? starterEl.value : COURSES[0].id;
      const res =
        gateMode === 'signup'
          ? window.SCAuth.signUp({ name, email, starterCourseId })
          : window.SCAuth.signIn({ email });
      if (!res.ok) {
        showGateError(res.error);
        return;
      }
      pilot = loadPilotState();
      enterAuthorizedStudio();
    });

    // Header Utility Dock (Quick Jump, Notifications, Messages, Account, Schedule)
    document.getElementById('quickScheduleBtn').addEventListener('click', () => openSchedulerModal());
    document.getElementById('quickCoursesBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = document.getElementById('quickCoursesPopover');
      const willOpen = pop.hidden;
      if (willOpen) renderQuickCoursesPopover();
      pop.hidden = !willOpen;
    });
    document.getElementById('openNotifBtn').addEventListener('click', () => {
      renderNotificationsDrawer();
      document.getElementById('notifDrawer').hidden = false;
    });
    document.getElementById('markAllNotifReadBtn').addEventListener('click', () => {
      studio.notifications.forEach((n) => (n.unread = false));
      saveAll();
      renderNotificationsDrawer();
      renderProfileAndRailCounts();
    });
    document.getElementById('openMsgHeaderBtn').addEventListener('click', () => switchDashboardTab('messages'));
    const toggleAccountPopover = (e) => {
      e.stopPropagation();
      const pop = document.getElementById('accountMenuPopover');
      const qp = document.getElementById('quickCoursesPopover');
      if (qp) qp.hidden = true;
      const willOpen = pop.hidden;
      if (willOpen) renderAccountMenuPopover();
      pop.hidden = !willOpen;
    };
    document.getElementById('openAccountHeaderBtn').addEventListener('click', toggleAccountPopover);
    const mobAvBtn = document.getElementById('mobileAvatarBtn');
    if (mobAvBtn) mobAvBtn.addEventListener('click', toggleAccountPopover);
    document.getElementById('railProfileBox').addEventListener('click', () => switchDashboardTab('account'));
    document.getElementById('railProfileBox').style.cursor = 'pointer';

    // Event delegation inside workspacePanel for course cards, ratings, dropdown menus
    document.getElementById('workspacePanel').addEventListener('click', (e) => {
      const menuTrigger = e.target.closest('[data-toggle-menu]');
      if (menuTrigger) {
        e.stopPropagation();
        const card = menuTrigger.closest('.sc-course-card');
        const dd = card.querySelector('.card-dropdown');
        const wasHidden = dd.hidden;
        document.querySelectorAll('.card-dropdown').forEach((el) => (el.hidden = true));
        dd.hidden = !wasHidden;
        return;
      }

      const menuAct = e.target.closest('.card-dropdown button[data-action]');
      if (menuAct) {
        e.stopPropagation();
        const cid = menuAct.dataset.cid;
        const act = menuAct.dataset.action;
        document.querySelectorAll('.card-dropdown').forEach((el) => (el.hidden = true));

        if (act === 'list') openListModal(cid);
        if (act === 'share') openShareModal(cid);
        if (act === 'wishlist') {
          if (studio.wishlist.includes(cid)) {
            studio.wishlist = studio.wishlist.filter((id) => id !== cid);
            showToast(pilot.lang === 'ms' ? 'Dibuang dari Disimpan.' : 'Removed from Saved Later.');
          } else {
            studio.wishlist.push(cid);
            showToast(pilot.lang === 'ms' ? 'Disimpan untuk kemudian!' : 'Saved to Wishlist!');
          }
          saveAll();
          renderProfileAndRailCounts();
          renderWorkspacePanel();
        }
        if (act === 'archive') {
          if (studio.archived.includes(cid)) {
            studio.archived = studio.archived.filter((id) => id !== cid);
            showToast(pilot.lang === 'ms' ? 'Kursus dipulihkan ke aktif.' : 'Course restored to Active.');
          } else {
            studio.archived.push(cid);
            showToast(pilot.lang === 'ms' ? 'Kursus diarkibkan.' : 'Course archived.');
          }
          saveAll();
          renderAllDashboard();
        }
        return;
      }

      const buyBtn = e.target.closest('[data-buy-single]');
      if (buyBtn) {
        e.stopPropagation();
        unlockSingleCourse(buyBtn.dataset.buySingle);
        return;
      }

      const rateBtn = e.target.closest('[data-open-rating]');
      if (rateBtn) {
        e.stopPropagation();
        openRatingModal(rateBtn.dataset.openRating);
        return;
      }

      const launch = e.target.closest('[data-launch-course]');
      if (launch) {
        openCoursePlayer(launch.dataset.launchCourse);
      }
    });

    // Click anywhere outside closes card dropdowns, quick jump & progress popover
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.card-menu-wrap')) {
        document.querySelectorAll('.card-dropdown').forEach((el) => (el.hidden = true));
      }
      if (!e.target.closest('.pt-progress-wrap')) {
        document.getElementById('ptProgressPopover').hidden = true;
      }
      if (!e.target.closest('.util-pop-wrap') && !e.target.closest('#mobileAvatarBtn')) {
        const qp = document.getElementById('quickCoursesPopover');
        if (qp) qp.hidden = true;
        const ap = document.getElementById('accountMenuPopover');
        if (ap) ap.hidden = true;
      }
    });

    // Player Topbar controls
    document.getElementById('exitPlayerBtn').addEventListener('click', exitCoursePlayer);
    document.getElementById('ptRateBtn').addEventListener('click', () => openRatingModal(player.courseId));
    document.getElementById('ptShareBtn').addEventListener('click', () => openShareModal(player.courseId));
    document.getElementById('ptProgressBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = document.getElementById('ptProgressPopover');
      pop.hidden = !pop.hidden;
    });

    const toggleSyl = () => {
      document.getElementById('playerLayout').classList.toggle('syllabus-collapsed');
    };
    document.getElementById('toggleSyllabusBtn').addEventListener('click', toggleSyl);
    document.getElementById('collapseSyllabusBtn').addEventListener('click', toggleSyl);

    document.getElementById('syllabusQuickSearch').addEventListener('input', () => {
      const c = getCourseById(player.courseId);
      if (c) renderSyllabusRail(c);
    });

    // Player Media Controls
    document.getElementById('bigPlayBtn').addEventListener('click', togglePlayback);
    document.getElementById('playPauseBtn').addEventListener('click', togglePlayback);
    document.getElementById('rewindBtn').addEventListener('click', () => {
      player.currentSec = Math.max(0, player.currentSec - 10);
      updateTimeDisplay();
    });
    document.getElementById('forwardBtn').addEventListener('click', () => {
      player.currentSec = Math.min(player.totalSec, player.currentSec + 10);
      updateTimeDisplay();
    });
    document.getElementById('speedBtn').addEventListener('click', () => {
      const speeds = [0.75, 1, 1.25, 1.5, 2];
      const next = speeds[(speeds.indexOf(player.speed) + 1) % speeds.length];
      player.speed = next;
      updatePlayIcons();
    });
    document.getElementById('lessonScrubber').addEventListener('input', (e) => {
      player.currentSec = Math.round((Number(e.target.value) / 100) * player.totalSec);
      updateTimeDisplay();
    });

    document.querySelectorAll('.cap-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        player.captionLang = btn.dataset.cap;
        const c = getCourseById(player.courseId);
        if (c) renderTheaterStage(c);
      });
    });

    document.getElementById('toggleTranscriptBtn').addEventListener('click', () => {
      const tr = document.getElementById('transcriptDrawer');
      tr.hidden = !tr.hidden;
    });
    document.getElementById('closeTranscriptBtn').addEventListener('click', () => {
      document.getElementById('transcriptDrawer').hidden = true;
    });

    document.getElementById('addQuickNoteBtn').addEventListener('click', () => {
      const c = getCourseById(player.courseId);
      if (!c) return;
      player.activeTab = 'notes';
      renderPlayerTabsBar(c);
      renderPlayerTabBody(c);
      const box = document.getElementById('noteInputBox');
      if (box) {
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        box.focus();
      }
    });

    document.getElementById('markCompleteBtn').addEventListener('click', () => {
      toggleLessonCompletion(player.courseId, player.lessonId);
    });

    document.getElementById('prevLessonBtn').addEventListener('click', () => {
      const c = getCourseById(player.courseId);
      if (!c) return;
      const flat = getFlatLessons(c);
      const idx = flat.findIndex((l) => l.id === player.lessonId);
      if (idx > 0) selectLesson(c, flat[idx - 1].id);
    });
    document.getElementById('nextLessonBtn').addEventListener('click', () => {
      const c = getCourseById(player.courseId);
      if (!c) return;
      const flat = getFlatLessons(c);
      const idx = flat.findIndex((l) => l.id === player.lessonId);
      if (idx >= 0 && idx < flat.length - 1) selectLesson(c, flat[idx + 1].id);
    });

    // Player Segmented Tabs
    document.querySelectorAll('.seg-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        player.activeTab = btn.dataset.ptab;
        const c = getCourseById(player.courseId);
        if (c) {
          renderPlayerTabsBar(c);
          renderPlayerTabBody(c);
        }
      });
    });

    // Rating Modal events
    document.querySelectorAll('#starPicker .star-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        pendingStarValue = Number(btn.dataset.star);
        syncStarPickerUI();
      });
    });
    document.getElementById('saveRatingBtn').addEventListener('click', () => {
      if (!modalTargetCourseId || !pendingStarValue) return;
      studio.ratings[modalTargetCourseId] = {
        stars: pendingStarValue,
        comment: document.getElementById('ratingCommentInput').value.trim(),
        date: new Date().toISOString(),
      };
      saveAll();
      closeModal('ratingModal');
      showToast(pilot.lang === 'ms' ? 'Terima kasih atas penilaian anda!' : 'Thanks! Your rating has been saved.');
      if (player.courseId) renderPlayerView();
      else renderAllDashboard();
    });

    // Collections Modal inline create
    document.getElementById('createListInlineForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newListNameInput').value.trim();
      if (!name) return;
      studio.lists.push({
        id: `list-${Date.now()}`,
        name,
        courseIds: modalTargetCourseId ? [modalTargetCourseId] : [],
      });
      document.getElementById('newListNameInput').value = '';
      saveAll();
      renderListModalChecks();
      renderProfileAndRailCounts();
    });

    // Scheduler Modal events
    document.querySelectorAll('#schedDaysGroup .day-chip').forEach((btn) => {
      btn.addEventListener('click', () => btn.classList.toggle('active'));
    });
    document.getElementById('schedulerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const rem = buildScheduleFromForm();
      studio.reminders.unshift(rem);
      studio.dismissedHabitCard = false;
      saveAll();
      closeModal('schedulerModal');
      showToast(pilot.lang === 'ms' ? 'Jadual belajar disimpan!' : 'Study schedule saved!');
      if (player.courseId) renderPlayerView();
      else renderAllDashboard();
    });
    document.getElementById('downloadIcsBtn').addEventListener('click', () => {
      downloadIcsFile(buildScheduleFromForm());
    });

    // Share copy
    document.getElementById('copyShareUrlBtn').addEventListener('click', () => {
      const inp = document.getElementById('shareUrlInput');
      inp.select();
      navigator.clipboard?.writeText(inp.value).catch(() => {});
      showToast(pilot.lang === 'ms' ? 'Pautan disalin!' : 'Course link copied!');
    });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.sc-modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.hidden = true;
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['ratingModal', 'listModal', 'schedulerModal', 'shareModal', 'certModal', 'notifDrawer'].forEach(closeModal);
      }
    });
  }

  function showGateError(code) {
    const err = document.getElementById('gateErrorMsg');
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
    err.textContent = (msgs[pilot.lang] && msgs[pilot.lang][code]) || msgs.en.invalid_email;
    err.hidden = false;
  }

  function renderAuthGate() {
    applyStaticI18n();
    const isSignup = gateMode === 'signup';
    document.getElementById('authGateView').hidden = false;
    document.getElementById('dashboardView').hidden = true;
    document.getElementById('playerView').hidden = true;

    document.getElementById('gateTabSignin').classList.toggle('active', !isSignup);
    document.getElementById('gateTabSignup').classList.toggle('active', isSignup);
    document.getElementById('gateNameWrap').hidden = !isSignup;
    document.getElementById('gateNameInput').required = isSignup;
    const gStarterWrap = document.getElementById('gateStarterWrap');
    const gStarterSel = document.getElementById('gateStarterSelect');
    if (gStarterWrap) gStarterWrap.hidden = !isSignup;
    if (gStarterSel) {
      const prev = gStarterSel.value;
      gStarterSel.innerHTML = COURSES.map(
        (c) => `<option value="${c.id}">${c.title[pilot.lang]} (Module 1 Free)</option>`
      ).join('');
      if (prev) gStarterSel.value = prev;
    }
    document.getElementById('gateTitle').textContent = isSignup ? t('gateTitleSignup') : t('gateTitleSignin');
    document.getElementById('gateDesc').textContent = isSignup ? t('gateDescSignup') : t('gateDescSignin');
    const gSubmitTxt = document.getElementById('gateSubmitText');
    if (gSubmitTxt) gSubmitTxt.textContent = isSignup ? t('gateSubmitSignup') : t('gateGmailBtn');
    document.getElementById('gateErrorMsg').hidden = true;

    const gsiSlot = document.getElementById('gateGoogleGsiSlot');
    if (window.SCAuth && gsiSlot) {
      window.SCAuth.initGoogleIdentity(gsiSlot, () => {
        pilot = loadPilotState();
        enterAuthorizedStudio();
      });
    }

    const savedWrap = document.getElementById('gateSavedGmails');
    if (savedWrap && window.SCAuth) {
      const saved = window.SCAuth.getSavedGmailAccounts();
      if (!isSignup && saved.length > 0) {
        savedWrap.hidden = false;
        savedWrap.innerHTML = saved
          .slice(0, 3)
          .map(
            (acc) => `
            <button type="button" class="reminder-item" style="width:100%;cursor:pointer;text-align:left;" data-gate-quick="${acc.email}">
              <div>
                <strong>${acc.name}</strong>
                <small>${acc.email}</small>
              </div>
              <span style="font-weight:800;color:var(--teal-600);">${pilot.lang === 'ms' ? 'Masuk →' : 'Continue →'}</span>
            </button>
          `
          )
          .join('');
        savedWrap.querySelectorAll('[data-gate-quick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const res = window.SCAuth.signIn({ email: btn.dataset.gateQuick, provider: 'gmail' });
            if (res.ok) {
              pilot = loadPilotState();
              enterAuthorizedStudio();
            }
          });
        });
      } else {
        savedWrap.hidden = true;
        savedWrap.innerHTML = '';
      }
    }
  }

  function enterAuthorizedStudio() {
    ensureStarterModuleAssigned();
    document.getElementById('authGateView').hidden = true;
    const hashMatch = window.location.hash.match(/^#course\/(.+)$/);
    if (hashMatch && getCourseById(hashMatch[1])) {
      openCoursePlayer(hashMatch[1]);
    } else {
      document.getElementById('dashboardView').hidden = false;
      renderAllDashboard();
    }
  }

  // Boot: enforce login before entering Dashboard
  initEvents();
  if (!pilot.user) {
    renderAuthGate();
  } else {
    enterAuthorizedStudio();
  }
})();
