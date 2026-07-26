import type {
  Partner,
  ProgramOverview,
  Differentiator,
  JourneyStep,
  StudentProject,
  Testimonial,
  FAQItem,
} from "../types/landing.types";


export const PARTNERS_DATA: Partner[] = [
  {
    id: "elsewedy",
    name: "Elsewedy Electric",
    logoText: "ELSEWEDY ELECTRIC",
    description: "Leading industrial solutions partner supporting Egyptian tech talent development.",
  },
  {
    id: "sisat",
    name: "SISAT",
    logoText: "SISAT ACADEMY",
    description: "Strategic educational ecosystem & technology infrastructure partner.",
  },
];

export const PROGRAMS_DATA: ProgramOverview[] = [
  {
    id: "kids-programming",
    name: "Kids Programming",
    badge: "Ages 8–12",
    ageGroup: "8–12 Years",
    description:
      "Transform curiosity into computational thinking through block-based coding, robotics, and interactive problem solving.",
    targetAudience: "Young learners taking their first steps in technology.",
    mainOutcome: "Build custom games, basic apps, and solve logic puzzles independently.",
    features: [
      "Scratch & Visual Logic",
      "Robotics Fundamentals",
      "Interactive Game Physics",
      "1-on-1 Creator Coaching",
    ],
    ctaText: "Explore Kids Path",
    route: "/programs",
  },
  {
    id: "school-programming",
    name: "School Programming",
    badge: "Egyptian Baccalaureate",
    ageGroup: "School Students (13–18)",
    description:
      "Master core computer science principles, Python, and web development aligned with national and international STEM curricula.",
    targetAudience: "Egyptian Baccalaureate & high school students aiming for academic & project excellence.",
    mainOutcome: "High academic performance + a portfolio of 4 real web & software projects.",
    features: [
      "Python & Data Structures",
      "Full Web Development (HTML/CSS/JS)",
      "Algorithms & Problem Solving",
      "Official Creator Card Track",
    ],
    ctaText: "Explore School Path",
    route: "/programs",
  },
  {
    id: "professional-programming",
    name: "Professional Tracks",
    badge: "University & Career",
    ageGroup: "University & Career Changers",
    description:
      "Rigorous, industry-grade software engineering bootcamps focused on full-stack web, cloud, and modern software architectures.",
    targetAudience: "University students and professionals preparing for high-paying engineering careers.",
    mainOutcome: "Production-ready GitHub portfolio and direct career mentorship.",
    features: [
      "React, Node.js & ASP.NET Core",
      "Database Architecture & SQL",
      "Git Workflows & CI/CD",
      "Portfolio Review & Mock Interviews",
    ],
    ctaText: "Explore Professional Path",
    route: "/programs",
  },
];

export const DIFFERENTIATORS_DATA: Differentiator[] = [
  {
    id: "engineering-instructors",
    title: "Engineering-First Instructors",
    description:
      "Taught by practicing software engineers and computer scientists, not generic trainers. Learn how real engineering teams operate.",
    iconName: "Code2",
    highlight: "Real Engineering Standards",
  },
  {
    id: "real-projects",
    title: "Real-World Projects",
    description:
      "Every module ends with a functional product — web apps, microservices, or hardware prototypes — deployed to live servers.",
    iconName: "FolderGit2",
    highlight: "Zero Dummy Exercises",
  },
  {
    id: "creator-coaching",
    title: "Dedicated Creator Coaching",
    description:
      "1-on-1 mentoring sessions to debug code, discuss career paths, refine project architecture, and boost student confidence.",
    iconName: "UserCheck",
    highlight: "1-on-1 Mentorship",
  },
  {
    id: "creator-card",
    title: "Gen Z Creator Card",
    description:
      "A verified digital credential tracking mastered competencies, project repos, and mentor ratings shared directly with parents & employers.",
    iconName: "CreditCard",
    highlight: "Verified Skill Passport",
  },
  {
    id: "practical-learning",
    title: "Practical Over Theory",
    description:
      "70% hands-on building, 30% concise conceptual guidance. We eliminate passive lecture hours in favor of live coding.",
    iconName: "Terminal",
    highlight: "Hands-on First",
  },
  {
    id: "portfolio-building",
    title: "Job-Ready Portfolio",
    description:
      "Students graduate with a live portfolio site, clean Git history, and documented projects to showcase their skills.",
    iconName: "Briefcase",
    highlight: "Tangible Proof",
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: 1,
    title: "Discover",
    description: "Assess student goals, background, and passions through our free skill diagnostic.",
    iconName: "Compass",
  },
  {
    stepNumber: 2,
    title: "Choose Program",
    description: "Select the optimal track — Kids, School Baccalaureate, or Professional Track.",
    iconName: "Layers",
  },
  {
    stepNumber: 3,
    title: "Learn by Doing",
    description: "Attend interactive engineering sessions focused on practical coding.",
    iconName: "BookOpen",
  },
  {
    stepNumber: 4,
    title: "Build Projects",
    description: "Apply concepts immediately to construct functional software or hardware projects.",
    iconName: "Cpu",
  },
  {
    stepNumber: 5,
    title: "Creator Coaching",
    description: "Receive 1-on-1 mentorship feedback, code reviews, and personal support.",
    iconName: "UserCheck",
  },
  {
    stepNumber: 6,
    title: "Creator Card",
    description: "Earn verified badges and milestone metrics on your official Creator Card profile.",
    iconName: "Award",
  },
  {
    stepNumber: 7,
    title: "Graduate & Launch",
    description: "Present your capstone project, publish your portfolio, and step into the tech world.",
    iconName: "Rocket",
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: "project-1",
    title: "EcoTrack Smart Energy Monitor",
    description:
      "An IoT web dashboard monitoring real-time household power consumption with automated cost estimation alerts.",
    studentName: "Omar H.",
    studentAge: "14 yrs",
    program: "School Programming",
    tools: ["Python", "React", "Chart.js", "ESP32"],
    outcome: "Reduced home energy waste by 18% in prototype testing.",
    gradient: "from-blue-600 to-indigo-700",
    badge: "Hardware & Web",
  },
  {
    id: "project-2",
    title: "AI Math Quest for Kids",
    description:
      "A Gamified interactive 2D adventure game that generates custom math puzzles based on student accuracy.",
    studentName: "Nour M.",
    studentAge: "11 yrs",
    program: "Kids Programming",
    tools: ["Scratch", "Python Logic", "Canvas"],
    outcome: "Built 12 game levels with custom sprites and logic loop.",
    gradient: "from-emerald-600 to-teal-700",
    badge: "Game Engineering",
  },
  {
    id: "project-3",
    title: "GenZ Talent Marketplace",
    description:
      "A full-stack web platform connecting freelance student developers with local small business website projects.",
    studentName: "Youssef K.",
    studentAge: "20 yrs",
    program: "Professional Track",
    tools: ["React 19", "ASP.NET Core", "SQL Server"],
    outcome: "Deployed live with 15 verified user accounts.",
    gradient: "from-red-600 to-rose-700",
    badge: "Full-Stack Web App",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Ahmed El-Sayed",
    role: "Parent",
    program: "School Programming",
    avatarText: "AS",
    quote:
      "Gen Z Coders completely transformed my son's attitude toward learning. Instead of spending 5 hours playing games, he now spends hours building his own web applications. The Creator Mindset approach is real.",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Mariam Fathy",
    role: "Student",
    program: "Professional Track",
    avatarText: "MF",
    quote:
      "The Creator Coaching sessions were a game changer. My mentor reviewed my pull requests, helped me structure my React code, and guided me until I landed my first software internship.",
    rating: 5,
  },
  {
    id: "test-3",
    name: "Engineer Hassan Radwan",
    role: "Parent",
    program: "Kids Programming",
    avatarText: "HR",
    quote:
      "As a civil engineer, I wanted my 10-year-old daughter to think like a problem solver. Gen Z Coders delivered far beyond expectations. Her Creator Card showcases real logical progress.",
    rating: 5,
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "What age groups do you teach?",
    answer:
      "We offer tailored programs for three distinct age brackets: Kids Programming (ages 8–12), School Programming for Egyptian Baccalaureate & high school students (ages 13–18), and Professional Tracks for university students and career changers.",
  },
  {
    id: "faq-2",
    question: "Do students need prior programming experience?",
    answer:
      "No prior experience is required! Our foundational tracks start from absolute step zero, teaching logic and computational thinking before building up to advanced engineering concepts.",
  },
  {
    id: "faq-3",
    question: "Are the programs online or offline?",
    answer:
      "We offer flexible learning options including interactive live online cohorts with real-time screen sharing, as well as hands-on campus workshops at our partner centers.",
  },
  {
    id: "faq-4",
    question: "How long are the programs?",
    answer:
      "Program lengths vary depending on the track. Kids tracks run in 8-week modules; School Programming aligns with academic semesters (12–16 weeks); and Professional Tracks run in intensive 12-week bootcamps.",
  },
  {
    id: "faq-5",
    question: "Will students build real projects?",
    answer:
      "Yes, 100%! Every single student completes real, tangible projects — from interactive web applications to IoT hardware prototypes — rather than just solving isolated quizzes.",
  },
  {
    id: "faq-6",
    question: "What is Creator Coaching?",
    answer:
      "Creator Coaching is our dedicated 1-on-1 mentoring layer. Every student gets direct access to practicing software engineers who review their code, guide project architecture, track progress, and provide personal confidence support.",
  },
  {
    id: "faq-7",
    question: "How do I register?",
    answer:
      "You can click 'Register Now' on our site to fill out our quick enrollment form, or click 'Book Free Consultation' to speak with an educational mentor who will help match your child to the ideal program track.",
  },
];
