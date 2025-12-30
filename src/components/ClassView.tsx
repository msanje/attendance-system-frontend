import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { BackendClass } from "../dummy/classes";
import { getTime } from "../utils/helper";

const ClassView = () => {
  const [cls, setCls] = useState<BackendClass | null>(null);
  const { classId } = useParams();

  useEffect(() => {
    const getClass = async () => {
      const res = await fetch(`http://localhost:3000/api/class/${classId}`);

      return res.json();
    };

    const load = async () => {
      const result = await getClass();

      // TODO: could this be done better
      setCls(result.parsedClass);
    };

    load();
  }, [classId]);

  useEffect(() => {
    console.log("cls: ", cls);
  }, [cls]);

  if (!cls) {
    return;
  }

  return (
    <div className="px-12">
      <div className="flex w-full justify-between">
        <div>Class Code: {cls.class_code}</div>
        <div>Status: {cls.status}</div>
      </div>
      <div className="my-8 flex flex-col gap-1">
        <h1 className="text-xl font-semibold">Title: {cls.title}</h1>
        <h2 className="text-lg">Subject: {cls.subject}</h2>
        <h3 className="text-sm">Instructor: {cls.instructor}</h3>
      </div>
      <div className="border-t pt-8">
        <div className="flex w-3/4 justify-between">
          <span>
            🕛 {getTime(cls.start_time)} - {getTime(cls.end_time)}
          </span>
          <span>|</span>
          <span>{cls.duration}</span>
          <span>|</span>
          <span>{cls.primary_language}</span>
          <span>|</span>
          <span className="uppercase">{cls.difficulty}</span>
          <span>|</span>
          <span>{cls.no_of_students} students</span>
        </div>
      </div>
      <div className="mt-8 flex w-full justify-between border-t pt-4">
        <div>
          <h2 className="mb-4 text-xl">Syllabus</h2>
          {cls.syllabus.map((syl) => (
            <div key={syl.order}>
              <h3>{syl.title}</h3>
              <p className="text-md">
                {syl.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="mb-4 text-xl">Prerequisites</h2>
          {cls.pre_req.map((sub) => (
            <div key={sub}>
              <p>{sub}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="mb-4 text-xl">References</h2>
          {cls.reference_links.map((link) => (
            <div key={link.title}>
              <span>{link.type}</span>
              <h4>{link.title}</h4>
              <p>{link.author}</p>
              <p>{link.source}</p>
              <p>{link.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassView;
