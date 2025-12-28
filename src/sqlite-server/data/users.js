// import students from "./students";
// import teachers from "./teachers";

const users = [
  {
    id: "OJVE96QcF7h/DexRjiyHsg==",
    username: "sanjay_achar",
    first_name: "Sanjay",
    last_name: "Achar",
    email: "a@b.com",
    password_hash: "secret",
    role: "teacher",
    created_at: 1766574930412,
    updated_at: 1766574940412,
  },
  {
    id: "lDyMfXYRgaMqliawWcx6Qw==",
    username: "priya_k",
    first_name: "Priya",
    last_name: "Kumar",
    email: "priya@b.com",
    password_hash: "secret",
    role: "student",
    created_at: 1766574950412,
    updated_at: 1766574960412,
  },
  {
    id: "SLH2Cg3Qv2n0h3G2qZ93ng==",
    username: "arjun_r",
    first_name: "Arjun",
    last_name: "Reddy",
    email: "arjun@b.com",
    password_hash: "secret",
    role: "teacher",
    created_at: 1766574970412,
    updated_at: 1766574980412,
  },
  // ...teachers.map((t) => ({
  //   username: t.email.split("@")[0],
  //   first_name: t.name.split(". ")[1] ?? t.name,
  //   last_name: t.name.split(". ")[0],
  //   email: t.email,
  //   password_hash: "password",
  //   role: "teacher",
  //   created_at: t.createdAt,
  //   updated_at: t.updatedAt,
  // })),
  // ...students.map((t) => ({
  //   username: t.email.split("@")[0],
  //   first_name: t.name.split(". ")[1] ?? t.name,
  //   last_name: t.name.split(". ")[0],
  //   email: t.email,
  //   password_hash: "password",
  //   role: "student",
  //   created_at: t.createdAt,
  //   updated_at: t.updatedAt,
  // })),
];

export default users;
