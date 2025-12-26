import { useEffect, useState } from "react";
import "./App.css";
import { getDate, getDay, getTime } from "./utils/helper";
import TeacherView from "./components/TeacherView";

function App() {
  // TODO: get token from local storage
  const token = "adsjfl;ka";
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);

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
    const load = async () => {
      await fetchUser();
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
          You are logged in as: STUDENT
        </h1>
        <button
          type="button"
          className="ml-auto h-8 w-8 rounded-full border-2 border-black bg-neutral-600"
        >
          P
        </button>
      </div>
      <TeacherView />
    </div>
  );
}

export default App;
