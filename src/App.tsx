import { useEffect } from "react";
import "./App.css";

function App() {
  const token = localStorage.getItem("attendance_token");

  const fetchUser = async () => {
    const res = await fetch("http://localhost:3000/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = res.body;

    return data;
  };

  useEffect(() => {
    // fetchUser();

    // async function load() {
    //   const result = await fetchUser();
    //   console.log("result one: ", result);
    // }
    // load();

    (async () => {
      await fetchUser();
    })();
  });

  return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      <h1 className="text-8xl">Welcome to KGF</h1>
      <p className="text-sm truncate p-4 w-200 bg-red-800">{token}</p>
    </div>
  );
}

export default App;
