import express from "express";
import Database from "better-sqlite3";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// open (or create) database file
const db = new Database("dev.sqlite");

// user schema for authentication
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    username TEXT NOT NULL UNIQUE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,

    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,

    role TEXT NOT NULL,

    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )  
`,
).run();

// schema lives here (for now)
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,

    age INTEGER,
    primary_language TEXT,

    email TEXT NOT NULL UNIQUE,

    bio TEXT,

    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    
    is_active INTEGER NOT NULL DEFAULT 1
  )
`,
).run();

db.prepare(
  `
CREATE TABLE IF NOT EXISTS teachers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    bio TEXT,
    expertise TEXT,
    rating TEXT,

    email TEXT NOT NULL UNIQUE,

    is_active INTEGER NOT NULL DEFAULT 1,

    created_at NUMBER,
    updated_at NUMBER,

    external_links TEXT,
    experience_years NUMBER
  )
`,
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    class_code TEXT NOT NULL UNIQUE,
    subject TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'active',
    title TEXT NOT NULL,
    description TEXT NOT NULL,

    instructor TEXT NOT NULL,
    no_of_students NUMBER,

    start_time NUMBER NOT NULL,
    end_time NUMBER NOT NULL,

    duration TEXT NOT NULL,
    pre_req TEXT,
    syllabus TEXT,
    reference_links TEXT,
    primary_language TEXT,
    difficulty TEXT
  )
`,
).run();

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/me", async (req, res) => {
  const { email } = await req.body;

  const user = db
    .prepare("SELECT id, password_hash, role FROM users WHERE email = ?")
    .get(email);

  res.json(user);
});

// read
app.get("/api/classes", (req, res) => {
  const users = db.prepare("SELECT * FROM classes").all();
  res.json(users);
});

// write
app.post("/api/classes", (req, res) => {
  const {
    class_code,
    subject,
    title,
    description,
    instructor,
    start_time,
    end_time,
    duration,
    pre_req,
    syllabus,
    reference_links,
    primary_language,
    difficulty,
  } = req.body;

  console.log(
    "body: ",
    class_code,
    subject,
    title,
    description,
    instructor,
    start_time,
    end_time,
    duration,
    pre_req,
    syllabus,
    reference_links,
    primary_language,
    difficulty,
  );

  // TODO: don't post if already exists.
  const result = db
    .prepare(
      "INSERT INTO classes(class_code, subject, title, description, instructor, start_time, end_time, duration, pre_req, syllabus, reference_links, primary_language, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      class_code,
      subject,
      title,
      description,
      instructor,
      start_time,
      end_time,
      duration,
      JSON.stringify(pre_req),
      JSON.stringify(syllabus),
      JSON.stringify(reference_links),
      primary_language,
      difficulty,
    );

  res.json({ id: result.lastInsertRowid });
});

// read
app.get("/api/students", (req, res) => {
  const students = db.prepare("SELECT * FROM students").all();
  res.json(students);
});

// write
app.post("/api/students", (req, res) => {
  const {
    name,
    age,
    primary_language,
    bio,
    email,
    created_at,
    updated_at,
    is_active,
  } = req.body;
  // TODO: don't post if already exists.

  const result = db
    .prepare(
      "INSERT INTO students (name, age, primary_language, bio, email, created_at, updated_at, is_active) VALUES (?,?,?,?,?,?,?)",
    )
    .run(
      name,
      age,
      primary_language,
      bio,
      email,
      created_at,
      updated_at,
      is_active,
    );

  res.json({ id: result.lastInsertRowid });
});

// read
app.get("/api/teachers", (req, res) => {
  const users = db.prepare("SELECT * FROM teachers").all();
  res.json(users);
});

// write
app.post("/api/teachers", (req, res) => {
  const {
    name,
    bio,
    email,
    expertise,
    rating,
    is_active,
    created_at,
    updated_at,
    external_links,
    experience_years,
  } = req.body;

  // TODO: don't post if already exists.
  const result = db
    .prepare(
      "INSERT INTO teachers (name, bio, email, expertise, rating, is_active, created_at, updated_at, external_links, experience_years) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      name,
      bio,
      email,
      JSON.stringify(expertise),
      rating,
      is_active,
      created_at,
      updated_at,
      JSON.stringify(external_links),
      experience_years,
    );

  res.json({ id: result.lastInsertRowid });
});

app.post("/api/signup", async (req, res) => {
  const {
    username,
    first_name,
    last_name,
    email,
    password,
    role,
    created_at,
    updated_at,
  } = await req.body;

  // TODO: hash password here
  const password_hash = password;

  console.log(
    "credentials: ",
    username,
    first_name,
    last_name,
    email,
    password_hash,
    role,
    created_at,
    updated_at,
  );

  const result = db
    .prepare(
      "INSERT INTO users(username, first_name, last_name, email, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      username,
      first_name,
      last_name,
      email,
      password_hash,
      role,
      created_at,
      updated_at,
    );

  // res.status(200).json({
  //   msg: "User Created successfully",
  // });

  console.log("result: ", result);

  res.json({ id: result.lastInsertRowid });
});

app.post("/api/login", async (req, res) => {
  const body = await req.body;
  const { email, password, role } = body;

  console.log("email: ", email);
  console.log("password: ", password);

  // TODO: hash password here
  const hash_password = password;

  const user = db
    .prepare("SELECT id, password_hash, role FROM users WHERE email = ?")
    .get(email);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  if (user.password_hash !== hash_password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  if (user.role !== role) {
    return res.status(403).json({ error: "Role mismatch" });
  }

  res.json({ id: user.id, role: user.role });
});

app.post("/class/create", (req, res) => {
  const {
    classCode,
    subject,
    status,
    title,
    description,
    instructor,
    noOfStudents,
    startTime,
    endTime,
    duration,
    preReq,
    syllabus,
    references,
    primaryLanguage,
    difficulty,
  } = req.body;

  const result = db
    .prepare(
      "INSERT INTO classes (class_code, subject, status, title, description, instructor, no_of_students, start_time, end_time, duration, pre_req, syllabus, reference_links, primary_language, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run();

  res.json({ id: result.lastInsertRowid });
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
