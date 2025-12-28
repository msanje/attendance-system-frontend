import Database from "better-sqlite3";
import students from "./data/students.js";
import classes from "./data/classes.js";
import teachers from "./data/teachers.js";
import users from "./data/users.js";

const db = new Database("dev.sqlite");

const insertUser = db.prepare(`
  INSERT INTO users (
    id, username, first_name, last_name, email, password_hash, role, created_at, updated_at 
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)  
`);

const insertStudent = db.prepare(`
  INSERT INTO students (
    id, name, age, primary_language, bio, email, created_at, updated_at, is_active
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)  
`);

const insertTeacher = db.prepare(`
  INSERT INTO teachers (
    id, name, bio, email, expertise, rating, is_active, created_at, updated_at, external_links, experience_years 
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)  
`);

const insertClass = db.prepare(`	
  INSERT INTO classes (
    id, class_code, subject, status, title, description, created_by, instructor, no_of_students, start_time, end_time, duration, pre_req, syllabus, reference_links, primary_language, difficulty  
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)  
`);

for (const user of users) {
  insertUser.run(
    user.id,
    user.username,
    user.first_name,
    user.last_name,
    user.email,
    user.password_hash,
    user.role,
    user.created_at,
    user.updated_at,
  );
}

for (const student of students) {
  insertStudent.run(
    student.id,
    student.name,
    student.profile.age,
    student.profile.primaryLanguage,
    student.email,
    student.bio,
    student.createdAt,
    student.updatedAt,
    student.isActive ? 1 : 0,
  );
}

for (const teacher of teachers) {
  insertTeacher.run(
    teacher.id,
    teacher.name,
    teacher.bio,
    teacher.email,
    JSON.stringify(teacher.expertise),
    teacher.rating,
    teacher.isActive ? 1 : 0,
    teacher.createdAt,
    teacher.updatedAt,
    JSON.stringify(teacher.externalLinks),
    teacher.experienceYears,
  );
}

for (const cls of classes) {
  insertClass.run(
    cls.id,
    cls.classCode,
    cls.subject,
    cls.status,
    cls.title,
    cls.description,
    cls.createdBy,
    cls.instructor,
    cls.noOfStudents,
    cls.startTime,
    cls.endTime,
    cls.duration,
    JSON.stringify(cls.preReq),
    JSON.stringify(cls.syllabus),
    JSON.stringify(cls.references),
    cls.primaryLanguage,
    cls.difficulty,
  );
}
