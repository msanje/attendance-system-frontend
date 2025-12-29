import { useState } from "react";
import { useNavigate } from "react-router";
import z from "zod";
import { UserSchema } from "../../zodTypes/types";

const Login = () => {
  const [loginAs, setLoginAs] = useState<"student" | "teacher">("student");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  // TODO:
  // const { login } = useAuth();

  const handleChange = (e: React.FormEvent<HTMLFormElement>) => {
    const target = e.target;

    if (!(target instanceof HTMLInputElement)) return;

    if (!target.name) return;

    const { name, value } = target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const Login = async () => {
    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
        role: loginAs,
      }),
    });

    if (!res.ok) {
      throw new Error("Login failed");
    }

    const data = await res.json();

    console.log("data: ", data);

    return data;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      UserSchema.parse({
        email: form.email,
        password: form.password,
        role: loginAs,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.log(error);
      } else {
        console.log("Something went wrong");
      }
    }

    try {
      const result = await Login();

      console.log("result: ", result);
      console.log("result.token: ", result.jwt_token);

      localStorage.setItem("attendance_token", result.jwt_token);

      setForm({
        email: "",
        password: "",
      });

      navigate("/");
    } catch (error) {
      alert("email or password is wrong");
      console.log("Failed to login", error);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-700 px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900 dark:text-white">
          Log in to your account
        </h2>
        <h3 className="my-4 flex items-center justify-center text-lg font-bold text-neutral-300">
          Login as
        </h3>

        <div className="flex justify-center gap-2">
          <div className="w-fit rounded-full bg-gray-600/80 p-2">
            <button
              type="button"
              className={`mr-2 cursor-pointer rounded-full px-4 py-2 ${
                loginAs === "teacher" ? "bg-white" : "bg-gray-700"
              }`}
              onClick={() => setLoginAs("teacher")}
            >
              Teacher
            </button>
            <button
              type="button"
              className={`mr-2 cursor-pointer rounded-full px-4 py-2 ${
                loginAs === "student" ? "bg-white" : "bg-gray-700"
              }`}
              onClick={() => setLoginAs("student")}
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
              htmlFor="email"
              className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
            >
              Email address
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
              <div className="text-sm">
                <a
                  href="/"
                  className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Forgot password?
                </a>
              </div>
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
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
            >
              Log in
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
          Not a member ?{" "}
          <a
            href="/signup"
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Create your account here.
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
