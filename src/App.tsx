import { useEffect, useState } from "react";
import "./App.css";
import type { User } from "../zodTypes/types";

function App() {
  const token = localStorage.getItem("attendance_token");
  const [user, setUser] = useState<User | null>(null);

  // useEffect(() => {
  //   console.log("user: ", user);
  // }, [user]);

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
    const load = async () => {
      const result = await fetchUser();

      setUser(result.user);
    };

    load();
  }, []);

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <h1 className="text-8xl">Welcome to KGF</h1>
      <p className="text-sm truncate p-4 w-200 bg-red-800">{token}</p>
      {user && (
        <p className="text-black flex gap-2">
          <span>Logged in as: </span>
          <span className="text-red-400">{user?.role}</span>
        </p>
      )}
    </div>
  );
}

export default App;
