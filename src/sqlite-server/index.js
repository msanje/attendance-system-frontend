import Database from "better-sqlite3";
import cors from "cors";
import "dotenv/config";
import express from "express";
import jwt from "jsonwebtoken";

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
const secret = process.env.SECRET_KEY;

const saltRounds = 10;

// user schema for authentication
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,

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
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,

    user_id TEXT UNIQUE,

    age INTEGER,
    primary_language TEXT,

    email TEXT NOT NULL UNIQUE,

    active_class TEXT, 

    bio TEXT,

    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    
    is_active INTEGER NOT NULL DEFAULT 1,

    FOREIGN KEY (active_class) REFERENCES classes(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  )
`,
).run();

db.prepare(
  `		
CREATE TABLE IF NOT EXISTS teachers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    bio TEXT,
    expertise TEXT,
    rating TEXT,

    user_id TEXT UNIQUE,

    email TEXT NOT NULL UNIQUE,

    active_classes TEXT,

    is_active INTEGER NOT NULL DEFAULT 1,

    created_at NUMBER,
    updated_at NUMBER,

    external_links TEXT,
    experience_years NUMBER,

    FOREIGN KEY (user_id) REFERENCES users(id)
  )
`,
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY,

    class_code TEXT NOT NULL UNIQUE,
    subject TEXT NOT NULL,

    status TEXT NOT NULL DEFAULT 'active',
    title TEXT NOT NULL,
    description TEXT NOT NULL,

    created_by TEXT NOT NULL,

    instructor TEXT NOT NULL,
    no_of_students NUMBER,

    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,

    duration TEXT NOT NULL,
    pre_req TEXT,
    syllabus TEXT,
    reference_links TEXT,
    primary_language TEXT,
    difficulty TEXT,

    FOREIGN KEY (created_by) REFERENCES users(id)
  )
`,
).run();

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new Error("authHeader required");
  }

  if (!secret) {
    throw new Error("SECRET_KEY missing");
  }

  const token = authHeader.split(" ")[1];
  let decoded_jwt;

  try {
    const decoded = jwt.verify(token, secret);

    if (typeof decoded === "string") {
      throw new Error("Invalid token payload");
    }

    decoded_jwt = decoded;
  } catch (error) {
    return res.status(401).send("Invalid or expired token.");
  }

  const payload = decoded_jwt;

  if (!payload) {
    throw new Error("Token expired");
  }

  const email = payload.email;
  const exp = payload.exp;
  const now = Math.floor(Date.now() / 1000);

  // const user = db
  //   .prepare("SELECT id, password_hash, role FROM users WHERE email = ?")
  //   .get(email);

  const user = db
    .prepare("SELECT id, role FROM users WHERE email = ?")
    .get(email);

  if (now < exp) {
    res.json({ user });
  } else {
    res.status(403).send("Unauthorized");
  }
});

// read
app.get("/api/classes/:userId", (req, res) => {
  const { userId } = req.params;

  const classes = db
    .prepare("SELECT * FROM classes WHERE created_by = ?")
    .all(userId);

  const parsedClasses = classes.map((cls) => ({
    ...cls,
    pre_req: cls.pre_req ? JSON.parse(cls.pre_req) : [],
    syllabus: cls.syllabus ? JSON.parse(cls.syllabus) : [],
    reference_links: cls.reference_links ? JSON.parse(cls.reference_links) : [],
  }));

  res.json({ parsedClasses });
});

app.get("/api/class/:classId", (req, res) => {
  const { classId } = req.params;

  const cls = db.prepare("SELECT * FROM classes WHERE id = ?").get(classId);

  const parsedClass = {
    ...cls,
    pre_req: cls.pre_req ? JSON.parse(cls.pre_req) : [],
    syllabus: cls.syllabus ? JSON.parse(cls.syllabus) : [],
    reference_links: cls.reference_links ? JSON.parse(cls.reference_links) : [],
  };

  res.json({ parsedClass });
});

// read
app.get("/api/classes", (req, res) => {
  const classes = db.prepare("SELECT * FROM classes").all();

  res.json({ classes });
});

// write
app.post("/api/classes", (req, res) => {
  const {
    id,
    class_code,
    subject,
    title,
    description,
    created_by,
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

  // TODO: don't post if already exists.
  db.prepare(
    "INSERT INTO classes(id, class_code, subject, title, description, created_by, instructor, start_time, end_time, duration, pre_req, syllabus, reference_links, primary_language, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(
    id,
    class_code,
    subject,
    title,
    description,
    created_by,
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

  res.json({ id });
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
    id,
    username,
    first_name,
    last_name,
    email,
    password,
    role,
    created_at,
    updated_at,
  } = await req.body;

  // const salt = bcrypt.genSaltSync(saltRounds);
  // const password_hash = bcrypt.hashSync(password, salt);

  const result = db
    .prepare(
      "INSERT INTO users(id, username, first_name, last_name, email, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      id,
      username,
      first_name,
      last_name,
      email,
      // password_hash,
      password,
      role,
      created_at,
      updated_at,
    );

  res.json({ id: result.lastInsertRowid });
});

app.post("/api/login", async (req, res) => {
  const body = await req.body;
  const { email, password, role } = body;

  const user = db
    .prepare("SELECT id, password_hash, role FROM users WHERE email = ?")
    .get(email);

  if (!user || !user.password_hash) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // TODO: remove this and do password_hashing
  if (user.password_hash !== password) {
    return res.status(403).json({ error: "Password mismatch" });
  }

  if (user.role !== role) {
    return res.status(403).json({ error: "Role mismatch" });
  }

  // res.json({ id: user.id, role: user.role });
  // const result = bcrypt.compareSync(password, user.password_hash);

  if (!secret) {
    throw new Error("SECRET_KEY missing");
  }

  const jwt_token = jwt.sign(
    {
      exp: Math.floor(Date.now() / 1000) + 60 * 60,
      email,
    },
    secret,
  );

  // if (result) {
  //   res.json({ jwt_token });
  // } else {
  //   res.status(404).send("User not round");
  // }

  if (user) {
    res.json({ jwt_token });
  } else {
    res.status(404).send("User not round");
  }
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
