import { useEffect, useState } from "react";
import "./App.css";
import { getDate, getDay, getTime } from "./utils/helper";
import TeacherView from "./components/TeacherView";
import StudentView from "./components/StudentView";
import Loading from "./components/Loading";
import { useNavigate } from "react-router";

function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<"student" | "teacher" | null>(null);

  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (token === null) {
      console.log("There's no TOKEN");
      console.log("token: ", token);

      navigate("/signup");
    } else {
      console.log("TOKEN exists");
      console.log("token: ", token);

      navigate("/");
    }
  }, [token, navigate]);

  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now();

      const t = getTime(now);
      const d = getDate(now);
      const day = getDay(now);

      setTime(t);
      setDate(d);
      setDay(day);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("http://localhost:3000/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error("Unauthorized");
      }

      const data = await res.json();

      return data;
    };

    const load = async () => {
      const result = await fetchUser();
      console.log("result: ", result);

      setUser(result.user.role);
    };

    if (token !== null) {
      load();
    }
  }, [token]);

  useEffect(() => {
    const getToken = () => {
      const result = localStorage.getItem("attendance_token");

      return result;
    };

    const load = async () => {
      const result = getToken();
      setToken(result);
    };

    load();
  }, []);

  return (
    <div className="flex h-screen flex-col gap-2 p-4">
      <div className="relative flex items-center gap-2 px-4">
        <div className="flex gap-2 text-sm text-black">
          <span>
            {date} {time}
          </span>
          <span>{day}</span>
        </div>
        <h1 className="absolute left-1/2 -translate-x-1/2 text-xl">
          You are logged in as: {user === "student" ? "Student" : "Teacher"}
        </h1>
        <button
          type="button"
          className="ml-auto h-8 w-8 rounded-full border-2 border-black bg-neutral-600"
        >
          P
        </button>
      </div>
      {user === "student" ? (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Student.</h1>
        </div>
      ) : (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Teacher.</h1>
        </div>
      )}

      {user === null ? (
        <Loading />
      ) : user === "student" ? (
        <StudentView />
      ) : (
        <TeacherView />
      )}
    </div>
  );
}

export default App;
