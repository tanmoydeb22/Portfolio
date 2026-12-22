/**
 * ============================================================================
 * TANMOY — SINGLE SOURCE OF PORTFOLIO CONTENT (data.js)
 * ============================================================================
 * Edit this file to update all copy, links, projects, skills, and timeline
 * entries across the entire site (both English and বাংলা views).
 *
 * Asset drop-in paths (inside /public):
 * - Portrait photo:   public/images/portrait.jpg
 * - Resume PDF:       public/resume.pdf
 * - Project visuals:  public/images/projects/<filename>
 * ============================================================================
 */

export const SITE_META = {
  brandWordmark: 'TANMOY',
  fullName: 'Tanmoy Chandra Deb',
  shortName: 'Tanmoy',
  university: 'Gopalganj Science and Technology University (GSTU)',
  universityShort: 'GSTU',
  department: {
    en: 'Computer Science & Engineering (CSE) · GSTU',
    bn: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (সিএসই) · জিএসটিইউ',
  },
  departmentShort: 'Computer Science & Engineering (CSE)',
  location: 'Dhaka, Bangladesh',
  coordinates: '23.8103° N, 90.4125° E',
  timezone: 'Asia/Dhaka',
  timezoneLabel: 'UTC+6',
  availability: {
    en: 'Open to internships',
    bn: 'ইন্টার্নশিপের জন্য উন্মুক্ত',
  },
  resumePath: '/resume.pdf',
  resumeFileName: 'Tanmoy_CSE_GSTU_Resume.pdf',
  portraitPath: '/images/portrait.jpg',
  portraitAlt: 'Portrait photograph of Tanmoy Chandra Deb, CSE student at GSTU',
};

export const HERO_COPY = {
  eyebrow: {
    en: 'DATA SCIENCE & MERN STACK — BANGLADESH',
    bn: 'ডেটা সায়েন্স ও মার্ন স্ট্যাক — বাংলাদেশ',
  },
  interlockPrefix: {
    en: 'Building',
    bn: 'নির্মাতা',
  },
  interlockItalic: {
    en: 'data-driven systems.',
    bn: 'ডেটা-চালিত সফটওয়্যার।',
  },
  positioning: {
    en: 'Focused on Data Science and predictive ML pipelines in Python — backed by full-stack MERN engineering for real-world digital products in Bangladesh.',
    bn: 'পাইথনে ডেটা সায়েন্স ও মেশিন লার্নিং পাইপলাইন আমার মূল ক্ষেত্র — পাশাপাশি বাংলাদেশের বাস্তব সমস্যার জন্য মার্ন স্ট্যাকে ফুল-স্ট্যাক ওয়েব প্রোডাক্ট তৈরি করি।',
  },
  scrollCue: {
    en: 'Scroll to inspect',
    bn: 'নিচে দেখুন',
  },
  ctas: {
    work: { en: 'View Work', bn: 'প্রজেক্ট দেখুন' },
    cv: { en: 'Download CV', bn: 'সিভি ডাউনলোড' },
    contact: { en: 'Contact', bn: 'যোগাযোগ' },
  },
};

export const ABOUT_DATA = {
  sectionIndex: '01',
  sectionLabel: { en: 'About', bn: 'পরিচিতি' },
  pullQuote: {
    en: 'Good models belong in production, and good software earns its keep when it turns raw data and real workflows into clear decisions.',
    bn: 'ভালো মডেল শুধু নোটবুকে নয়, প্রোডাকশনে কাজ করে — আর ভালো সফটওয়্যার অগোছালো ডেটা ও বাস্তব কাজকে সহজ সিদ্ধান্তে রূপ দেয়।',
  },
  bio: {
    en: [
      'I am Tanmoy, a Computer Science & Engineering undergraduate at Gopalganj Science and Technology University (GSTU), based in Bangladesh.',
      'My primary focus is Data Science and Machine Learning in Python — taking tabular datasets from cleaning, exploratory analysis, and cross-validated Scikit-learn modeling all the way to FastAPI inference services.',
      'Alongside Data Science, I build full-stack web products with the MERN stack and SQL — from telemedicine and academic portals to B2B marketplaces grounded in real local workflows.',
    ],
    bn: [
      'আমি তন্ময়, গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (GSTU)-এর কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE) বিভাগের একজন শিক্ষার্থী।',
      'আমার প্রধান কাজের ক্ষেত্র হলো পাইথনে ডেটা সায়েন্স ও মেশিন লার্নিং — ডেটা ক্লিনিং, বিশ্লেষণ ও Scikit-learn মডেলিং থেকে শুরু করে FastAPI দিয়ে প্রোডাকশন এপিআই তৈরি।',
      'পাশাপাশি MERN স্ট্যাক ও SQL ব্যবহার করে বাস্তব প্রয়োজনের ফুল-স্ট্যাক ওয়েব সিস্টেম তৈরি করি — টেলিমেডিসিন ও বিশ্ববিদ্যালয় পোর্টাল থেকে বিটুবি মার্কেটপ্লেস পর্যন্ত।',
    ],
  },
  // Grounded facts (zero inflated statistics)
  honestFacts: [
    {
      index: 'A',
      label: { en: 'Academic Base', bn: 'শিক্ষা প্রতিষ্ঠান' },
      value: { en: 'B.Sc. in CSE · GSTU', bn: 'বিএসসি ইন সিএসই · জিএসটিইউ' },
      detail: {
        en: 'Gopalganj Science and Technology University (following HSC Science at Govt. Science College & SSC Science at Govt. Science College Attached High School).',
        bn: 'গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (এর আগে সরকারি বিজ্ঞান কলেজ থেকে বিজ্ঞান বিভাগে এইচএসসি ও এসএসসি)।',
      },
    },
    {
      index: 'B',
      label: { en: 'Primary Focus', bn: 'মূল লক্ষ্য' },
      value: {
        en: 'Data Science & ML · Secondary: MERN Stack',
        bn: 'ডেটা সায়েন্স ও এমএল · পাশাপাশি মার্ন স্ট্যাক',
      },
      detail: {
        en: 'Python, Pandas, NumPy, Matplotlib, Scikit-learn pipelines & FastAPI inference — paired with end-to-end MERN & SQL web engineering.',
        bn: 'Python, Pandas, NumPy, Matplotlib, Scikit-learn পাইপলাইন ও FastAPI — পাশাপাশি MERN ও SQL দিয়ে ফুল-স্ট্যাক ওয়েব ইঞ্জিনিয়ারিং।',
      },
    },
  ],
  education: [
    {
      id: 'bsc-gstu',
      period: 'Nov 2023 — Present',
      degree: {
        en: 'B.Sc. in Computer Science & Engineering (CSE)',
        bn: 'বিএসসি ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (সিএসই)',
      },
      institution: {
        en: 'Gopalganj Science and Technology University (GSTU)',
        bn: 'গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (জিএসটিইউ)',
      },
      track: { en: 'Undergraduate · CSE', bn: 'স্নাতক · সিএসই' },
    },
    {
      id: 'hsc-gsc',
      period: '2022',
      degree: {
        en: 'Higher Secondary Certificate (HSC)',
        bn: 'উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি)',
      },
      institution: {
        en: 'Govt. Science College',
        bn: 'সরকারি বিজ্ঞান কলেজ',
      },
      track: { en: 'Group: Science', bn: 'বিভাগ: বিজ্ঞান' },
    },
    {
      id: 'ssc-gscahs',
      period: '2020',
      degree: {
        en: 'Secondary School Certificate (SSC)',
        bn: 'মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি)',
      },
      institution: {
        en: 'Govt. Science College Attached High School',
        bn: 'সরকারি বিজ্ঞান কলেজ সংযুক্ত হাই স্কুল',
      },
      track: { en: 'Group: Science', bn: 'বিভাগ: বিজ্ঞান' },
    },
  ],
};

export const SKILLS_DATA = {
  sectionIndex: '02',
  sectionLabel: { en: 'Technical Index', bn: 'প্রযুক্তিগত সূচি' },
  heading: {
    en: 'Tools & Architecture Spec-Sheet',
    bn: 'প্রযুক্তি ও আর্কিটেকচার স্পেক-শিট',
  },
  subcopy: {
    en: 'Inspect each discipline row to see how every language, framework, and library is applied across production builds.',
    bn: 'প্রতিটি বিভাগে ক্লিক বা হোভার করে দেখুন কীভাবে প্রতিটি ভাষা ও ফ্রেমওয়ার্ক বাস্তব প্রজেক্টে ব্যবহৃত হয়েছে।',
  },
  marqueeItems: [
    'Python',
    'Pandas',
    'NumPy',
    'Scikit-learn',
    'Matplotlib',
    'FastAPI',
    'SQL',
    'JavaScript',
    'React',
    'Node.js',
    'Express',
    'MongoDB',
    'Tailwind CSS',
    'C',
    'C++',
    'Git',
    'Postman',
  ],
  groups: [
    {
      code: '01',
      category: { en: 'Data Science & ML', bn: 'ডেটা সায়েন্স ও এমএল' },
      summary: {
        en: 'Primary discipline — turning raw tabular records into cleaned datasets, visual diagnostics, cross-validated ML pipelines, and deployed FastAPI inference services.',
        bn: 'মূল ক্ষেত্র — কাঁচা ডেটা পরিষ্কার, বিশ্লেষণ, ক্রস-ভ্যালিডেটেড মেশিন লার্নিং পাইপলাইন এবং FastAPI দিয়ে প্রোডাকশন মডেল ডেলিভারি।',
      },
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'FastAPI'],
      usageNotes: [
        { term: 'Pandas & NumPy', note: 'Dataframe wrangling, vectorized numerical transformations, missing-value and feature pipelines.' },
        { term: 'Scikit-learn', note: 'Pipeline & ColumnTransformer preprocessing, cross-validated hyperparameter tuning, and regression/classification models.' },
        { term: 'Matplotlib', note: 'Distribution diagnostics, comparative plots, and readable analytical charts.' },
        { term: 'FastAPI', note: 'Serving trained ML pipelines behind Pydantic-validated REST APIs with CORS and OpenAPI Swagger docs.' },
      ],
    },
    {
      code: '02',
      category: { en: 'Languages', bn: 'প্রোগ্রামিং ভাষা' },
      summary: {
        en: 'Core languages spanning data scripting, relational querying, full-stack web systems, and algorithmic problem solving.',
        bn: 'ডেটা স্ক্রিপ্টিং, ডেটাবেজ কোয়েরি, ওয়েব সিস্টেম এবং অ্যালগরিদম সমাধানের মূল ভাষা।',
      },
      items: ['Python', 'SQL', 'JavaScript', 'C', 'C++'],
      usageNotes: [
        { term: 'Python', note: 'Primary language for exploratory data analysis, tabular cleaning, feature engineering, ML modeling, and FastAPI services.' },
        { term: 'SQL', note: 'Normalized relational schemas, joins, constraints, and analytical/transactional querying.' },
        { term: 'JavaScript (ES2023+)', note: 'Full-stack frontend interfaces, Node.js REST APIs, and real-time WebSocket state.' },
        { term: 'C / C++', note: 'Data structures, algorithms, memory fundamentals, and university CSE coursework.' },
      ],
    },
    {
      code: '03',
      category: { en: 'MERN Stack', bn: 'মার্ন স্ট্যাক' },
      summary: {
        en: 'Secondary engineering track — end-to-end JavaScript web architecture turning data models and real workflows into responsive products.',
        bn: 'সহায়ক দক্ষতা — ডেটাবেজ মডেলিং ও এপিআই সিকিউরিটি থেকে শুরু করে রেস্পন্সিভ ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন নির্মাণ।',
      },
      items: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      usageNotes: [
        { term: 'React + Tailwind CSS', note: 'Component architectures, accessible forms, role-based dashboards, responsive design systems.' },
        { term: 'Node.js + Express', note: 'Modular controllers, JWT authentication, rate limiting, file uploads, and Socket.io rooms.' },
        { term: 'MongoDB', note: 'Document modeling for B2B product catalogs, wholesale inquiries, chat threads, and orders.' },
      ],
    },
    {
      code: '04',
      category: { en: 'Developer Tools', bn: 'ডেভেলপার টুলস' },
      summary: {
        en: 'Daily engineering workflow for version control, API verification, debugging, and shipping cleanly.',
        bn: 'ভার্সন কন্ট্রোল, এপিআই টেস্টিং এবং নির্ভরযোগ্য সফটওয়্যার ডেলিভারির প্রতিদিনের টুলস।',
      },
      items: ['Git', 'GitHub', 'Postman', 'VS Code'],
      usageNotes: [
        { term: 'Git & GitHub', note: 'Branching workflows, atomic commits, pull requests, and structured repository documentation.' },
        { term: 'Postman', note: 'Endpoint collections, FastAPI/Express payload testing, JWT auth flows, and edge-case validation.' },
        { term: 'VS Code', note: 'Python notebook/API workflows, multi-repo debugging, and integrated terminal tooling.' },
      ],
    },
  ],
};

export const PROJECTS_DATA = {
  sectionIndex: '03',
  sectionLabel: { en: 'Selected Works', bn: 'নির্বাচিত প্রজেক্ট' },
  heading: {
    en: 'Six Systems Across Machine Learning & Full-Stack Web',
    bn: 'মেশিন লার্নিং ও ফুল-স্ট্যাক ওয়েবে নির্মিত ছয়টি সিস্টেম',
  },
  items: [
    {
      id: 'mindpulse',
      index: '01',
      layout: 'media-right',
      statusLabel: {
        en: 'Case Study · Live Deployment',
        bn: 'কেস স্টাডি · লাইভ ডেপ্লয়মেন্ট',
      },
      title: 'MindPulse — Student Mental Health Score Predictor',
      category: 'Machine Learning & Prediction API',
      year: '2026',
      role: 'ML Engineer & Backend Developer',
      problem: {
        en: 'Student mental wellbeing is shaped by overlapping behavioral, social media, daily routine, and stress factors that are hard to quantify consistently without a validated predictive pipeline.',
        bn: 'শিক্ষার্থীদের মানসিক সুস্থতা জীবনযাত্রা, সোশ্যাল মিডিয়া ব্যবহার, দৈনন্দিন রুটিন ও মানসিক চাপের সমন্বিত প্রভাবে নির্ভরশীল — যাচাইকৃত প্রেডিক্টিভ পাইপলাইন ছাড়া এর ধারাবাহিক মূল্যায়ন কঠিন।',
      },
      image: '/images/projects/mindpulse.jpg',
      imageWidth: 1600,
      imageHeight: 900,
      imageAlt: 'Live screenshot of MindPulse Student Mental Health Score Predictor showing the Student Profile and Social Media Habits form alongside the 0 to 10 live score panel',
      isLightScreenshot: false,
      tags: ['Python', 'Scikit-learn', 'Pandas', 'Random Forest', 'FastAPI', 'Pydantic', 'JavaScript'],
      githubUrl: 'https://github.com/tanmoydeb22/MindPulse-Student_Mental_Health_Predictor',
      githubLinkType: 'repo',
      liveUrl: 'https://mindpulse-22f6.onrender.com/',
      caseStudy: {
        problemDetail:
          'Estimating a student’s Mental Health Score on a 0–10 scale from demographic, social media behavior, daily routine, and stress-level records requires processing mixed numeric, ordinal, and nominal features consistently without train-test leakage while improving on simple linear baselines.',
        solution:
          'Trained and evaluated Linear Regression (Test R² 0.7514, MAE 0.5200) against a Random Forest Regressor on 5,000 student records across 12 behavioral, lifestyle, and demographic features (80/20 train-test split). Tuned the Random Forest pipeline with 5-fold RandomizedSearchCV (n_estimators=500, max_depth=25) to achieve Test R² 0.8997, MAE 0.3149, and RMSE 0.4232, served via FastAPI with a pure HTML5/CSS3/vanilla JavaScript frontend and deployed live.',
        architecture: [
          'Unified scikit-learn Pipeline + ColumnTransformer applying StandardScaler, OrdinalEncoder for Stress_Level, and OneHotEncoder for nominal features',
          'Model comparison on 5,000 student records (12 features, 80/20 split): Linear Regression baseline (R² 0.7514, MAE 0.5200) vs tuned Random Forest (5-fold RandomizedSearchCV, n_estimators=500, max_depth=25 -> R² 0.8997, MAE 0.3149, RMSE 0.4232)',
          'FastAPI inference backend with Pydantic schema validation, CORS configuration, and interactive Swagger UI at /docs',
          'Framework-free HTML5, CSS3, and vanilla JavaScript frontend submitting student profiles to the API for 0–10 Mental Health Score prediction',
        ],
        learnings:
          'Wrapping StandardScaler, OrdinalEncoder, and OneHotEncoder directly inside a scikit-learn Pipeline alongside the tuned Random Forest ensured identical feature transformations across 5-fold cross-validation and FastAPI inference — preventing train/serve skew while lifting Test R² from 0.7514 to 0.8997.',
      },
    },
    {
      id: 'carebridge',
      index: '02',
      layout: 'media-left',
      statusLabel: {
        en: 'Case Study · Local Preview',
        bn: 'কেস স্টাডি · লোকাল প্রিভিউ',
      },
      title: 'CareBridge',
      category: 'Telemedicine & Clinical Platform',
      year: '2026',
      role: 'Full-Stack Developer',
      problem: {
        en: 'Patients outside major urban hospitals face long travel delays to consult specialists, manage family records, or receive structured digital prescriptions.',
        bn: 'জেলা ও মফস্বল পর্যায়ের রোগীদের জন্য বিশেষজ্ঞ ডাক্তারের অ্যাপয়েন্টমেন্ট, অনলাইন পরামর্শ এবং ডিজিটাল প্রেসক্রিপশন সংরক্ষণ এখনো বড় চ্যালেঞ্জ।',
      },
      image: '/images/projects/carebridge.jpg',
      imageWidth: 930,
      imageHeight: 462,
      imageAlt: 'CareBridge telemedicine workspace showing doctor consultation video frame, digital prescription, and instant chat',
      isLightScreenshot: false,
      tags: ['React', 'Node.js', 'Express', 'MySQL', 'Socket.io', 'WebRTC', 'Tailwind CSS'],
      // TODO: replace with project repository URL (and set githubLinkType: 'repo') + liveUrl once published
      githubUrl: 'https://github.com/tanmoydeb22',
      githubLinkType: 'profile',
      liveUrl: '',
      caseStudy: {
        problemDetail:
          'Accessing specialist consultations across Bangladesh often requires hours of inter-district travel, while paper prescriptions and diagnostic reports are routinely misplaced between follow-up visits.',
        solution:
          'Created an end-to-end telemedicine platform supporting hospital and department discovery, doctor slot booking, real-time Socket.io chat and WebRTC video calls, structured digital prescriptions, family member profiles, symptom questionnaires, and doctor recommendations.',
        architecture: [
          'Relational MySQL database with modular Express routes covering appointments, prescriptions, medical reports, and family profiles',
          'Socket.io signaling and real-time messaging supporting remote clinical consultations and instant doctor-patient chat',
          'Web Push notifications and scheduled cron reminders for upcoming consultations',
          'Symptom questionnaire and recommendation flow paired with bilingual React frontend using i18next',
        ],
        learnings:
          'Clinical workflows demand strict role boundaries and predictable error handling — designing relational constraints between appointments, prescriptions, and uploaded lab reports kept patient histories auditable and consistent.',
      },
    },
    {
      id: 'fruitxchange',
      index: '03',
      layout: 'full-bleed',
      statusLabel: {
        en: 'Case Study · Local Preview',
        bn: 'কেস স্টাডি · লোকাল প্রিভিউ',
      },
      title: 'FruitXchange',
      category: 'B2B Agri-Commerce Marketplace',
      year: '2026',
      role: 'Full-Stack Developer & System Architect',
      problem: {
        en: 'Regional fruit growers in Bangladesh lose margin across opaque middlemen tiers with no structured bulk discovery or direct wholesale inquiry channel.',
        bn: 'বাংলাদেশের মৌসুমি ফল চাষিরা মধ্যস্বত্বভোগীদের জটিল শৃঙ্খলে ন্যায্য দাম থেকে বঞ্চিত হন; পাইকারি ক্রেতাদের সাথে সরাসরি লেনদেনের কোনো কাঠামোবদ্ধ মাধ্যম নেই।',
      },
      image: '/images/projects/fruitxchange.jpg',
      imageWidth: 892,
      imageHeight: 498,
      imageAlt: 'FruitXchange B2B wholesale fruit marketplace interface showing Rajshahi mango lots and wholesale inquiry panel',
      isLightScreenshot: false,
      tags: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
      // TODO: replace with project repository URL (and set githubLinkType: 'repo') + liveUrl once published
      githubUrl: 'https://github.com/tanmoydeb22',
      githubLinkType: 'profile',
      liveUrl: '',
      caseStudy: {
        problemDetail:
          'Wholesale fruit trade between producing districts (such as Rajshahi and Sylhet) and urban markets relies heavily on fragmented phone calls, unclear grading, and unrecorded pricing. Both farmers and wholesale buyers lack a reliable system to verify harvest lots, negotiate quantities, and track order fulfillment.',
        solution:
          'Built a multi-role B2B wholesale marketplace featuring verified farmer lot listings, structured wholesale inquiry workflows, real-time Socket.io buyer-farmer negotiation rooms, QR-enabled order verification, bilingual EN/BN support, and automated scheduled cron maintenance.',
        architecture: [
          'Express REST API hardened with Helmet, rate limiting, request validation, and Winston structured logging',
          'MongoDB schemas modeling farmers, seasonal harvest listings, bulk inquiries, reviews, and transaction records',
          'Socket.io real-time chat and notification rooms linking wholesale buyers directly to orchard suppliers',
          'Bilingual interface (English & Bangla) with Cloudinary media pipelines and automated cron jobs',
        ],
        learnings:
          'Designing B2B trade software requires modeling negotiation states cleanly — an inquiry is not an instant cart checkout. Structuring state transitions between inquiry, counter-offer, confirmation, and settlement prevented race conditions across concurrent buyers.',
      },
    },
    {
      id: 'fabriclink-bd',
      index: '04',
      layout: 'media-left',
      statusLabel: {
        en: 'Case Study · Local Preview',
        bn: 'কেস স্টাডি · লোকাল প্রিভিউ',
      },
      title: 'FabricLink BD',
      category: 'B2B Garments & Textile Portal',
      year: '2026',
      role: 'Full-Stack MERN Engineer',
      problem: {
        en: 'Garment factories and buying houses in Bangladesh spend days chasing fabric GSM specs, MOQs, and trim availability across disconnected supplier spreadsheets.',
        bn: 'বাংলাদেশের গার্মেন্টস ফ্যাক্টরি ও বায়িং হাউসগুলোর ফ্যাব্রিক GSM, MOQ ও অ্যাক্সেসরিজ সোর্সিং এখনো বিচ্ছিন্ন স্প্রেডশিট ও ফোনের ওপর নির্ভরশীল।',
      },
      image: '/images/projects/fabriclink.jpg',
      imageWidth: 1004,
      imageHeight: 588,
      imageAlt: 'FabricLink BD garments fabric and accessories sourcing portal displaying fabric swatches and shipment tracking',
      isLightScreenshot: false,
      tags: ['React', 'Vite', 'Express', 'MongoDB', 'Socket.io', 'Leaflet', 'Tailwind CSS'],
      // TODO: replace with project repository URL (and set githubLinkType: 'repo') + liveUrl once published
      githubUrl: 'https://github.com/tanmoydeb22',
      githubLinkType: 'profile',
      liveUrl: '',
      caseStudy: {
        problemDetail:
          'Bangladesh’s RMG ecosystem moves rapidly, yet sourcing woven fabrics, knit jerseys, and garment trims still happens across ad-hoc messaging apps. Buyers struggle to compare GSM specifications, minimum order quantities, supplier locations, and shipment statuses in one place.',
        solution:
          'Engineered a dedicated B2B sourcing portal with categorized textile & accessories catalogs, supplier verification dashboards, real-time Socket.io messaging, interactive Leaflet geographic mapping, order management, and shipment status pipelines.',
        architecture: [
          'MERN stack backend with Express, Mongoose, XSS/NoSQL sanitization, and Cloudinary multi-image uploads',
          'React + Vite frontend powered by TanStack Query, Zustand state management, and Recharts analytics',
          'Real-time buyer-supplier Socket.io chat paired with persistent wishlist, order, and shipment modules',
          'Leaflet mapping integration for supplier warehouse and regional hub discovery across Bangladesh',
        ],
        learnings:
          'Textile procurement lives in the details — indexing catalog filters around GSM, MOQ, weave type, and supplier verification turned search performance and schema design into the core UX driver.',
      },
    },
    {
      id: 'gstu-portal',
      index: '05',
      layout: 'media-right',
      statusLabel: {
        en: 'Case Study · Local Build',
        bn: 'কেস স্টাডি · লোকাল বিল্ড',
      },
      title: 'GSTU Course Registration System',
      category: 'University Academic Portal',
      year: '2026',
      role: 'Lead Full-Stack Developer',
      problem: {
        en: 'Manual paper forms and disconnected fee slips create bottlenecks every semester for students, faculty advisors, and administrative staff at GSTU.',
        bn: 'হাতে-কলমে ফর্ম পূরণ ও আলাদা ব্যাংক রসিদের কারণে প্রতি সেমিস্টারে শিক্ষার্থী, শিক্ষক ও প্রশাসনিক কর্মকর্তাদের দীর্ঘ জটিলতায় পড়তে হয়।',
      },
      image: '/images/projects/gstu-portal.png',
      imageWidth: 1914,
      imageHeight: 903,
      imageAlt: 'Real screenshot of GSTU Course Registration System student dashboard showing course schedule and GPA overview',
      isLightScreenshot: true,
      tags: ['React', 'TypeScript', 'Express', 'MySQL', 'SSLCommerz', 'PDFKit', 'Socket.io'],
      githubUrl: 'https://github.com/tanmoydeb22/GSTU_Portal',
      githubLinkType: 'repo',
      // TODO: add liveUrl once hosted publicly
      liveUrl: '',
      caseStudy: {
        problemDetail:
          'Every semester registration cycle involves multi-office signatures, retake/improvement verification, manual bank fee receipts, and delayed result compilation across departments.',
        solution:
          'Built a multi-role academic portal for Gopalganj Science and Technology University (Student, Teacher, Staff, and Admin workspaces) automating regular and retake course enrollment, SSLCommerz online fee payments with webhook reconciliation, GPA tracking, teacher grading, and QR/barcode PDF admit cards and transcripts.',
        architecture: [
          'TypeScript + React frontend with TanStack Table, Recharts GPA visualization, and role-gated navigation',
          'Node.js + Express + MySQL relational backend handling credit limits, retake rules, and semester offerings',
          'SSLCommerz payment gateway integration with verified server-side webhook processing',
          'Automated server-side PDF & Excel generation (PDFKit, QR/Barcode stamps, ExcelJS bulk rosters)',
        ],
        learnings:
          'Integrating payment webhooks with academic enrollment taught me idempotency the hard way: guaranteeing a student’s registration state updates once — even under retries or dropped connections — is essential in real institutional software.',
      },
    },
    {
      id: 'tutorkhujo',
      index: '06',
      layout: 'full-bleed-split',
      statusLabel: {
        en: 'Case Study · Local Build',
        bn: 'কেস স্টাডি · লোকাল বিল্ড',
      },
      title: 'TutorKhujo',
      category: 'Location-Aware Tutor Matching',
      year: '2026',
      role: 'Full-Stack Developer',
      problem: {
        en: 'Guardians and university student tutors across Bangladesh rely on noisy social media groups and commission agencies to find reliable home or online tuition.',
        bn: 'বাংলাদেশে অভিভাবক ও টিউটররা এখনো অগোছালো সোশ্যাল মিডিয়া গ্রুপ বা কমিশনভিত্তিক এজেন্সির ওপর নির্ভর করেন — যাচাইকৃত ও এলাকাভিত্তিক ম্যাচিংয়ের অভাব রয়েছে।',
      },
      image: '/images/projects/tutorkhujo.png',
      imageWidth: 1900,
      imageHeight: 872,
      imageAlt: 'Real screenshot of TutorKhujo job board with district filter, medium selection, and tuition posting cards',
      isLightScreenshot: true,
      tags: ['React', 'Vite', 'Express', 'MySQL', 'Sequelize', 'Socket.io', 'Tailwind CSS'],
      // TODO: replace with project repository URL (and set githubLinkType: 'repo') + liveUrl once published
      githubUrl: 'https://github.com/tanmoydeb22',
      githubLinkType: 'profile',
      liveUrl: '',
      caseStudy: {
        problemDetail:
          'Matching guardians with qualified tutors requires filtering simultaneously by district/area, Bangla or English medium, class level, subjects, days per week, and salary budget — something unstructured Facebook posts handle poorly.',
        solution:
          'Built a structured two-sided tutor matching platform tailored to Bangladesh’s administrative geography, offering multi-facet tuition job boards, tutor discovery, bookmarking, direct Socket.io messaging, and AI-assisted matching workflows.',
        architecture: [
          'Express + Sequelize ORM backend integrated with Bangladesh district/upazila location datasets',
          'Two-sided Guardian and Tutor dashboards with structured posting, application tracking, and saved jobs',
          'Real-time Socket.io chat interface connecting shortlisted tutors and guardians without intermediaries',
          'Cloudinary profile media handling, Joi validation, and rate-limited authentication endpoints',
        ],
        learnings:
          'Structuring Bangladesh-specific search facets (medium, class level, district/upazila, BDT budget sliders) made filter clarity far more valuable than complex animations — guardians find matches in seconds when inputs match local terminology.',
      },
    },
  ],
};

export const JOURNEY_DATA = {
  sectionIndex: '04',
  sectionLabel: { en: 'Chronicle', bn: 'পথচলা' },
  heading: {
    en: 'Education, Foundations & Builds',
    bn: 'শিক্ষা, ভিত্তি ও নির্মাণের ধাপ',
  },
  hint: {
    en: 'Scroll horizontally through milestones',
    bn: 'মাইলফলকগুলো দেখতে স্ক্রল করুন',
  },
  milestones: [
    {
      id: 'ssc-2020',
      year: '2020',
      tag: 'SSC · SCIENCE',
      title: {
        en: 'Passed SSC — Govt. Science College Attached High School',
        bn: 'এসএসসি উত্তীর্ণ — সরকারি বিজ্ঞান কলেজ সংযুক্ত হাই স্কুল',
      },
      description: {
        en: 'Completed Secondary School Certificate (SSC) in the Science group, building strong foundations in mathematics, physics, and analytical problem solving.',
        bn: 'সরকারি বিজ্ঞান কলেজ সংযুক্ত হাই স্কুল থেকে বিজ্ঞান বিভাগে এসএসসি সম্পন্ন — গণিত ও বিজ্ঞানে মজবুত ভিত্তি।',
      },
      stack: ['Science Group', 'Mathematics', 'Physics', 'ICT'],
    },
    {
      id: 'hsc-2022',
      year: '2022',
      tag: 'HSC · SCIENCE',
      title: {
        en: 'Passed HSC — Govt. Science College',
        bn: 'এইচএসসি উত্তীর্ণ — সরকারি বিজ্ঞান কলেজ',
      },
      description: {
        en: 'Completed Higher Secondary Certificate (HSC) in Science from Govt. Science College, building the analytical foundation for Computer Science & Engineering.',
        bn: 'সরকারি বিজ্ঞান কলেজ থেকে বিজ্ঞান বিভাগে এইচএসসি সম্পন্ন করে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং-এর জন্য শক্ত ভিত্তি তৈরি।',
      },
      stack: ['Science Group', 'Higher Math', 'Physics', 'Programming Basics'],
    },
    {
      id: 'gstu-2023',
      year: '2023',
      tag: 'NOV 2023 · B.SC. CSE',
      title: {
        en: 'B.Sc. in CSE at GSTU & Core Web Foundations',
        bn: 'GSTU-তে সিএসই ও ওয়েব ফাউন্ডেশন',
      },
      description: {
        en: 'Started B.Sc. in Computer Science & Engineering at Gopalganj Science and Technology University (GSTU) in November 2023, mastering C, C++, SQL schema design, and modern JavaScript.',
        bn: 'নভেম্বর ২০২৩-এ গোপালগঞ্জ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ে সিএসই-তে ভর্তি হয়ে C, C++, SQL ডেটাবেজ ও আধুনিক জাভাস্ক্রিপ্টে দক্ষতা অর্জন।',
      },
      stack: ['C', 'C++', 'SQL', 'JavaScript', 'Git'],
    },
    {
      id: 'mern-2024',
      year: '2024',
      tag: 'FULL-STACK',
      title: {
        en: 'MERN Stack & Real-Time Systems',
        bn: 'মার্ন স্ট্যাক ও রিয়েল-টাইম সিস্টেম',
      },
      description: {
        en: 'Mastered MongoDB, Express, React, Node.js, and Tailwind CSS — building authenticated REST APIs, role-based portals, and live WebSocket communication.',
        bn: 'MongoDB, Express, React, Node.js এবং Tailwind CSS-এ দক্ষ হয়ে অথেনটিকেটেড REST API ও রিয়েল-টাইম সকেট সিস্টেম নির্মাণ।',
      },
      stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
    },
    {
      id: 'ds-2025',
      year: '2025',
      tag: 'DATA SCIENCE',
      title: {
        en: 'Applied Python & Data Science Track',
        bn: 'পাইথন ও ডেটা সায়েন্স যাত্রা',
      },
      description: {
        en: 'Expanded into Python data analysis and machine learning foundations — cleaning structured datasets, plotting visual diagnostics, and prototyping Scikit-learn models.',
        bn: 'Python-এ ডেটা অ্যানালাইসিস ও মেশিন লার্নিং অনুশীলন — Pandas, NumPy, Matplotlib ও Scikit-learn ব্যবহার করে ডেটা-চালিত মডেলিং।',
      },
      stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    },
    {
      id: 'builds-2026',
      year: '2026',
      tag: 'SHIPPING PRODUCTS',
      title: {
        en: 'Six ML & Full-Stack Systems Built',
        bn: 'এমএল ও ফুল-স্ট্যাক মিলিয়ে ছয়টি সিস্টেম',
      },
      description: {
        en: 'Shipped MindPulse (Random Forest + FastAPI, live on Render) alongside CareBridge, FruitXchange, FabricLink BD, GSTU Course Registration System, and TutorKhujo — ready for Data Science, ML, and software engineering internships.',
        bn: 'MindPulse (Random Forest + FastAPI, Render-এ লাইভ) সহ CareBridge, FruitXchange, FabricLink BD, GSTU কোর্স রেজিস্ট্রেশন ও TutorKhujo নির্মাণ — ডেটা সায়েন্স, এমএল ও সফটওয়্যার ইঞ্জিনিয়ারিং ইন্টার্নশিপের জন্য প্রস্তুত।',
      },
      stack: ['ML & FastAPI', 'Telemedicine', 'B2B Marketplaces', 'University Portal', 'Tutor Matching'],
    },
  ],
};

export const RESUME_DATA = {
  sectionIndex: '05',
  sectionLabel: { en: 'Curriculum Vitae', bn: 'জীবনবৃত্তান্ত' },
  heading: {
    en: 'Inspect the full technical record.',
    bn: 'সম্পূর্ণ কারিগরি জীবনবৃত্তান্ত দেখুন।',
  },
  subcopy: {
    en: 'One-page concise CV covering GSTU CSE coursework, Python Data Science & ML pipelines, and secondary MERN full-stack builds — preview right in the browser or download the PDF.',
    bn: 'GSTU সিএসই শিক্ষা, পাইথন ডেটা সায়েন্স ও এমএল পাইপলাইন এবং MERN স্ট্যাক প্রজেক্টের সংক্ষিপ্ত পিডিএফ — সরাসরি প্রিভিউ দেখুন বা ডাউনলোড করুন।',
  },
  viewLabel: { en: 'View Resume PDF', bn: 'পিডিএফ প্রিভিউ' },
  downloadLabel: { en: 'Download CV', bn: 'সিভি ডাউনলোড' },
  fileMeta: 'PDF · A4 · /resume.pdf',
};

export const CONTACT_DATA = {
  sectionIndex: '06',
  sectionLabel: { en: 'Contact', bn: 'যোগাযোগ' },
  heading: {
    en: 'Open to Data Science & ML internships, plus full-stack engineering collaborations.',
    bn: 'ডেটা সায়েন্স ও এমএল ইন্টার্নশিপ এবং ফুল-স্ট্যাক ইঞ্জিনিয়ারিং সুযোগের জন্য যোগাযোগ করুন।',
  },
  email: 'tanmoychadradeb@gmail.com',
  web3formsKey: 'a843ff96-9a9c-4d59-86f7-cfa1703f4ba1',
  whatsappDisplay: '+880 1965-986957',
  whatsappHref: 'https://wa.me/8801965986957',
  copyHint: {
    en: 'Click email to copy to clipboard',
    bn: 'কপি করতে ইমেইলে ক্লিক করুন',
  },
  copiedToast: {
    en: 'Email copied to clipboard',
    bn: 'ইমেইল ক্লিপবোর্ডে কপি হয়েছে',
  },
  formSuccessToast: {
    en: 'Message sent — thank you! I will get back to you soon.',
    bn: 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে — ধন্যবাদ!',
  },
  formErrorMessage: {
    en: 'Could not send right now. Please try again or compose in Gmail below.',
    bn: 'এই মুহূর্তে বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন অথবা নিচের Gmail লিংক ব্যবহার করুন।',
  },
  socials: [
    {
      name: 'GitHub',
      handle: '@tanmoydeb22',
      url: 'https://github.com/tanmoydeb22',
    },
    {
      name: 'Facebook',
      handle: 'facebook.com/itz.tanmoy22',
      url: 'https://www.facebook.com/itz.tanmoy22',
    },
    {
      name: 'Instagram',
      handle: '@_real.tanmoydeb_',
      url: 'https://www.instagram.com/_real.tanmoydeb_',
    },
    {
      name: 'WhatsApp',
      handle: '+880 1965-986957',
      url: 'https://wa.me/8801965986957',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'about', label: { en: 'About', bn: 'পরিচিতি' } },
  { id: 'skills', label: { en: 'Skills', bn: 'দক্ষতা' } },
  { id: 'projects', label: { en: 'Work', bn: 'প্রজেক্ট' } },
  { id: 'journey', label: { en: 'Journey', bn: 'পথচলা' } },
  { id: 'contact', label: { en: 'Contact', bn: 'যোগাযোগ' } },
];
