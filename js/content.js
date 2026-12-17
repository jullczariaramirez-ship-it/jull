/**
 * ============================================================================
 * CTPRFISS STUDENT E-PORTFOLIO — EDITABLE CONTENT FILE
 * ============================================================================
 * Edit any text, score, date, file path, or URL here.
 * The page renders all visible copy from window.PORTFOLIO_CONTENT.
 */

window.PORTFOLIO_CONTENT = {
  seo: {
    title: "Jull Czaria C. Ramirez | CTPRFISS Academic E-Portfolio",
    description:
      "Academic e-portfolio for CTPRFISS (Social and Professional Issues) at National University – Mall of Asia, Section INF257.",
    ogTitle: "Social & Professional Issues — CTPRFISS Student E-Portfolio",
    ogDescription:
      "Documenting lessons, activities, and reflections in Social and Professional Issues (CTPRFISS) at NU MOA.",
  },

  brand: {
    shortTitle: "CTPRFISS",
    subtitle: "E-Portfolio · INF257",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    {
      label: "Midterm",
      href: "#midterm-lessons",
      children: [
        { label: "Lessons", href: "#midterm-lessons" },
        { label: "Activities", href: "#midterm-activities" },
        { label: "Self-Reflections", href: "#midterm-reflections" },
      ],
    },
    {
      label: "Finals",
      href: "#finals-lessons",
      children: [
        { label: "Lessons", href: "#finals-lessons" },
        { label: "Activities", href: "#finals-activities" },
        { label: "Self-Reflections", href: "#finals-reflections" },
      ],
    },
    { label: "References", href: "#references" },
  ],

  student: {
    name: "Jull Czaria C. Ramirez",
    studentNo: "2025-1052545",
    program: "BS Information Technology, Mobile & Web Applications",
    section: "Section INF257",
    programBadge: "BSIT – Mobile & Web Applications · Section INF257",
    school: "National University – Mall of Asia (NU MOA)",
    department: "School of Information Technology",
    address: "Coral Way, Pasay City, Metro Manila",
    portraitSrc: "assets/images/portrait.jpg",
    portraitAlt: "Portrait of Jull Czaria C. Ramirez in National University uniform",
    personalMotto: '"Integrity over image."',
  },

  course: {
    code: "CTPRFISS",
    title: "Social and Professional Issues",
    units: "3.0 academic units",
    hours: "69 course hours",
    description:
      "Examines the ethical, legal, social, and professional responsibilities of computing practitioners, using frameworks such as relativism, deontology, utilitarianism, and applied ethics to analyze real-world IT dilemmas.",
    philosophy:
      '"It is better to get an honest zero, than a cheated one hundred."',
  },

  professor: {
    name: 'Dr. Erlito "Earl" Marquez Albina, LPT, DIT',
    tagline: '"sEARL-bisyong Totoo!"',
    highlights: [
      "Doctor of Information Technology (DIT)",
      "Licensed Professional Teacher (LPT)",
      "28+ years of academic leadership",
      '"I Do, We Do, You Do" teaching method',
    ],
  },

  institution: {
    name: "National University Philippines",
    founded: "August 1, 1900",
    founder: "Don Mariano Fortunato Jhocson",
    originalName: "Colegio Filipino",
    mission: '"Education that Works"',
    culturalHeritage: "Dynamic Filipinism",
    coreValues: [
      {
        name: "Integrity",
        description:
          "Upholding honesty, academic accountability, and principled conduct in every endeavor.",
      },
      {
        name: "Compassion",
        description:
          "Serving others with empathy, respect, and genuine care for the community.",
      },
      {
        name: "Innovation",
        description:
          "Embracing creative thinking and purposeful technology to solve real-world problems.",
      },
      {
        name: "Resilience",
        description:
          "Persevering through challenges with adaptability, courage, and steady determination.",
      },
      {
        name: "Patriotism",
        description:
          "Contributing meaningfully to national progress and honoring Filipino heritage.",
      },
    ],
  },

  home: {
    eyebrow: "NU MOA · School of Information Technology · CTPRFISS",
    headline: "Social & Professional Issues.",
    description:
      "An academic e-portfolio documenting lessons, activities, and reflections throughout CTPRFISS.",
    primaryCta: { label: "Explore Coursework", href: "#midterm-lessons" },
    secondaryCta: { label: "About & Course Info", href: "#about" },

    directoryTitle: "Portfolio Directory",
    directorySubtitle:
      "Navigate directly to course foundations, midterm outputs, and personal reflections.",
    directory: [
      {
        tag: "01 · Profile & Heritage",
        title: "About",
        description:
          "Student profile, CTPRFISS overview, professor highlights, and National University heritage.",
        href: "#about",
      },
      {
        tag: "02 · Lectures & Frameworks",
        title: "Midterm Lessons",
        description:
          "Week 3 General Theories of Ethics, foundational branches, comparison matrix, and orientation video.",
        href: "#midterm-lessons",
      },
      {
        tag: "03 · Assessments & Events",
        title: "Midterm Activities",
        description:
          "Seatwork, IT Week participation collage, quizzes, midterm exam, and teacher evaluation records.",
        href: "#midterm-activities",
      },
      {
        tag: "04 · Personal Insight",
        title: "Self-Reflection",
        description:
          "Personal reflection essay examining growth and ethical takeaways from the midterm term.",
        href: "#midterm-reflections",
      },
    ],

    testimonial: {
      eyebrow: "Student Testimonial",
      title: "Course Experience & Reflection Video",
      description:
        "A 2–3 minute personal video sharing key insights from Social and Professional Issues.",
      videoSrc: "", // Add e.g. "assets/videos/testimonial.mp4" once uploaded
      emptyTitle: "No Video Uploaded Yet",
      emptyNote:
        "Placeholder ready for the 2–3 minute testimonial video once provided.",
    },
  },

  about: {
    eyebrow: "Course & Academic Background",
    title: "About This Portfolio",
    subtitle:
      "Meet the student, understand the CTPRFISS curriculum, and explore the academic tradition of National University.",
  },

  midtermLessons: {
    eyebrow: "Midterm · Module Overview",
    title: "Midterm Lessons",
    subtitle:
      "Core ethical theories, foundational concepts, and class orientation resources.",
    weekLabel: "Week 3 Lesson",
    lessonTitle: "General Theories of Ethics",
    slidesButtonLabel: "View Week 3 Slides (PDF)",
    slidesPdfUrl: "", // Add e.g. "assets/lessons/week3-general-theories-of-ethics.pdf"
    slidesMissingNote: "[ADD WEEK 3 SLIDES PDF]",

    outcomesTitle: "Learning Outcomes",
    outcomes: [
      "[ADD HERE — Learning outcomes will be populated from your Week 3 slides.]",
    ],

    foundationsTitle: "Foundations of Ethics",
    foundations: [
      {
        title: "Ethics vs. Morality",
        body: "[ADD HERE — Key distinctions and definitions from your Week 3 lecture slides.]",
      },
      {
        title: "Socrates and Plato",
        body: "[ADD HERE — Classical philosophical foundations from your Week 3 lecture slides.]",
      },
    ],

    branchesTitle: "The Three Branches of Ethics",
    branches: [
      {
        name: "Normative Ethics",
        summary:
          "[ADD HERE — Focus and questions covered in your Week 3 slides.]",
      },
      {
        name: "Metaethics",
        summary:
          "[ADD HERE — Focus and questions covered in your Week 3 slides.]",
      },
      {
        name: "Applied Ethics",
        summary:
          "[ADD HERE — Focus and questions covered in your Week 3 slides.]",
      },
    ],

    comparisonTitle: "Comparison of Ethical Theories",
    comparisonSubtitle:
      "Structured framework matrix ready to be completed directly from the Week 3 lecture slides.",
    comparisonHeaders: [
      "Theory",
      "Core Idea",
      "Strength",
      "Limitation / Challenge",
    ],
    comparisonRows: [
      {
        theory: "Subjective Relativism",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
      {
        theory: "Cultural Relativism",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
      {
        theory: "Divine Command Theory",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
      {
        theory: "Ethical Egoism",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
      {
        theory: "Deontology / Kantianism",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
      {
        theory: "Utilitarianism",
        coreIdea: "[ADD FROM WEEK 3 SLIDES]",
        strength: "[ADD FROM WEEK 3 SLIDES]",
        limitation: "[ADD FROM WEEK 3 SLIDES]",
      },
    ],

    orientationVideo: {
      eyebrow: "Class Orientation",
      title: "Online Class Etiquette",
      description:
        "Orientation guidelines for respectful, attentive, and professional conduct during synchronous and asynchronous sessions.",
      videoSrc: "", // Add e.g. "assets/videos/online-class-etiquette.mp4"
      emptyTitle: "No Video Uploaded Yet",
      emptyNote:
        "Placeholder ready for the Online Class Etiquette video once provided.",
    },
  },

  midtermActivities: {
    eyebrow: "Midterm · Coursework & Evidence",
    title: "Midterm Activities",
    subtitle:
      "Verified screenshots and participation records. Click any uploaded image to expand it in full detail.",
    items: [
      {
        id: "seatwork-1",
        type: "Seatwork No. 1",
        title: "Course & Professor Expectations",
        score: "[ADD HERE]",
        note: "Awaiting screenshot upload.",
        images: [],
      },
      {
        id: "quiz-2",
        type: "Midterm Quiz No. 2",
        title: "IT Week Participation (Day 1 to Day 3 Collage)",
        note: "IT Week participation moments.",
        isCollage: true,
        collageSlots: 3,
        images: [
          {
            src: "assets/activities/it-week-esports.jpg",
            alt: "IT Week participation photo in computer laboratory during esports match",
            caption: "IT Week Participation — Esports / Lab Event",
          },
          {
            src: "assets/activities/it-week-pageant.jpg",
            alt: "IT Week participation photo showing stage awarding and candidates",
            caption: "IT Week Participation — Stage Program / Pageant",
          },
        ],
      },
      {
        id: "quiz-3",
        type: "Midterm Quiz No. 3",
        title: "Ethics in IT",
        score: "18440",
        accuracy: "84%",
        rank: "16/26",
        note: "Recorded from Wayground quiz result screenshot.",
        images: [
          {
            src: "assets/activities/midterm-quiz-3-ethics.jpg",
            alt: "Midterm Quiz No. 3 Ethics in IT result showing rank 16/26, score 18440, and 84% accuracy",
            caption: "Midterm Quiz No. 3: Ethics in IT — Score 18440 · 84% Accuracy · Rank 16/26",
          },
        ],
      },
      {
        id: "midterm-exam",
        type: "Major Examination",
        title: "Midterm Exam",
        score: "35640",
        accuracy: "86%",
        rank: "22/34",
        note: "50 questions (43 correct, 6 incorrect, 1 unattempted).",
        images: [
          {
            src: "assets/activities/midterm-exam.jpg",
            alt: "Midterm Exams in CTPRFISS result showing rank 22/34, score 35640, and 86% accuracy",
            caption: "Midterm Exam in CTPRFISS — Score 35640 · 86% Accuracy · Rank 22/34",
          },
        ],
      },
      {
        id: "teachers-eval",
        type: "Course Feedback",
        title: "Online Teachers Evaluation",
        status: "Done",
        note: "Completed evaluation for Mr. Erlito M. Albina (CTPRFISS · INF257).",
        images: [
          {
            src: "assets/activities/online-teachers-evaluation.jpg",
            alt: "Online Teachers Evaluation confirmation showing Done status for Mr. Erlito M. Albina in CTPRFISS INF257",
            caption: "Online Teachers Evaluation — Status: Done (Mr. Erlito M. Albina · CTPRFISS · INF257)",
          },
        ],
      },
    ],
  },

  midtermReflection: {
    eyebrow: "Midterm · Personal Synthesis",
    title: "Midterm Self-Reflection",
    subtitle:
      "A personal essay reflecting on ethical reasoning, coursework challenges, and professional growth.",
    essayTitle: "My Midterm Reflection Essay",
    authorLabel: "Written by Jull Czaria C. Ramirez · Section INF257",
    date: "",
    paragraphs: [
      "As a late enrollee in CTPRFISS, I came into the semester already playing catch-up. At first, my main focus was simply adjusting to the pace of the class and understanding what was expected of me under Dr. Albina. However, once I settled into his discussions, I realized that this subject wasn’t just about passing requirements it was about building a strong moral foundation for both school and my future career in IT.",
      'What stayed with me most from Dr. Albina’s lessons is the balance between law, virtue, and morality. It is easy to think that being "ethical" simply means following rules or staying out of trouble. Through our classes, I learned that doing what is right goes deeper than what is written on paper it is reflected in our character and in how we actually act toward the people around us.',
      "His lessons reminded me to always choose the right action rather than treating others unfairly or in a bad way, especially when it would be easier to take shortcuts or think only about myself. Whether it is respecting a classmate’s time and effort during group activities, staying honest in my own work, or treating future workmates with kindness and professionalism, those everyday choices define our integrity.",
      "Even though I started the semester a little later than everyone else, I am genuinely glad to have been part of this class. Moving into the rest of the term, I want to keep applying what I learned choosing integrity, respecting the people I work with, and making decisions I can stand behind both as an IT student and as a future professional.",
    ],
  },

  finals: {
    lessons: {
      eyebrow: "Finals · Module Overview",
      title: "Finals Lessons",
      subtitle:
        "Upcoming lectures, frameworks, and case studies for the final term.",
      emptyTitle: "No Finals Lessons Yet",
      emptyDescription:
        "Finals lecture notes, slides, and key takeaways will appear here as the term progresses.",
    },
    activities: {
      eyebrow: "Finals · Coursework & Evidence",
      title: "Finals Activities",
      subtitle:
        "Quizzes, seatworks, projects, and examinations for the final grading period.",
      emptyTitle: "No Finals Activities Yet",
      emptyDescription:
        "Activity cards with scores, accuracy, dates, ranks, and expandable screenshots will be added here soon.",
    },
    reflections: {
      eyebrow: "Finals · Personal Synthesis",
      title: "Finals Self-Reflections",
      subtitle:
        "Final term reflection essay and overall takeaways from CTPRFISS.",
      emptyTitle: "No Finals Self-Reflection Yet",
      emptyDescription:
        "Your final reflection essay will be published in this reading card once submitted.",
    },
  },

  references: {
    eyebrow: "Academic Sources & Guides",
    title: "References",
    subtitle:
      "Primary lecture materials, portfolio guidelines, and supplemental learning resources used in CTPRFISS.",
    items: [
      {
        kind: "Lecture Slides · PDF",
        title: "Week 3: General Theories of Ethics",
        author: 'Dr. Erlito "Earl" Marquez Albina, LPT, DIT',
        description:
          "Primary course presentation covering ethical foundations, branches of ethics, and comparative normative theories.",
        ctaLabel: "PDF Pending Upload",
        url: "", // Add e.g. "assets/lessons/week3-general-theories-of-ethics.pdf"
        isPlaceholder: true,
      },
      {
        kind: "Course Guidelines · PDF",
        title: "CTPRFISS E-Portfolio Project Guidelines",
        author: "National University – Mall of Asia · School of IT",
        description:
          "Official e-portfolio structure, content requirements, and documentation standards for Section INF257.",
        ctaLabel: "PDF Pending Upload",
        url: "", // Add e.g. "assets/lessons/ctprfiss-eportfolio-guidelines.pdf"
        isPlaceholder: true,
      },
      {
        kind: "Video Resource · YouTube",
        title: "Overview to Ethical Reasoning",
        author: "Center for Teaching and Learning",
        description:
          "Supplemental educational video introducing ethical reasoning concepts and analytical approaches.",
        ctaLabel: "Watch on YouTube",
        url: "https://www.youtube.com/watch?v=YSkSVIgO578",
        isPlaceholder: false,
      },
    ],
  },

  footer: {
    copyright:
      "© 2026 Jull Czaria C. Ramirez · Social and Professional Issues (CTPRFISS) · Section INF257",
    metaLine:
      'Professor: Dr. Erlito "Earl" Marquez Albina, LPT, DIT · National University – Mall of Asia (NU MOA)',
  },
};
