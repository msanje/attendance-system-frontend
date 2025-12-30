import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../context/useAuth";
import { type BackendClass, type Class } from "../dummy/classes";
import ClassCard from "./ClassCard";
import StartClassCard from "./StartClassCard";

const TeacherView = () => {
  const [classes, setClasses] = useState<Class[] | undefined>(undefined);
  const [upcomingClasses, setUpcomingClasses] = useState<BackendClass[] | null>(
    null,
  );
  const { user } = useAuth();

  useEffect(() => {
    const getClasses = async () => {
      const res = await fetch("http://localhost:3000/api/classes");
      const result = res.json();
      return result;
    };

    const getUpcoming = async () => {
      const res = await fetch(`http://localhost:3000/api/classes/${user?.id}`);
      const result = res.json();
      return result;
    };

    const load = async () => {
      const result = await getClasses();
      const upcoming = await getUpcoming();
      setClasses(result.classes);
      setUpcomingClasses(upcoming.parsedClasses);
    };

    load();
  }, [user]);

  return (
    user?.role !== "student" && (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Teacher Dashboard
              </h1>
              <p className="mt-2 text-gray-600">
                Manage your classes and upcoming sessions
              </p>
            </div>
            <Link
              to={"/create"}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-indigo-700 hover:shadow-lg"
            >
              <span className="text-xl">➕</span>
              Create Class
            </Link>
          </div>

          {/* Main Grid Layout */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* All Classes Section */}
            <div className="rounded-xl bg-white p-6 shadow-md lg:col-span-2">
              <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-900">
                <span className="text-2xl">📚</span>
                All Classes
              </h2>
              <div className="custom-scrollbar max-h-[600px] space-y-4 overflow-y-auto pr-2">
                {classes ? (
                  <ClassCard classes={classes} />
                ) : (
                  <div className="flex items-center justify-center py-12">
                    <p className="text-gray-500">Loading classes...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Classes Sidebar */}
            <div className="rounded-xl bg-white p-6 shadow-md">
              <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-gray-900">
                <span className="text-xl">🕐</span>
                Upcoming Classes
              </h2>
              <div className="custom-scrollbar max-h-[600px] space-y-4 overflow-y-auto pr-2">
                {upcomingClasses ? (
                  <StartClassCard classes={upcomingClasses} />
                ) : (
                  <div className="flex items-center justify-center py-12">
                    <p className="text-gray-500">Loading...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default TeacherView;
