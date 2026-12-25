/* ==========================================================================
   RAJ UNIVERSE — Interactive Controller
   Carousel, category filters, horizontal shelves, search & frosted modals
   ========================================================================== */

(() => {
  const PROJECTS = {
    'music-app': {
      title: 'Music — RajUniverse',
      cat: 'Audio · Offline-First Android App (v1.0)',
      image: 'image/music-app.jpg',
      imgPosition: 'center 32%',
      githubUrl: 'https://github.com/rajkumarsolanky/Muisc_android-app',
      postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7485640127587934208/',
      badges: [
        { label: 'Open Source', cls: 'sp-live' },
        { label: 'Android · Kotlin', cls: 'sp-dark' }
      ],
      desc: 'Offline-first Android music player built from scratch with Kotlin, Media3 & ExoPlayer — engineered around a custom Glassmorphism design system where every glass panel and accent color updates in real time with no app restart required.',
      highlights: [
        'Real-time dynamic Glassmorphism UI with live Glass Intensity & accent color controls',
        'Theme switching between Light, Dark, and System Default without restarting',
        'Hi-Res Audio lossless playback toggle & dynamic Bitrate Control (up to MAX / 320kbps)',
        'Smooth local library playback powered by Android Media3 & ExoPlayer'
      ],
      stack: ['Kotlin', 'Android Studio', 'Media3', 'ExoPlayer', 'Glassmorphism UI']
    },
    'yt-rajloader': {
      title: 'YT 4K Rajloader',
      cat: 'Full Stack · Web Application',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200',
      badges: [{ label: 'Full Stack', cls: 'sp-amber' }],
      desc: 'YouTube downloader web app supporting up to 4K quality. Built with a clean dark-themed web interface so users never need a terminal to fetch and merge high-resolution streams.',
      highlights: [
        'Real-time download progress streaming via Server-Sent Events (SSE)',
        'Smart video and audio format selection supporting up to 4K quality',
        'Automated stream merging powered by FFmpeg and yt-dlp'
      ],
      stack: ['Python', 'Flask', 'yt-dlp', 'FFmpeg', 'SSE']
    },
    'sindh-board': {
      title: 'SindhTaleem',
      cat: 'Ed-Tech · Android FYP · Batch 2K23 Evening',
      image: 'image/sindhtaleem.jpg',
      imgPosition: 'center 22%',
      postUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7536303894965063693/',
      badges: [
        { label: 'FYP · 2027', cls: 'sp-amber' },
        { label: 'Android', cls: 'sp-dark' }
      ],
      desc: '"Ab Parhna Hua Asaan!" — Educational mobile app designed by IT students at University of Sindh, Jamshoro (Dept. of Information Technology, Batch 2K23 Evening) to simplify Matric board preparation for Class 9th and 10th students across Sindh.',
      highlights: [
        'Sindh Board syllabus-aligned learning for Class 9th & 10th Matric',
        'Daily Quizzes, Leaderboards & Progress Metrics tracking',
        'Dedicated Exam Center for final board preparation',
        'Easy-to-use localized interface with offline-first SQLite & MVC architecture',
        'GitHub repository: Coming Soon (2027)'
      ],
      stack: ['Java', 'Android Studio', 'SQLite', 'MVC', 'Offline-First']
    },
    'nagarparkar': {
      title: 'Discover Nagarparkar',
      cat: 'Tourism & Travel Guide · Web (Jun 2025 – Jul 2025)',
      image: 'image/nagarparkar.jpg',
      liveUrl: 'https://rajkumarsolanky.github.io/NagarParkar-New_Website_Design/',
      postUrl: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7436299638196002816/',
      badges: [
        { label: 'Live Demo', cls: 'sp-live' },
        { label: 'Jun–Jul 2025', cls: 'sp-dark' }
      ],
      desc: 'Responsive tourism and travel guide website highlighting the natural beauty, culture, and historical attractions of Nagarparkar in Tharparkar District, Pakistan — showcasing famous temples, Karoonjhar mountains, and nature spots.',
      highlights: [
        'Clean, modern, and mobile-friendly tourism interface',
        'Dedicated sections for Temples, Mountains, Nature & Travel Info',
        'Built with semantic HTML5, CSS3, JavaScript & Font Awesome',
        'Deployed live on GitHub Pages'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Font Awesome', 'Responsive UI']
    }
  };

  const CERTIFICATES = [
    // Flagship Programs & Specializations (3)
    {
      id: 'google-ai-cert',
      title: 'Google AI Professional Certificate',
      track: 'flagship',
      theme: 'cert-theme-flagship',
      watermark: 'AI',
      cat: 'Professional Certificate · 7 Courses',
      issuer: 'Google via Coursera',
      date: 'Aug 6, 2026',
      certId: 'PKRF3Q187LTE',
      file: 'Coursera Google AI.png',
      verifyUrl: 'https://coursera.org/verify/professional-cert/PKRF3Q187LTE',
      badges: [
        { label: 'Professional Cert', cls: 'sp-amber' },
        { label: '7 Courses', cls: 'sp-dark' }
      ],
      tags: ['Google', 'Coursera', 'AI'],
      featured: true,
      courses: [
        'AI Fundamentals',
        'AI for Brainstorming and Planning',
        'AI for Research and Insights',
        'AI for Writing and Communicating',
        'AI for Content Creation',
        'AI for Data Analysis',
        'AI for App Building'
      ]
    },
    {
      id: 'google-ai-essentials',
      title: 'Google AI Essentials',
      track: 'flagship',
      theme: 'cert-theme-flagship',
      watermark: '5x',
      cat: 'Specialization · 5 Courses',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: '9L9GFC9EMLB3',
      file: 'Coursera Google AI Essentials.png',
      verifyUrl: 'https://coursera.org/verify/specialization/9L9GFC9EMLB3',
      badges: [
        { label: 'Specialization', cls: 'sp-amber' },
        { label: '5 Courses', cls: 'sp-dark' }
      ],
      tags: ['Google', 'Coursera', 'Productivity'],
      featured: true,
      courses: [
        'Introduction to AI',
        'Maximize Productivity With AI Tools',
        'Discover the Art of Prompting',
        'Use AI Responsibly',
        'Stay Ahead of the AI Curve'
      ]
    },
    {
      id: 'google-prompting-essentials',
      title: 'Google Prompting Essentials',
      track: 'flagship',
      theme: 'cert-theme-flagship',
      watermark: 'PE',
      cat: 'Specialization · 4 Courses',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: 'E4HCAVBSJ29R',
      file: 'Coursera Google Prompting Essentials.png',
      verifyUrl: 'https://coursera.org/verify/specialization/E4HCAVBSJ29R',
      badges: [
        { label: 'Specialization', cls: 'sp-amber' },
        { label: '4 Courses', cls: 'sp-dark' }
      ],
      tags: ['Google', 'Prompting', 'Verified'],
      featured: true,
      courses: [
        'Start Writing Prompts like a Pro',
        'Design Prompts for Everyday Work Tasks',
        'Speed Up Data Analysis and Presentation Building',
        'Use AI as a Creative or Expert Partner'
      ]
    },

    // UX Design (1)
    {
      id: 'google-ux-foundations',
      title: 'Foundations of User Experience (UX) Design',
      track: 'ux',
      theme: 'cert-theme-ux',
      watermark: 'UX',
      cat: 'UX Design · Google Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: 'KNV573TVQLWV',
      file: 'Coursera Google Foundations of User Experience (UX) Design.png',
      verifyUrl: 'https://coursera.org/verify/KNV573TVQLWV',
      badges: [
        { label: 'UX Design', cls: 'sp-rose' },
        { label: 'Verified', cls: 'sp-dark' }
      ],
      tags: ['Google', 'Coursera', 'UX'],
      featured: true
    },

    // DigiSkills DSTP 2.0 (4)
    {
      id: 'dstp-graphic-design',
      title: 'Graphic Design',
      track: 'dstp',
      theme: 'cert-theme-dstp',
      watermark: 'GD',
      cat: 'DigiSkills 2.0 · Batch-08',
      issuer: 'DigiSkills Training Program',
      date: 'Oct 24, 2024',
      certId: 'QXVFSYNMK',
      file: 'DSTP_Certificate_ QXVFSYNMK.png',
      verifyUrl: 'https://digiskills.pk/verify',
      badges: [
        { label: 'DigiSkills', cls: 'sp-live' },
        { label: 'Batch-08', cls: 'sp-dark' }
      ],
      tags: ['Design', 'DSTP', 'Verified'],
      featured: true
    },
    {
      id: 'dstp-communication',
      title: 'Communication and Soft Skills',
      track: 'dstp',
      theme: 'cert-theme-dstp',
      watermark: 'CS',
      cat: 'DigiSkills 2.0 · Batch-08',
      issuer: 'DigiSkills Training Program',
      date: 'Oct 24, 2024',
      certId: 'G2Y3A8GMK',
      file: 'DSTP_Certificate_ G2Y3A8GMK.png',
      verifyUrl: 'https://digiskills.pk/verify',
      badges: [
        { label: 'DigiSkills', cls: 'sp-live' },
        { label: 'Soft Skills', cls: 'sp-dark' }
      ],
      tags: ['Communication', 'DSTP', 'Verified'],
      featured: true
    },
    {
      id: 'dstp-freelancing-1',
      title: 'Freelancing',
      track: 'dstp',
      theme: 'cert-theme-dstp',
      watermark: 'FL',
      cat: 'DigiSkills 2.0 · Batch-08',
      issuer: 'DigiSkills Training Program',
      date: 'Oct 24, 2024',
      certId: '9K9GKHQMK',
      file: 'DSTP_Certificate_ 9K9GKHQMK.png',
      verifyUrl: 'https://digiskills.pk/verify',
      badges: [
        { label: 'DigiSkills', cls: 'sp-live' },
        { label: 'Batch-08', cls: 'sp-dark' }
      ],
      tags: ['Freelancing', 'DSTP', '9K9GKHQMK']
    },
    {
      id: 'dstp-freelancing-2',
      title: 'Freelancing',
      track: 'dstp',
      theme: 'cert-theme-dstp',
      watermark: 'FL',
      cat: 'DigiSkills 2.0 · Batch-08',
      issuer: 'DigiSkills Training Program',
      date: 'Oct 24, 2024',
      certId: 'KFUMWFWMK',
      file: 'DSTP_Certificate_ KFUMWFWMK.png',
      verifyUrl: 'https://digiskills.pk/verify',
      badges: [
        { label: 'DigiSkills', cls: 'sp-live' },
        { label: 'Batch-08', cls: 'sp-dark' }
      ],
      tags: ['Freelancing', 'DSTP', 'KFUMWFWMK']
    },

    // Google AI Courses (7)
    {
      id: 'gai-fundamentals',
      title: 'AI Fundamentals',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '01',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'O38U6MKZEHDP',
      file: 'Coursera Google AI Fundamental.png',
      verifyUrl: 'https://coursera.org/verify/O38U6MKZEHDP',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Coursera', 'AI']
    },
    {
      id: 'gai-brainstorming',
      title: 'AI for Brainstorming and Planning',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '02',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: '9LPMHSYF368E',
      file: 'Coursera Google AI for Brainstorming and Planning.png',
      verifyUrl: 'https://coursera.org/verify/9LPMHSYF368E',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Planning', 'AI']
    },
    {
      id: 'gai-research',
      title: 'AI for Research and Insights',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '03',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: '7DINUNTS5RNQ',
      file: 'Coursera Google AI for Research and Insights.png',
      verifyUrl: 'https://coursera.org/verify/7DINUNTS5RNQ',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Research', 'AI']
    },
    {
      id: 'gai-writing',
      title: 'AI for Writing and Communicating',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '04',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: 'U1Y3ELUZ9NT5',
      file: 'Coursera Google AI for Writing and Communicating.png',
      verifyUrl: 'https://coursera.org/verify/U1Y3ELUZ9NT5',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Writing', 'AI']
    },
    {
      id: 'gai-content',
      title: 'AI for Content Creation',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '05',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 6, 2026',
      certId: '0EG4QHXO4W9U',
      file: 'Coursera Google AI for Content Creation.png',
      verifyUrl: 'https://coursera.org/verify/0EG4QHXO4W9U',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Content', 'AI']
    },
    {
      id: 'gai-data',
      title: 'AI for Data Analysis',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '06',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 6, 2026',
      certId: '3NN3B9XF8CPC',
      file: 'Coursera Google AI for Data Analysis.png',
      verifyUrl: 'https://coursera.org/verify/3NN3B9XF8CPC',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Data', 'AI']
    },
    {
      id: 'gai-app-building',
      title: 'AI for App Building',
      track: 'google-ai',
      theme: 'cert-theme-google-ai',
      watermark: '07',
      cat: 'Google AI · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 6, 2026',
      certId: '3BO0CY00GMMG',
      file: 'Coursera Google AI for App Building.png',
      verifyUrl: 'https://coursera.org/verify/3BO0CY00GMMG',
      badges: [{ label: 'Google AI', cls: 'sp-blue' }],
      tags: ['Google', 'Apps', 'AI']
    },

    // AI Essentials Courses (5)
    {
      id: 'aie-intro',
      title: 'Introduction to AI',
      track: 'essentials',
      theme: 'cert-theme-essentials',
      watermark: 'E1',
      cat: 'AI Essentials · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 3, 2026',
      certId: 'MJALW51ZSAFJ',
      file: 'Coursera Google Ai intro.png',
      verifyUrl: 'https://coursera.org/verify/MJALW51ZSAFJ',
      badges: [{ label: 'AI Essentials', cls: 'sp-amber' }],
      tags: ['Google', 'Coursera', 'AI']
    },
    {
      id: 'aie-productivity',
      title: 'Maximize Productivity With AI Tools',
      track: 'essentials',
      theme: 'cert-theme-essentials',
      watermark: 'E2',
      cat: 'AI Essentials · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 3, 2026',
      certId: 'UB79QUMES49C',
      file: 'Coursera Google Ai Maximize Productivity With AI Tools.png',
      verifyUrl: 'https://coursera.org/verify/UB79QUMES49C',
      badges: [{ label: 'AI Essentials', cls: 'sp-amber' }],
      tags: ['Google', 'Productivity', 'AI']
    },
    {
      id: 'aie-prompting',
      title: 'Discover the Art of Prompting',
      track: 'essentials',
      theme: 'cert-theme-essentials',
      watermark: 'E3',
      cat: 'AI Essentials · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'EOERAMOEZH2U',
      file: 'Coursera Google Ai Discover the Art of Prompting.png',
      verifyUrl: 'https://coursera.org/verify/EOERAMOEZH2U',
      badges: [{ label: 'AI Essentials', cls: 'sp-amber' }],
      tags: ['Google', 'Prompting', 'AI']
    },
    {
      id: 'aie-responsible',
      title: 'Use AI Responsibly',
      track: 'essentials',
      theme: 'cert-theme-essentials',
      watermark: 'E4',
      cat: 'AI Essentials · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'IJG36F6SOFU5',
      file: 'Coursera Google Ai Use AI Responsibly.png',
      verifyUrl: 'https://coursera.org/verify/IJG36F6SOFU5',
      badges: [{ label: 'AI Essentials', cls: 'sp-amber' }],
      tags: ['Google', 'Ethics', 'AI']
    },
    {
      id: 'aie-stay-ahead',
      title: 'Stay Ahead of the AI Curve',
      track: 'essentials',
      theme: 'cert-theme-essentials',
      watermark: 'E5',
      cat: 'AI Essentials · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'YH6J4L7O8J0O',
      file: 'Coursera Stay Ahead of the AI Curve.png',
      verifyUrl: 'https://coursera.org/verify/YH6J4L7O8J0O',
      badges: [{ label: 'AI Essentials', cls: 'sp-amber' }],
      tags: ['Google', 'Strategy', 'AI']
    },

    // Prompting Essentials Courses (4)
    {
      id: 'pe-start',
      title: 'Start Writing Prompts like a Pro',
      track: 'prompting',
      theme: 'cert-theme-prompting',
      watermark: 'P1',
      cat: 'Prompting · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'EOY7Z4CX8WEE',
      file: 'Coursera Google Ai Start Writing Prompts like a Pro.png',
      verifyUrl: 'https://coursera.org/verify/EOY7Z4CX8WEE',
      badges: [{ label: 'Prompting', cls: 'sp-violet' }],
      tags: ['Google', 'Prompting', 'AI']
    },
    {
      id: 'pe-everyday',
      title: 'Design Prompts for Everyday Work Tasks',
      track: 'prompting',
      theme: 'cert-theme-prompting',
      watermark: 'P2',
      cat: 'Prompting · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 4, 2026',
      certId: 'V981R22YYNTL',
      file: 'Coursera Google Ai Design Prompts for Everyday Work Tasks.png',
      verifyUrl: 'https://coursera.org/verify/V981R22YYNTL',
      badges: [{ label: 'Prompting', cls: 'sp-violet' }],
      tags: ['Google', 'Prompting', 'Workflow']
    },
    {
      id: 'pe-data',
      title: 'Speed Up Data Analysis and Presentation Building',
      track: 'prompting',
      theme: 'cert-theme-prompting',
      watermark: 'P3',
      cat: 'Prompting · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: 'IZGEY5E8R47P',
      file: 'Coursera Speed Up Data Analysis and Presentation Building.png',
      verifyUrl: 'https://coursera.org/verify/IZGEY5E8R47P',
      badges: [{ label: 'Prompting', cls: 'sp-violet' }],
      tags: ['Google', 'Data', 'Presentations']
    },
    {
      id: 'pe-creative',
      title: 'Use AI as a Creative or Expert Partner',
      track: 'prompting',
      theme: 'cert-theme-prompting',
      watermark: 'P4',
      cat: 'Prompting · Course',
      issuer: 'Google via Coursera',
      date: 'Aug 5, 2026',
      certId: '7YFWO68D6VFC',
      file: 'Coursera Google Use AI as a Creative or Expert Partner.png',
      verifyUrl: 'https://coursera.org/verify/7YFWO68D6VFC',
      badges: [{ label: 'Prompting', cls: 'sp-violet' }],
      tags: ['Google', 'Creative', 'Prompting']
    }
  ];

  const SEARCH_INDEX = [
    { title: 'Music — RajUniverse', sub: 'Kotlin · Android · Media3 · ExoPlayer · Glassmorphism UI', kind: 'Project', action: () => openProjectModal('music-app') },
    { title: 'YT 4K Rajloader', sub: 'Python · Flask · yt-dlp · FFmpeg · SSE', kind: 'Project', action: () => openProjectModal('yt-rajloader') },
    { title: 'SindhTaleem (Sindh Board FYP)', sub: 'Java · Android Studio · SQLite · Daily Quizzes · Exam Center', kind: 'Project', action: () => openProjectModal('sindh-board') },
    { title: 'Discover Nagarparkar', sub: 'HTML5 · CSS3 · JavaScript · Font Awesome · Live Demo', kind: 'Project', action: () => openProjectModal('nagarparkar') },
    ...CERTIFICATES.map((c) => ({
      title: c.title,
      sub: `${c.issuer} · ${c.date} · ID: ${c.certId}`,
      kind: 'Cert',
      action: () => openCertModal(c.id)
    })),
    { title: 'Technical Skills', sub: 'HTML/CSS/JS, Java, Python/Flask, MySQL/SQLite, Git, Blender 3D', kind: 'Skills', href: '#skills' },
    { title: 'Technologies & Tools', sub: '12 tools including Android Studio, Flask, SQLite, Blender', kind: 'Skills', href: '#skills' },
    { title: 'Soft Skills', sub: 'Communication, Leadership, Team Work, Problem Solving', kind: 'Skills', href: '#skills' },
    { title: 'BS Information Technology', sub: 'University of Sindh, Jamshoro · 2023–2027 (Ongoing)', kind: 'Education', href: '#education' },
    { title: 'CIT Certificate', sub: 'Certificate in Information Technology', kind: 'Cert', href: '#education' },
    { title: 'Web Design Certificate', sub: 'Dotcom Center', kind: 'Cert', href: '#education' },
    { title: 'Intermediate — Pre-Medical', sub: 'Board of Intermediate Education · 2020–2022', kind: 'Education', href: '#education' },
    { title: 'Matriculation — Science', sub: 'Board of Secondary Education · 2018–2020', kind: 'Education', href: '#education' },
    { title: 'Languages', sub: 'English (Fluent), Sindhi (Native), Urdu (Fluent)', kind: 'About', href: '#skills' },
    { title: 'Contact Raj Kumar Solanky', sub: 'rajkumar.solinky@gmail.com · +92 302 1346064', kind: 'Contact', href: '#about' },
    { title: 'Download CV PDF', sub: 'Raj Kumar Cv.pdf', kind: 'CV', external: 'Raj%20Kumar%20Cv.pdf' }
  ];

  // ------------------------------------------------------------------
  // 1. Scroll progress + sticky header styling + active nav tab
  // ------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const navTabs = Array.from(document.querySelectorAll('.nav-tab'));
  const sectionEls = navTabs
    .map((t) => document.getElementById(t.dataset.section))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
    header.classList.toggle('scrolled', doc.scrollTop > 36);

    const probe = window.scrollY + 180;
    let activeId = 'explore';
    for (const sec of sectionEls) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    navTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.section === activeId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------------
  // 2. Ambient Glow Toggle (optional — kept guarded for header swap)
  // ------------------------------------------------------------------
  const fxBtn = document.getElementById('fx-toggle');
  const fxLabel = document.getElementById('fx-label');
  let fxEnabled = true;

  if (fxBtn && fxLabel) {
    fxBtn.addEventListener('click', () => {
      fxEnabled = !fxEnabled;
      document.body.classList.toggle('fx-off', !fxEnabled);
      fxBtn.setAttribute('aria-pressed', String(fxEnabled));
      fxLabel.textContent = fxEnabled ? 'Glow on' : 'Glow off';
      if (!fxEnabled) stopAutoSlide();
      else startAutoSlide();
    });
  }

  // ------------------------------------------------------------------
  // 3. Asymmetric Hero Carousel (guarded when using minimal hero)
  // ------------------------------------------------------------------
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const heroViewport = document.getElementById('hero-viewport');
  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    document.body.dataset.slide = String(currentSlide);
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => {
      const isActive = i === currentSlide;
      d.classList.toggle('active', isActive);
      d.setAttribute('aria-selected', String(isActive));
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (!slides.length || !fxEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    slideTimer = window.setInterval(() => showSlide(currentSlide + 1), 8500);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.goto));
      startAutoSlide();
    });
  });

  if (heroViewport && slides.length) {
    heroViewport.addEventListener('mouseenter', stopAutoSlide);
    heroViewport.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  // ------------------------------------------------------------------
  // 4. Category / Tech Filter Tiles (filters projects + highlights skills)
  // ------------------------------------------------------------------
  const filterTiles = Array.from(document.querySelectorAll('.filter-tile'));
  const projectCards = Array.from(document.querySelectorAll('.poster-card[data-project]'));
  const skillChips = Array.from(document.querySelectorAll('.skill-chip'));
  const projectCount = document.getElementById('project-count');
  const resetBtn = document.getElementById('reset-filter');
  const emptyBox = document.getElementById('filter-empty');
  const emptyName = document.getElementById('filter-empty-name');
  const emptyResetBtn = document.getElementById('empty-reset-btn');

  function applyFilter(filterKey, label) {
    filterTiles.forEach((t) => t.classList.toggle('active', t.dataset.filter === filterKey));

    let visible = 0;
    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || '').split(' ');
      const show = filterKey === 'all' || tags.includes(filterKey);
      card.classList.toggle('is-hidden', !show);
      if (show) visible += 1;
    });

    skillChips.forEach((chip) => {
      const skillTags = (chip.dataset.skill || '').split(' ');
      chip.classList.toggle('highlighted', filterKey !== 'all' && skillTags.includes(filterKey));
    });

    if (filterKey === 'all') {
      projectCount.textContent = `${visible} projects built`;
      resetBtn.classList.remove('show');
      emptyBox.classList.remove('show');
    } else {
      projectCount.textContent = `${visible} matching ${visible === 1 ? 'project' : 'projects'} · ${label}`;
      resetBtn.classList.add('show');
      if (visible === 0) {
        emptyName.textContent = label;
        emptyBox.classList.add('show');
      } else {
        emptyBox.classList.remove('show');
      }
    }
  }

  filterTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const label = tile.querySelector('span:last-child').textContent;
      applyFilter(tile.dataset.filter, label);
    });
  });

  function clearFilter() {
    applyFilter('all', 'All Universe');
  }
  resetBtn.addEventListener('click', clearFilter);
  emptyResetBtn.addEventListener('click', clearFilter);

  // ------------------------------------------------------------------
  // 5. Horizontal Shelf Scroll Arrow Buttons
  // ------------------------------------------------------------------
  document.querySelectorAll('.arrow-btn[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.scrollTarget);
      if (!track) return;
      const dir = Number(btn.dataset.dir) || 1;
      track.scrollBy({ left: dir * 340, behavior: 'smooth' });
    });
  });

  // ------------------------------------------------------------------
  // 5b. Certificates Poster Grid + Track Filter + Show All Toggle
  // ------------------------------------------------------------------
  const certGrid = document.getElementById('cert-poster-grid');
  const certTabs = Array.from(document.querySelectorAll('.cert-tab'));
  const certCount = document.getElementById('cert-count');
  const certMoreWrap = document.getElementById('cert-more-wrap');
  const certToggleAllBtn = document.getElementById('cert-toggle-all');
  let activeCertFilter = 'all';
  let showAllCerts = false;

  function renderCertificates() {
    if (!certGrid) return;
    const filtered =
      activeCertFilter === 'all'
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.track === activeCertFilter);

    const visibleList =
      activeCertFilter === 'all' && !showAllCerts
        ? filtered.filter((c) => c.featured)
        : filtered;

    certGrid.innerHTML = '';
    visibleList.forEach((cert) => {
      const card = document.createElement('article');
      card.className = `cert-poster-card ${cert.theme}`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Preview ${cert.title} certificate`);

      const badgesHtml = cert.badges
        .map((b) => `<span class="status-pill ${b.cls}">${b.label}</span>`)
        .join('');
      const tagsHtml = cert.tags
        .map((t) => `<span class="mini-tag">${t}</span>`)
        .join('');

      const encodedImg = `certification/${encodeURIComponent(cert.file)}`;
      card.innerHTML = `
        <img src="${encodedImg}" alt="${cert.title} certificate" class="cert-poster-img" loading="lazy" />
        <div class="poster-scrim"></div>
        <div class="poster-badges">${badgesHtml}</div>
        <div class="poster-body">
          <div class="poster-cat">${cert.cat}</div>
          <h3 class="cert-poster-title">${cert.title}</h3>
          <div class="cert-poster-meta">
            <span>${cert.issuer}</span>
            <span class="meta-dot">•</span>
            <span>${cert.date}</span>
          </div>
          <div class="poster-tags">${tagsHtml}</div>
        </div>
      `;

      const open = () => openCertModal(cert.id);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
      certGrid.appendChild(card);
    });

    if (activeCertFilter === 'all') {
      certCount.textContent = showAllCerts
        ? `Showing all ${filtered.length} verified certificates`
        : `Showing ${visibleList.length} featured of ${filtered.length} verified certificates`;
      certMoreWrap.style.display = 'flex';
      certToggleAllBtn.textContent = showAllCerts
        ? 'Show featured only'
        : `Show all ${filtered.length} certificates`;
    } else {
      certCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'certificate' : 'certificates'} in this track`;
      certMoreWrap.style.display = 'none';
    }
  }

  certTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCertFilter = tab.dataset.certFilter;
      certTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCertificates();
    });
  });

  if (certToggleAllBtn) {
    certToggleAllBtn.addEventListener('click', () => {
      showAllCerts = !showAllCerts;
      renderCertificates();
    });
  }

  renderCertificates();

  // ------------------------------------------------------------------
  // 6. Modals (Project Detail, Certificate PDF, Profile, Quick Search)
  // ------------------------------------------------------------------
  const projectModal = document.getElementById('project-modal');
  const certModal = document.getElementById('cert-modal');
  const profileModal = document.getElementById('profile-modal');
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  function openModal(el) {
    closeAllModals();
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    const imgEl = document.getElementById('cm-img');
    if (imgEl && certModal.classList.contains('open')) imgEl.src = '';
    [projectModal, certModal, profileModal, searchModal].forEach((m) => m && m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  function openCertModal(id) {
    const cert = CERTIFICATES.find((c) => c.id === id);
    if (!cert) return;

    const encodedFile = `certification/${encodeURIComponent(cert.file)}`;
    const imgEl = document.getElementById('cm-img');
    imgEl.src = encodedFile;
    imgEl.alt = `${cert.title} certificate`;
    document.getElementById('cm-title').textContent = cert.title;
    document.getElementById('cm-cat').textContent = cert.cat;
    document.getElementById('cm-issuer').textContent = cert.issuer;
    document.getElementById('cm-date').textContent = cert.date;
    document.getElementById('cm-id').textContent = cert.certId;
    document.getElementById('cm-open-img').href = encodedFile;
    document.getElementById('cm-verify').href = cert.verifyUrl;

    document.getElementById('cm-badges').innerHTML = cert.badges
      .map((b) => `<span class="status-pill ${b.cls}">${b.label}</span>`)
      .join('');

    const hw = document.getElementById('cm-highlights-wrap');
    const hl = document.getElementById('cm-highlights');
    if (cert.courses && cert.courses.length) {
      hw.style.display = 'block';
      hl.innerHTML = cert.courses.map((c) => `<li>${c}</li>`).join('');
    } else {
      hw.style.display = 'none';
      hl.innerHTML = '';
    }

    openModal(certModal);
  }

  function openProjectModal(id) {
    const data = PROJECTS[id];
    if (!data) return;

    const img = document.getElementById('pm-img');
    img.src = data.image;
    img.alt = data.title;
    img.style.objectPosition = data.imgPosition || 'center center';
    document.getElementById('pm-title').textContent = data.title;
    document.getElementById('pm-cat').textContent = data.cat;
    document.getElementById('pm-desc').textContent = data.desc;

    const badgesEl = document.getElementById('pm-badges');
    badgesEl.innerHTML = data.badges
      .map((b) => `<span class="status-pill ${b.cls}">${b.label}</span>`)
      .join('');

    const highlightsEl = document.getElementById('pm-highlights');
    highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');

    const stackEl = document.getElementById('pm-stack');
    stackEl.innerHTML = data.stack.map((s) => `<span class="skill-chip">${s}</span>`).join('');

    const mailSubject = encodeURIComponent(`Inquiry about ${data.title} — RajUniverse`);
    const contactBtn = document.getElementById('pm-contact');
    contactBtn.href = `mailto:rajkumar.solinky@gmail.com?subject=${mailSubject}`;

    const liveBtn = document.getElementById('pm-live');
    if (liveBtn) {
      if (data.liveUrl) {
        liveBtn.href = data.liveUrl;
        liveBtn.style.display = 'inline-flex';
        contactBtn.className = 'btn-glass-pill';
      } else {
        liveBtn.style.display = 'none';
        contactBtn.className = 'btn-solid-white';
      }
    }

    const githubBtn = document.getElementById('pm-github');
    if (githubBtn) {
      if (data.githubUrl) {
        githubBtn.href = data.githubUrl;
        githubBtn.style.display = 'inline-flex';
      } else {
        githubBtn.style.display = 'none';
      }
    }

    const postBtn = document.getElementById('pm-post');
    if (postBtn) {
      if (data.postUrl) {
        postBtn.href = data.postUrl;
        postBtn.style.display = 'inline-flex';
      } else {
        postBtn.style.display = 'none';
      }
    }

    openModal(projectModal);
  }

  // Trigger project & profile modals from cards
  document.querySelectorAll('[data-project]').forEach((card) => {
    const open = () => openProjectModal(card.dataset.project);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  document.querySelectorAll('[data-action="profile"]').forEach((card) => {
    const open = () => openModal(profileModal);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  const openProfileBtn = document.getElementById('open-profile');
  if (openProfileBtn) {
    openProfileBtn.addEventListener('click', () => openModal(profileModal));
  }

  // Backdrop and close button handlers
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeAllModals();
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  // Search Modal logic
  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q)
    );

    searchResults.innerHTML = '';
    if (matches.length === 0) {
      searchResults.innerHTML = `<div style="padding:20px;text-align:center;color:rgba(255,255,255,0.55);font-size:0.88rem">No matches for "${query}"</div>`;
      return;
    }

    matches.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-item';
      btn.innerHTML = `
        <div>
          <div class="search-item-title">${item.title}</div>
          <div class="search-item-sub">${item.sub}</div>
        </div>
        <span class="search-item-kind">${item.kind}</span>
      `;
      btn.addEventListener('click', () => {
        closeAllModals();
        if (item.action) {
          item.action();
        } else if (item.external) {
          window.open(item.external, '_blank', 'noopener');
        } else if (item.href) {
          const target = document.querySelector(item.href);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
      searchResults.appendChild(btn);
    });
  }

  function openSearch() {
    openModal(searchModal);
    searchInput.value = '';
    renderSearch('');
    window.setTimeout(() => searchInput.focus(), 40);
  }

  document.getElementById('open-search').addEventListener('click', openSearch);
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearch();
    }
  });

  // ------------------------------------------------------------------
  // 7. Reveal animations on scroll
  // ------------------------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
