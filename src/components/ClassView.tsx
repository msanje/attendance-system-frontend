import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { BackendClass } from "../dummy/classes";
import { getTime } from "../utils/helper";
import Loading from "./Loading";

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

      setCls(result.parsedClass);
    };

    load();
  }, [classId]);

  if (!cls) {
    return <Loading />;
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLocaleLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-800";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      // TODO: add diffent color for draft and archive
      case "draft":
        return "bg-gray-100 text-gray-800";
      case "archive":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 px-6 py-8 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header Section  */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow-md">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-indigo-100 px-4 py-2 font-mono font-semibold text-indigo-700">
                Class Code: {cls.class_code}
              </span>
              <span
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${getStatusColor(cls.status)}`}
              >
                Status: {cls.status}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">
              Title: {cls.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-lg">📚</span>
                <span className="font-medium">{cls.subject}</span>
              </div>
              <span className="text-gray-300">.</span>
              <div className="flex items-center gap-2">
                <span className="text-lg">🧑‍🏫</span>
                <span className="font-medium">{cls.instructor}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Class Details Section */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow-md">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-xl">🕛</span>
              <span className="font-medium text-gray-700">
                {getTime(cls.start_time)} - {getTime(cls.end_time)}
              </span>
            </div>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-2">
              <span className="text-xl">⏱️</span>
              <span className="font-medium text-gray-700">{cls.duration}</span>
            </div>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-2">
              <span className="text-xl">🌐</span>
              <span className="font-medium text-gray-700">
                {cls.primary_language}
              </span>
            </div>
            <span className="text-gray-300">|</span>
            <span
              className={`rounded-md px-3 py-1 text-xs font-semibold uppercase ${getDifficultyColor(cls.difficulty)}`}
            >
              {cls.difficulty}
            </span>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-2">
              <span className="text-xl">👥</span>
              <span className="font-medium text-gray-700">
                {cls.no_of_students} students
              </span>
            </div>
          </div>
        </div>

        {/* Three Column Section */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-md lg:col-span-2">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-900">
              <span className="text-2xl">📖</span>
              Syllabus
            </h2>
            <div className="space-y-6">
              {cls.syllabus.map((syl) => (
                <div
                  key={syl.order}
                  className="rounded-lg border border-gray-200 bg-gray-50 p-4 transition-shadow hover:shadow-md"
                >
                  <h3 className="mb-3 font-semibold text-gray-900">
                    {syl.order}. {syl.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {syl.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Prerequisites */}
            <div className="rounded-xl bg-white p-6 shadow-md">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-900">
                <span className="text-xl">✔️</span>
                Prerequisites
              </h2>
              <div className="space-y-2">
                {cls.pre_req.map((sub) => (
                  <div
                    key={sub}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <div className="mt-1 text-indigo-600">•</div>
                    <p className="text-sm">{sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* References */}

            <div className="rounded-xl bg-white p-6 shadow-md">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-900">
                <span className="text-xl">📚</span>
                References
              </h2>

              <div className="space-y-4">
                {cls.reference_links.map((link) => (
                  <div
                    key={link.title}
                    className="rounded-lg border border-gray-200 bg-gray-50 p-4"
                  >
                    <span className="mb-1 inline-block rounded bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700">
                      {link.type}
                    </span>
                    <h4 className="mb-1 font-semibold text-gray-900">
                      {link.title}
                    </h4>
                    <p className="mb-1 text-sm text-gray-600">{link.author}</p>
                    <p className="mb-1 text-sm text-gray-600">{link.source}</p>
                    {link.note && (
                      <p className="text-xs text-gray-500 italic">
                        {link.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassView;
