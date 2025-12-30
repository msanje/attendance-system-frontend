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
      <div className="flex justify-between">
        <div className="custom-scrollbar h-150 overflow-y-auto p-4">
          {classes && <ClassCard classes={classes} />}
        </div>

        <Link
          to={"/create"}
          type="button"
          className="h-8 w-28 cursor-pointer self-center rounded-md border-2 bg-gray-400 text-center"
        >
          Create Class
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="text-xl">Your Upcoming Classes: </h1>
          <div className="custom-scrollbar h-135 overflow-y-auto p-4">
            <StartClassCard classes={upcomingClasses} />
          </div>
        </div>
      </div>
    )
  );
};

export default TeacherView;
