import { useState } from "react";
import { useNavigate } from "react-router";
import * as z from "zod";
import { UserSchema } from "../../zodTypes/types";

const Signup = () => {
  const [signupAs, setSignupAs] = useState<"student" | "teacher">("student");
  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLFormElement>) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (!target.name) return;

    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const Signup = async () => {
    const res = await fetch("http://localhost:3000/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        username: form.username,
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        password: form.password,
        role: signupAs,
        created_at: Date.now(),
        updated_at: Date.now(),
      }),
    });

    console.log("res: ", res);

    return res;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      UserSchema.parse({
        email: form.email,
        password: form.password,
        role: signupAs,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.log(error);
      } else {
        console.log("Something went wrong.");
      }
    }

    if (form.password !== form.confirmPassword) {
      alert("Password doesn't match. Retry.");
    }

    console.log(form);

    try {
      const res = await Signup();
      if (res.ok) {
        navigate("/login");
        setForm({
          username: "",
          first_name: "",
          last_name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }
    } catch (error) {
      console.log("Failed to signup", error);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-700 px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
          Sign up to create your account
        </h2>
        <h3 className="my-4 flex items-center justify-center text-lg font-bold text-neutral-300">
          Sign up as
        </h3>
        <div className="flex justify-center gap-2">
          <div className="w-fit rounded-full bg-gray-600/80 p-2">
            <button
              type="button"
              className={`mr-2 cursor-pointer rounded-full px-4 py-2 ${
                signupAs === "teacher" ? "bg-white" : "bg-gray-700"
              }`}
              onClick={() => setSignupAs("teacher")}
            >
              Teacher
            </button>
            <button
              type="button"
              className={`mr-2 cursor-pointer rounded-full px-4 py-2 ${
                signupAs === "student" ? "bg-white" : "bg-gray-700"
              }`}
              onClick={() => setSignupAs("student")}
            >
              Student
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form
          action="#"
          method="POST"
          className="space-y-6"
          onChange={handleChange}
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="username"
              className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              Username
            </label>
            <div className="mt-2">
              <input
                id="username"
                type="username"
                name="username"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="first_name"
              className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              First Name
            </label>
            <div className="mt-2">
              <input
                id="first_name"
                type="first_name"
                name="first_name"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              Last Name
            </label>
            <div className="mt-2">
              <input
                id="last_name"
                type="last_name"
                name="last_name"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              Email
            </label>
            <div className="mt-2">
              <input
                id="email"
                type="email"
                name="email"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
              >
                Password
              </label>
            </div>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                name="password"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
            <label
              htmlFor="password"
              className="mt-2 block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              Confirm Password
            </label>
            <div className="mt-2">
              <input
                id="confirmPassword"
                type="confirmPassword"
                name="confirmPassword"
                required
                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-500 dark:focus:outline-indigo-500"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
            >
              Sign Up
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
          Already have an account ?{" "}
          <a
            href="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Login here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
