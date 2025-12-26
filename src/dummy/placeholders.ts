export type Field = keyof typeof placeholderData;

export type OptionalField = keyof typeof optionalData;

export const optionalData = {
  pre_req: "Basic computer knowledge",
  syllabus: "Variables, functions, arrays, and DOM basics",
  references: "MDN Web Docs, JavaScript.info",
  primary_language: "English",
  difficulty: "Easy",
};

export const labels: Record<Field, string> = {
  class_code: "Class Code",
  subject: "Subject",
  title: "Title",
  description: "Description",
  instructor: "Instructor",
  start_time: "Start Time",
  end_time: "End Time",
  pre_req: "Prerequisites",
  syllabus: "Syllabus",
  references: "References",
  primary_language: "Primary Language",
  difficulty: "Difficulty",
};

export const fields: Field[] = [
  "class_code",
  "subject",
  "title",
  "description",
  "instructor",
  "start_time",
  "end_time",
];

export const optionalFields: Field[] = [
  "pre_req",
  "syllabus",
  "references",
  "primary_language",
  "difficulty",
];

export const placeholderData = {
  class_code: "CLS-001",
  subject: "Web Development",
  title: "Introduction to Modern JavaScript",
  description:
    "Learn the fundamentals of JavaScript and how it’s used in modern web apps.",
  instructor: "Instructor Name",
  start_time: "2025-01-01 10:00 AM",
  end_time: "2025-01-01 11:30 AM",
  pre_req: "Basic computer knowledge",
  syllabus: "Variables, functions, arrays, and DOM basics",
  references: "MDN Web Docs, JavaScript.info",
  primary_language: "English",
  difficulty: "Easy",
};
