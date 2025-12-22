import React, { useState } from "react";
import CreateClass from "./CreateClass";

const TeacherView = () => {
  const teacher = "Ramkrishna";
  const [classes, setClasses] = useState([
    "mathematics 101",
    "physics 101",
    "computer science 101",
  ]);

  return (
    <div className="min-h-screen bg-gray-700 p-12">
      <p className="block my-4 text-xl">
        Logged in a Teacher: <span className="text-blue-300">{teacher}</span>
      </p>
      <h1 className="text-4xl text-white mb-4">Your Classes</h1>
      <div className="flex flex-col">
        {classes.map((cls) => (
          <a
            href={`/${cls}`}
            key={cls}
            className="my-2 underline text-sky-500 cursor-pointer"
          >
            {cls}
          </a>
        ))}
      </div>
      <CreateClass />
    </div>
  );
};

export default TeacherView;
