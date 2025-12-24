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

export const upcomingClasses: Class[] = [
  {
    id: "CL002B1Y",
    subject: "Mathematics",
    level: 101,
    status: "active",
    title: "MATHEMATICS 101",
    description: "Numbers Without Fear",
    instructor: "S. Iyer",
    noOfStudents: 38,
    startTime: 1766539800000, // 24 Dec 2025, morning
    endTime: 1766542500000, // +45 mins
    duration: "45mins",
    preReq: ["basic arithmetic"],
    syllabus: [
      {
        order: 1,
        title: "Understanding Numbers",
        topics: ["natural numbers", "integers", "number line"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Elementary Mathematics",
        author: "R.D. Sharma",
        note: "chapters 1–2",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },

  {
    id: "CL003C2Z",
    subject: "Chemistry",
    level: 101,
    status: "active",
    title: "CHEMISTRY 101",
    description: "Matter Made Simple",
    instructor: "P. Kulkarni",
    noOfStudents: 44,
    startTime: 1766548800000, // 24 Dec 2025, afternoon
    endTime: 1766552400000, // +60 mins
    duration: "60mins",
    preReq: ["basic arithmetic"],
    syllabus: [
      {
        order: 1,
        title: "States of Matter",
        topics: ["solid", "liquid", "gas"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Modern Chemistry",
        author: "O.P. Tandon",
        note: "chapter 1",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },

  {
    id: "CL004D3W",
    subject: "Computer Science",
    level: 101,
    status: "active",
    title: "CS 101",
    description: "Thinking Like a Computer",
    instructor: "R. Mehta",
    noOfStudents: 51,
    startTime: 1766557800000, // 24 Dec 2025, evening
    endTime: 1766560500000, // +45 mins
    duration: "45mins",
    preReq: ["basic arithmetic"],
    syllabus: [
      {
        order: 1,
        title: "What Is Computing?",
        topics: ["algorithms", "input/output"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Computer Fundamentals",
        author: "P.K. Sinha",
        note: "chapters 1–2",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },

  {
    id: "CL005E4V",
    subject: "Biology",
    level: 101,
    status: "active",
    title: "BIOLOGY 101",
    description: "Life Explained",
    instructor: "N. Chatterjee",
    noOfStudents: 47,
    startTime: 1766626200000, // 25 Dec 2025, morning
    endTime: 1766629800000, // +60 mins
    duration: "60mins",
    preReq: ["basic reading skills"],
    syllabus: [
      {
        order: 1,
        title: "Characteristics of Life",
        topics: ["growth", "reproduction", "response to stimuli"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Biology",
        author: "Neil A. Campbell",
        note: "chapter 1",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },

  {
    id: "CL006F5U",
    subject: "Physics",
    level: 102,
    status: "active",
    title: "PHYSICS 102",
    description: "Forces Around Us",
    instructor: "A. Raman",
    noOfStudents: 40,
    startTime: 1766635200000, // 25 Dec 2025, afternoon
    endTime: 1766637900000, // +45 mins
    duration: "45mins",
    preReq: ["Physics 101"],
    syllabus: [
      {
        order: 1,
        title: "Introduction to Forces",
        topics: ["push and pull", "contact forces"],
      },
    ],
    references: [
      {
        type: "book",
        title: "Physics, Volume 1",
        author: "H.C. Verma",
        note: "chapter 4",
      },
    ],
    primaryLanguage: "English",
    difficulty: "beginner",
  },
];
