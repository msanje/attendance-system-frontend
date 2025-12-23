export type ClassStatus = "draft" | "active" | "archived";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type SyllabusItem = {
  order: number;
  title: string;
  topics: string[];
};

export type Reference = {
  type: "book" | "video";
  title: string;
  author?: string;
  source?: string;
  note: string;
};

export type Class = {
  id: string;
  subject: string;
  level: number;
  status: ClassStatus;
  title: string;
  description: string;
  instructor: string;
  noOfStudents: number | null;
  startTime: number; // epoch ms
  endTime: number; // epoch ms
  duration: string; // e.g. "45mins"
  preReq: string[];
  syllabus: SyllabusItem[];
  references: Reference[];
  primaryLanguage: string;
  difficulty: DifficultyLevel;
};

export const classes: Class[] = [
  {
    id: "CL001A9X",
    subject: "Physics",
    level: 101,
    status: "active",
    title: "PHYSICS 101",
    description: "Motion for Mortals",
    instructor: "A. Raman",
    noOfStudents: 42,
    startTime: 1766454160864,
    endTime: 1766456178961,
    duration: "45mins",
    preReq: ["basic arithmetic", "introductory algebra"],
    syllabus: [
      {
        order: 1,
        title: "What Is Motion?",
        topics: ["reference frames", "distance vs displacement"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Physics, Volume 1",
        author: "H.C. Verma",
        note: "chapters 1–3",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },

  // {
  //   id: "CL002B8Y",
  //   subject: "Mathematics",
  //   level: 101,
  //   status: "active",
  //   title: "ALGEBRA 101",
  //   description: "Foundations of Algebra",
  //   instructor: "S. Iyer",
  //   noOfStudents: 58,
  //   startTime: 1766554160864,
  //   endTime: 1766557760864,
  //   duration: "60mins",
  //   preReq: ["basic arithmetic"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Variables and Expressions",
  //       topics: ["variables", "constants", "expressions"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "book",
  //       title: "Elementary Algebra",
  //       author: "Harold Jacobs",
  //       note: "core reading",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL003C7Z",
  //   subject: "Computer Science",
  //   level: 101,
  //   status: "draft",
  //   title: "CS 101",
  //   description: "Thinking Like a Computer",
  //   instructor: "R. Mehta",
  //   noOfStudents: null,
  //   startTime: 1766654160864,
  //   endTime: 1766657760864,
  //   duration: "50mins",
  //   preReq: ["logical thinking"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "What Is a Computer?",
  //       topics: ["hardware vs software", "binary basics"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "video",
  //       title: "CS50 Lecture 0",
  //       source: "Harvard",
  //       note: "conceptual overview",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL004D6K",
  //   subject: "Chemistry",
  //   level: 101,
  //   status: "active",
  //   title: "CHEMISTRY 101",
  //   description: "Matter and Its Behavior",
  //   instructor: "P. Kulkarni",
  //   noOfStudents: 36,
  //   startTime: 1766754160864,
  //   endTime: 1766757760864,
  //   duration: "45mins",
  //   preReq: ["basic arithmetic"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Introduction to Matter",
  //       topics: ["states of matter", "physical vs chemical change"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "book",
  //       title: "NCERT Chemistry XI",
  //       author: "NCERT",
  //       note: "intro chapters",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL005E5M",
  //   subject: "Biology",
  //   level: 101,
  //   status: "active",
  //   title: "BIOLOGY 101",
  //   description: "Life at Its Simplest",
  //   instructor: "N. Sharma",
  //   noOfStudents: 40,
  //   startTime: 1766854160864,
  //   endTime: 1766857760864,
  //   duration: "50mins",
  //   preReq: ["basic science"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Characteristics of Life",
  //       topics: ["cell theory", "organization of life"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "video",
  //       title: "Introduction to Biology",
  //       source: "Khan Academy",
  //       note: "visual explanation",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL006F4Q",
  //   subject: "History",
  //   level: 101,
  //   status: "archived",
  //   title: "WORLD HISTORY 101",
  //   description: "Early Civilizations",
  //   instructor: "D. Banerjee",
  //   noOfStudents: 28,
  //   startTime: 1766954160864,
  //   endTime: 1766957760864,
  //   duration: "60mins",
  //   preReq: [],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Why Study History?",
  //       topics: ["historical sources", "timelines"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "book",
  //       title: "A Brief History of the World",
  //       author: "E.H. Gombrich",
  //       note: "intro chapters",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL007G3R",
  //   subject: "Economics",
  //   level: 101,
  //   status: "active",
  //   title: "ECONOMICS 101",
  //   description: "How Markets Work",
  //   instructor: "K. Desai",
  //   noOfStudents: 50,
  //   startTime: 1767054160864,
  //   endTime: 1767057760864,
  //   duration: "45mins",
  //   preReq: ["basic arithmetic"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Introduction to Economics",
  //       topics: ["scarcity", "choice", "opportunity cost"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "book",
  //       title: "Principles of Economics",
  //       author: "N. Gregory Mankiw",
  //       note: "chapters 1–2",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL008H2S",
  //   subject: "Philosophy",
  //   level: 101,
  //   status: "draft",
  //   title: "PHILOSOPHY 101",
  //   description: "Learning How to Think",
  //   instructor: "V. Rao",
  //   noOfStudents: null,
  //   startTime: 1767154160864,
  //   endTime: 1767157760864,
  //   duration: "40mins",
  //   preReq: [],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "What Is Philosophy?",
  //       topics: ["logic", "ethics", "metaphysics"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "book",
  //       title: "Sophie's World",
  //       author: "Jostein Gaarder",
  //       note: "narrative intro",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL009J1T",
  //   subject: "Statistics",
  //   level: 101,
  //   status: "active",
  //   title: "STATISTICS 101",
  //   description: "Understanding Data",
  //   instructor: "M. Gupta",
  //   noOfStudents: 46,
  //   startTime: 1767254160864,
  //   endTime: 1767257760864,
  //   duration: "55mins",
  //   preReq: ["basic arithmetic"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "What Is Data?",
  //       topics: ["types of data", "data collection"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "video",
  //       title: "Intro to Statistics",
  //       source: "StatQuest",
  //       note: "intuitive approach",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },

  // {
  //   id: "CL010K0U",
  //   subject: "Programming",
  //   level: 101,
  //   status: "active",
  //   title: "PROGRAMMING 101",
  //   description: "From Zero to Code",
  //   instructor: "R. Nair",
  //   noOfStudents: 65,
  //   startTime: 1767354160864,
  //   endTime: 1767357760864,
  //   duration: "60mins",
  //   preReq: ["logical thinking"],
  //   syllabus: [
  //     {
  //       order: 1,
  //       title: "Introduction to Programming",
  //       topics: ["what is code", "hello world", "program flow"],
  //     },
  //   ],
  //   references: [
  //     {
  //       type: "video",
  //       title: "Programming Basics",
  //       source: "freeCodeCamp",
  //       note: "hands-on intro",
  //     },
  //   ],
  //   primaryLanguage: "English",
  //   difficulty: "beginner",
  // },
];
