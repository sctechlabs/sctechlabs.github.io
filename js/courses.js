// SmartConnect Technologies — Bilingual Course Catalogue (EN & BM)
// Reflects the 4 core tracks, Learn -> Build -> Launch stages, and 30% Original / 70% Partner model

window.SC_COURSES = [
  {
    id: 'genai-work-toolkit',
    track: 'genai',
    stage: 'learn',
    level: 'beginner',
    origin: 'original',
    priceRM: 89,
    rating: 4.9,
    reviews: 128,
    duration: '4h 20m',
    lessonsCount: 14,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-genai.jpg',
    instructor: {
      name: 'Dr Nik Mohd Izual',
      roleEn: 'Founder · Doctor of Engineering (Kyushu Univ.)',
      roleMs: 'Pengasas · Doktor Kejuruteraan (Univ. Kyushu)',
    },
    title: {
      en: 'Generative AI at Work: Bilingual Prompting & Daily Productivity',
      ms: 'AI Generatif di Tempat Kerja: Prompting Dwibahasa & Produktiviti Harian',
    },
    summary: {
      en: 'Go beyond basic chat. Build repeatable prompt systems for reports, meeting analysis, research synthesis, and executive emails in English and Bahasa Malaysia.',
      ms: 'Melangkaui sembang asas. Bina sistem prompt boleh guna semula untuk laporan, analisis mesyuarat, penyelidikan, dan e-mel rasmi dalam Bahasa Inggeris & BM.',
    },
    projectDeliverable: {
      en: 'Personal AI Prompt Playbook & Automated Weekly Report Assistant',
      ms: 'Buku Panduan Prompt AI Peribadi & Pembantu Laporan Mingguan Automatik',
    },
    modules: [
      {
        id: 'm1',
        duration: '12 min',
        freePreview: true,
        title: {
          en: '1. Structured Prompt Frameworks (Context, Role, Output)',
          ms: '1. Rangka Kerja Prompt Berstruktur (Konteks, Peranan, Hasil)',
        },
        script: {
          en: 'Learn the 4-part C.R.O.C formula to turn vague prompts into consistent, workplace-ready documents in seconds. Includes real Malaysian SME and university office templates.',
          ms: 'Pelajari formula 4 bahagian C.R.O.C untuk menukar arahan kabur menjadi dokumen pejabat berkualiti tinggi dalam beberapa saat. Termasuk templat PKS dan pejabat di Malaysia.',
        },
        actionTip: {
          en: 'Hands-on exercise: Draft a bilingual stakeholder brief from raw meeting notes.',
          ms: 'Latihan praktikal: Draf taklimat pihak berkepentingan dwibahasa daripada nota mesyuarat.',
        },
      },
      {
        id: 'm2',
        duration: '18 min',
        freePreview: true,
        title: {
          en: '2. Research Synthesis & Fact-Checking with AI',
          ms: '2. Sintesis Penyelidikan & Semakan Fakta dengan AI',
        },
        script: {
          en: 'Upload PDFs, policy briefs, and market data safely. Learn citation verification habits so you never ship hallucinated numbers.',
          ms: 'Muat naik PDF, kertas dasar, dan data pasaran dengan selamat. Pelajari teknik pengesahan sumber supaya anda tidak tersalah guna fakta.',
        },
        actionTip: {
          en: 'Hands-on exercise: Summarize a 30-page industry report into 5 executive takeaways.',
          ms: 'Latihan praktikal: Ringkaskan laporan industri 30 halaman kepada 5 isi penting.',
        },
      },
      {
        id: 'm3',
        duration: '24 min',
        freePreview: false,
        title: {
          en: '3. Capstone Build: Your Reusable Work AI Assistant',
          ms: '3. Projek Akhir: Pembantu AI Kerja Boleh Guna Semula Anda',
        },
        script: {
          en: 'Package your top 10 work workflows into a custom AI workspace you can share with colleagues or clients.',
          ms: 'Pakejkan 10 aliran kerja utama anda ke dalam ruang kerja AI khas yang boleh dikongsi bersama rakan sekerja.',
        },
        actionTip: {
          en: 'Deliverable: Export and publish your Prompt Playbook link.',
          ms: 'Hasil projek: Eksport dan terbitkan pautan Buku Panduan Prompt anda.',
        },
      },
    ],
  },

  {
    id: 'build-websites-ai-github',
    track: 'building',
    stage: 'build',
    level: 'beginner',
    origin: 'original',
    priceRM: 119,
    rating: 4.9,
    reviews: 96,
    duration: '6h 15m',
    lessonsCount: 18,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-building.jpg',
    instructor: {
      name: 'Dr Nik Mohd Izual',
      roleEn: 'Founder · VS Code, Antigravity & Web Builder',
      roleMs: 'Pengasas · Pembangun VS Code, Antigravity & Web',
    },
    title: {
      en: 'Building Real Websites & Web Apps with AI Coding Tools & GitHub',
      ms: 'Membina Laman Web & Aplikasi Sebenar dengan AI Coding & GitHub',
    },
    summary: {
      en: 'No computer science degree needed. Design, code, debug, and deploy a live responsive website and web tool using VS Code, AI coding assistants, and GitHub Pages.',
      ms: 'Tiada ijazah sains komputer diperlukan. Reka bentuk, kod, nyahpepijat, dan lancarkan laman web responsif secara langsung menggunakan VS Code, AI, dan GitHub Pages.',
    },
    projectDeliverable: {
      en: 'Live Deployed Bilingual Web App hosted on GitHub Pages',
      ms: 'Aplikasi Web Dwibahasa Aktif yang Dihoskan di GitHub Pages',
    },
    modules: [
      {
        id: 'm1',
        duration: '15 min',
        freePreview: true,
        title: {
          en: '1. Setting Up Your AI Coding Studio (VS Code + GitHub)',
          ms: '1. Menyediakan Studio Kod AI Anda (VS Code + GitHub)',
        },
        script: {
          en: 'Configure your local workspace, write clear technical specs for AI coding assistants, and commit your first clean project to GitHub.',
          ms: 'Konfigurasi ruang kerja anda, tulis spesifikasi teknikal yang jelas untuk pembantu kod AI, dan simpan projek pertama ke GitHub.',
        },
        actionTip: {
          en: 'Hands-on exercise: Create your repository and push an interactive landing page.',
          ms: 'Latihan praktikal: Cipta repositori anda dan muat naik halaman pendaratan interaktif.',
        },
      },
      {
        id: 'm2',
        duration: '22 min',
        freePreview: true,
        title: {
          en: '2. Prompt-Driven UI Architecture & Responsive Design',
          ms: '2. Seni Bina UI Berpandukan Prompt & Reka Bentuk Responsif',
        },
        script: {
          en: 'Stop getting generic AI layouts. Direct color systems, typography, mobile navigation, and interactive state cleanly.',
          ms: 'Elakkan susun atur AI yang membosankan. Kawal sistem warna, tipografi, navigasi mudah alih, dan fungsi interaktif dengan tepat.',
        },
        actionTip: {
          en: 'Hands-on exercise: Add dark/light or bilingual toggle state to your app.',
          ms: 'Latihan praktikal: Tambah suis dwibahasa EN/BM pada aplikasi web anda.',
        },
      },
      {
        id: 'm3',
        duration: '28 min',
        freePreview: false,
        title: {
          en: '3. Capstone Ship: Custom Domain & Live Deployment',
          ms: '3. Pelancaran Projek: Domain Tersuai & Siaran Langsung',
        },
        script: {
          en: 'Test across mobile and desktop, optimize load speed, and deploy publicly on GitHub Pages at RM0 hosting cost.',
          ms: 'Uji pada telefon pintar dan komputer, optimumkan kelajuan, dan lancarkan secara percuma di GitHub Pages.',
        },
        actionTip: {
          en: 'Deliverable: Share your live *.github.io web app URL.',
          ms: 'Hasil projek: Kongsi pautan aplikasi web *.github.io anda yang aktif.',
        },
      },
    ],
  },

  {
    id: 'automation-ai-agents-sme',
    track: 'automation',
    stage: 'build',
    level: 'intermediate',
    origin: 'partner',
    priceRM: 129,
    rating: 4.8,
    reviews: 84,
    duration: '5h 40m',
    lessonsCount: 16,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-automation.jpg',
    instructor: {
      name: 'Aina Sofea Razak',
      roleEn: 'Content Partner · Automation Architect (KL)',
      roleMs: 'Rakan Kandungan · Arkitek Automasi (KL)',
    },
    title: {
      en: 'Automation & AI Agents for Small Businesses (WhatsApp, Sheets & Email)',
      ms: 'Automasi & Ejen AI untuk Perniagaan Kecil (WhatsApp, Sheets & E-mel)',
    },
    summary: {
      en: 'Save 10+ hours every week. Build practical AI agents that reply to customer inquiries, log orders into Google Sheets, and trigger follow-up invoices automatically.',
      ms: 'Jimat 10+ jam setiap minggu. Bina ejen AI praktikal yang membalas pertanyaan pelanggan, merekod pesanan ke Google Sheets, dan menghantar invois secara automatik.',
    },
    projectDeliverable: {
      en: 'Working 24/7 SME Lead Qualification & Auto-Quotation Agent',
      ms: 'Ejen AI Penapisan Prospek & Sebut Harga Automatik 24/7 untuk PKS',
    },
    modules: [
      {
        id: 'm1',
        duration: '14 min',
        freePreview: true,
        title: {
          en: '1. Mapping Repetitive Business Workflows for AI',
          ms: '1. Memetakan Aliran Kerja Berulang Perniagaan untuk AI',
        },
        script: {
          en: 'Identify which SME tasks give the highest ROI when automated: customer FAQs, appointment booking, and order tracking.',
          ms: 'Kenal pasti tugasan PKS yang memberi pulangan tertinggi apabila diautomasikan: soalan lazim pelanggan, tempahan, dan penjejakan pesanan.',
        },
        actionTip: {
          en: 'Hands-on exercise: Audit 5 weekly tasks and score their automation value.',
          ms: 'Latihan praktikal: Audit 5 tugasan mingguan dan nilai impak automasinya.',
        },
      },
      {
        id: 'm2',
        duration: '25 min',
        freePreview: false,
        title: {
          en: '2. Connecting Webhooks, Spreadsheets & LLM Routers',
          ms: '2. Menyambungkan Webhook, Hamparan & Penghala LLM',
        },
        script: {
          en: 'Wire up triggers, structured JSON outputs, and human-in-the-loop approval steps so your agent never makes costly errors.',
          ms: 'Sambungkan pencetus, output JSON berstruktur, dan langkah semakan manusia agar ejen AI sentiasa tepat dan selamat.',
        },
        actionTip: {
          en: 'Deliverable: Deploy a live test webhook that drafts replies in EN & BM.',
          ms: 'Hasil projek: Lancarkan ujian webhook yang mendraf balasan dalam EN & BM.',
        },
      },
    ],
  },

  {
    id: 'startup-idea-to-first-users',
    track: 'startup',
    stage: 'launch',
    level: 'beginner',
    origin: 'original',
    priceRM: 109,
    rating: 4.9,
    reviews: 73,
    duration: '5h 00m',
    lessonsCount: 15,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-startup.jpg',
    instructor: {
      name: 'Dr Nik Mohd Izual',
      roleEn: 'Founder · Tech Educator & Startup Mentor',
      roleMs: 'Pengasas · Pendidik Teknologi & Mentor Startup',
    },
    title: {
      en: 'Startup Creation: From AI Prototype to First Paying Users & Pitch',
      ms: 'Penciptaan Startup: Dari Prototaip AI ke Pengguna Berbayar & Pitch',
    },
    summary: {
      en: 'Turn your course project into a real digital business. Validate demand before over-building, run learner/customer interviews, price in RM, and craft an investor-ready deck.',
      ms: 'Tukar projek kursus anda menjadi perniagaan digital sebenar. Sahkan permintaan sebelum membina terlalu awal, jalankan temu bual pelanggan, tetapkan harga RM, dan hasilkan dek pitch mantap.',
    },
    projectDeliverable: {
      en: 'Validated MVP Landing Page, Pricing Test & 10-Slide Grant/Investor Deck',
      ms: 'Halaman MVP Disahkan, Ujian Harga & Dek Geran/Pelabur 10 Slaid',
    },
    modules: [
      {
        id: 'm1',
        duration: '16 min',
        freePreview: true,
        title: {
          en: '1. Testing Demand Before Building Everything',
          ms: '1. Menguji Permintaan Sebelum Membina Semuanya',
        },
        script: {
          en: 'Learn lean customer discovery tailored for Malaysia and Southeast Asia: interview scripts, waitlist smoke tests, and pre-order validation.',
          ms: 'Pelajari kaedah penerokaan pelanggan yang sesuai untuk Malaysia dan Asia Tenggara: skrip temu bual, ujian senarai menunggu, dan pengesahan pra-tempahan.',
        },
        actionTip: {
          en: 'Hands-on exercise: Write 5 unbiased discovery questions for 10 target users.',
          ms: 'Latihan praktikal: Tulis 5 soalan temu bual tanpa bias untuk 10 pengguna sasaran.',
        },
      },
      {
        id: 'm2',
        duration: '20 min',
        freePreview: false,
        title: {
          en: '2. Crafting Your 10-Slide Startup & Grant Pitch Deck',
          ms: '2. Menghasilkan Dek Pitch Startup & Geran 10 Slaid',
        },
        script: {
          en: 'Structure problem, traction evidence, business model, roadmap, and funding ask clearly for accelerators and grants.',
          ms: 'Susun masalah, bukti pasaran, model perniagaan, pelan hala tuju, dan permohonan dana dengan jelas untuk pemecut startup dan geran.',
        },
        actionTip: {
          en: 'Deliverable: Complete your 10-slide pitch deck and 3-minute recorded demo.',
          ms: 'Hasil projek: Lengkapkan dek pitch 10 slaid dan demo rakaman 3 minit anda.',
        },
      },
    ],
  },

  {
    id: 'genai-content-sme-marketing',
    track: 'genai',
    stage: 'learn',
    level: 'beginner',
    origin: 'partner',
    priceRM: 79,
    rating: 4.8,
    reviews: 112,
    duration: '3h 45m',
    lessonsCount: 12,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-genai.jpg',
    instructor: {
      name: 'Farid Hakim',
      roleEn: 'Content Partner · Digital Growth Strategist (Penang)',
      roleMs: 'Rakan Kandungan · Pakar Strategi Pertumbuhan Digital (Pulau Pinang)',
    },
    title: {
      en: 'AI Content Studio for Local Brands: Copy, Visuals & Bilingual Campaigns',
      ms: 'Studio Kandungan AI untuk Jenama Tempatan: Teks, Visual & Kempen Dwibahasa',
    },
    summary: {
      en: 'Create authentic Bahasa Malaysia and English social campaigns, product photography, and video scripts without sounding robotic.',
      ms: 'Hasilkan kempen media sosial Bahasa Malaysia dan Inggeris yang tulen, visual produk, dan skrip video tanpa berbunyi seperti robot.',
    },
    projectDeliverable: {
      en: '30-Day Bilingual Campaign Kit & Brand Voice AI Guide',
      ms: 'Kit Kempen Dwibahasa 30 Hari & Panduan Suara Jenama AI',
    },
    modules: [
      {
        id: 'm1',
        duration: '13 min',
        freePreview: true,
        title: {
          en: '1. Teaching AI Natural Malaysian Tone (EN & BM)',
          ms: '1. Melatih AI Menggunakan Gaya Bahasa Malaysia yang Semula Jadi',
        },
        script: {
          en: 'Fix awkward literal translations by giving AI local context, cultural idioms, and audience personas.',
          ms: 'Betulkan terjemahan literal yang kaku dengan memberi AI konteks tempatan dan persona pelanggan sebenar.',
        },
        actionTip: {
          en: 'Hands-on exercise: Convert a dull product spec into 3 high-converting posts.',
          ms: 'Latihan praktikal: Tukar spesifikasi produk biasa kepada 3 hantaran media sosial menarik.',
        },
      },
      {
        id: 'm2',
        duration: '19 min',
        freePreview: false,
        title: {
          en: '2. Visual Storytelling & Ethical Brand Assets',
          ms: '2. Penceritaan Visual & Aset Jenama Beretika',
        },
        script: {
          en: 'Generate consistent brand visuals, slide graphics, and product mockups ready for TikTok, Instagram, and web.',
          ms: 'Jana visual jenama yang konsisten, grafik slaid, dan olok-olok produk sedia untuk TikTok, Instagram dan web.',
        },
        actionTip: {
          en: 'Deliverable: Publish a cohesive 5-piece bilingual launch campaign.',
          ms: 'Hasil projek: Terbitkan kempen pelancaran dwibahasa 5 bahagian yang seragam.',
        },
      },
    ],
  },

  {
    id: 'build-micro-saas-ai',
    track: 'building',
    stage: 'build',
    level: 'intermediate',
    origin: 'partner',
    priceRM: 129,
    rating: 4.9,
    reviews: 67,
    duration: '7h 10m',
    lessonsCount: 20,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-building.jpg',
    instructor: {
      name: 'Lim Wei Jian',
      roleEn: 'Content Partner · Full-Stack AI Engineer (SG/MY)',
      roleMs: 'Rakan Kandungan · Jurutera AI Full-Stack (SG/MY)',
    },
    title: {
      en: 'Build a Micro-SaaS AI Tool: APIs, Auth & Local Payment Flows',
      ms: 'Bina Alat AI Micro-SaaS: API, Log Masuk & Aliran Pembayaran Tempatan',
    },
    summary: {
      en: 'Go from static pages to a real AI-powered SaaS product with API keys, user accounts, database persistence, and Malaysian FPX/card checkout readiness.',
      ms: 'Melangkah daripada halaman statik kepada produk SaaS berkuasa AI sebenar lengkap dengan API, akaun pengguna, pangkalan data, dan persediaan bayaran FPX/kad.',
    },
    projectDeliverable: {
      en: 'Deployed AI Micro-SaaS Prototype with Login & Usage Tracking',
      ms: 'Prototaip Micro-SaaS AI Aktif dengan Log Masuk & Penjejakan Penggunaan',
    },
    modules: [
      {
        id: 'm1',
        duration: '17 min',
        freePreview: true,
        title: {
          en: '1. Architecting a Lean AI Wrapper That Actually Solves a Pain Point',
          ms: '1. Seni Bina Aplikasi AI Ringkas yang Benar-Benar Menyelesaikan Masalah',
        },
        script: {
          en: 'Choose a narrow workflow problem, design clean API prompts, and protect your API keys securely on the server side.',
          ms: 'Pilih masalah aliran kerja yang spesifik, reka prompt API yang kemas, dan lindungi kunci API anda di bahagian pelayan.',
        },
        actionTip: {
          en: 'Hands-on exercise: Wire your first structured JSON endpoint.',
          ms: 'Latihan praktikal: Sambungkan titik akhir JSON berstruktur pertama anda.',
        },
      },
      {
        id: 'm2',
        duration: '26 min',
        freePreview: false,
        title: {
          en: '2. Connecting Database, Auth & One-Time Checkout',
          ms: '2. Menyambungkan Pangkalan Data, Pengesahan & Pembayaran Sekali',
        },
        script: {
          en: 'Store user projects cleanly and prepare your app for real RM/USD checkout flows.',
          ms: 'Simpan projek pengguna dengan teratur dan sediakan aplikasi anda untuk transaksi RM/USD sebenar.',
        },
        actionTip: {
          en: 'Deliverable: Demo a working end-to-end user signup and AI tool run.',
          ms: 'Hasil projek: Tunjukkan demo penuh pendaftaran pengguna dan penggunaan alat AI.',
        },
      },
    ],
  },

  {
    id: 'agentic-workflows-knowledge',
    track: 'automation',
    stage: 'build',
    level: 'intermediate',
    origin: 'partner',
    priceRM: 119,
    rating: 4.8,
    reviews: 59,
    duration: '5h 15m',
    lessonsCount: 15,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-automation.jpg',
    instructor: {
      name: 'Nurul Huda Ismail',
      roleEn: 'Content Partner · Applied AI Trainer (Johor)',
      roleMs: 'Rakan Kandungan · Jurulatih AI Gunaan (Johor)',
    },
    title: {
      en: 'Agentic Workflows & Document Q&A Bots for Teams & Educators',
      ms: 'Aliran Kerja Ejen AI & Bot Soal Jawab Dokumen untuk Pasukan & Pendidik',
    },
    summary: {
      en: 'Ride Malaysia’s #1 fastest-growing AI skill (+156% YoY). Build multi-step agentic workflows that search SOPs, grade rubrics, and route approvals automatically.',
      ms: 'Kuasai kemahiran AI paling pesat berkembang di Malaysia (+156% YoY). Bina aliran kerja ejen berbilang langkah untuk carian SOP, semakan rubrik, dan kelulusan automatik.',
    },
    projectDeliverable: {
      en: 'Private Knowledge-Base Q&A Bot for SOPs or Course Notes',
      ms: 'Bot Soal Jawab Pangkalan Pengetahuan Peribadi untuk SOP atau Nota',
    },
    modules: [
      {
        id: 'm1',
        duration: '15 min',
        freePreview: true,
        title: {
          en: '1. Why Agentic Workflows Are Growing 156% in Malaysia',
          ms: '1. Mengapa Aliran Kerja Ejen AI Berkembang 156% di Malaysia',
        },
        script: {
          en: 'Understand the leap from single prompts to multi-step agents that plan, look up verified documents, and execute actions.',
          ms: 'Fahami lonjakan daripada satu arahan kepada ejen berbilang langkah yang merancang, merujuk dokumen sah, dan melaksanakan tindakan.',
        },
        actionTip: {
          en: 'Hands-on exercise: Design a 3-step document triage agent flowchart.',
          ms: 'Latihan praktikal: Reka carta alir ejen saringan dokumen 3 langkah.',
        },
      },
      {
        id: 'm2',
        duration: '24 min',
        freePreview: false,
        title: {
          en: '2. Grounding Answers in Your Own Bilingual Documents',
          ms: '2. Menambat Jawapan pada Dokumen Dwibahasa Anda Sendiri',
        },
        script: {
          en: 'Chunk, index, and cite PDF policies in both English and Bahasa Malaysia with reliable accuracy.',
          ms: 'Pecahkan, indeks, dan rujuk dokumen dasar PDF dalam Bahasa Inggeris dan BM dengan ketepatan tinggi.',
        },
        actionTip: {
          en: 'Deliverable: Deploy a working SOP helper bot with clickable citations.',
          ms: 'Hasil projek: Lancarkan bot pembantu SOP aktif dengan rujukan sumber.',
        },
      },
    ],
  },

  {
    id: 'launch-first-100-customers-sea',
    track: 'startup',
    stage: 'launch',
    level: 'intermediate',
    origin: 'partner',
    priceRM: 99,
    rating: 4.9,
    reviews: 61,
    duration: '4h 30m',
    lessonsCount: 13,
    languages: ['EN', 'BM'],
    image: 'assets/images/track-startup.jpg',
    instructor: {
      name: 'Hafizuddin Karim',
      roleEn: 'Content Partner · SEA SaaS Founder & Advisor',
      roleMs: 'Rakan Kandungan · Pengasas & Penasihat SaaS SEA',
    },
    title: {
      en: 'Go-To-Market in Southeast Asia: Pricing, Pilots & First 100 Customers',
      ms: 'Strategi Pasaran Asia Tenggara: Harga, Perintis & 100 Pelanggan Pertama',
    },
    summary: {
      en: 'Built specifically for Southeast Asian builders. Learn how to run a paid pilot cohort, partner with universities and SMEs, and scale from Malaysia to regional markets.',
      ms: 'Direka khusus untuk pembina produk Asia Tenggara. Pelajari cara menjalankan kohort perintis berbayar, bekerjasama dengan universiti & PKS, dan berkembang ke pasaran serantau.',
    },
    projectDeliverable: {
      en: '90-Day Pilot Launch Plan & Customer Acquisition Playbook',
      ms: 'Pelan Pelancaran Perintis 90 Hari & Buku Panduan Pemerolehan Pelanggan',
    },
    modules: [
      {
        id: 'm1',
        duration: '14 min',
        freePreview: true,
        title: {
          en: '1. Pricing Models That Work in Malaysia & SEA',
          ms: '1. Model Harga yang Berkesan di Malaysia & Asia Tenggara',
        },
        script: {
          en: 'Compare one-time lifetime passes, pilot cohorts, and B2B workshops — and pick the model that builds trust fastest.',
          ms: 'Bandingkan pas seumur hidup bayaran sekali, kohort perintis, dan bengkel B2B untuk membina kepercayaan dengan pantas.',
        },
        actionTip: {
          en: 'Hands-on exercise: Design your Pilot Cohort offer page.',
          ms: 'Latihan praktikal: Reka halaman tawaran Kohort Perintis anda.',
        },
      },
      {
        id: 'm2',
        duration: '21 min',
        freePreview: false,
        title: {
          en: '2. Landing Your First 100 Users Without Paid Ads',
          ms: '2. Mendapatkan 100 Pengguna Pertama Tanpa Iklan Berbayar',
        },
        script: {
          en: 'Use LinkedIn storytelling, local tech communities, workshops, and content partnerships to grow organically.',
          ms: 'Gunakan penceritaan LinkedIn, komuniti teknologi tempatan, bengkel, dan rakan kandungan untuk pertumbuhan organik.',
        },
        actionTip: {
          en: 'Deliverable: Execute your 14-day outreach sprint tracker.',
          ms: 'Hasil projek: Jalankan penjejak pecutan pemasaran 14 hari anda.',
        },
      },
    ],
  },
];
