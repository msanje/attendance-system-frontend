import { classes } from "../dummy/classes";
import { upcomingClasses } from "../dummy/upcomingClasses";
import ClassCard from "./ClassCard";
import StartClassCard from "./StartClassCard";

const TeacherView = () => {
  const handleSubmit = () => {};

  return (
    <div className="flex justify-between">
      <div className="custom-scrollbar h-150 overflow-y-auto p-4">
        <ClassCard classes={classes} />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="h-8 w-28 cursor-pointer self-center rounded-md border-2 bg-gray-400"
      >
        Create Class
      </button>

      <div className="flex flex-col gap-2">
        <h1 className="text-xl">Your Upcoming Classes: </h1>
        <div className="custom-scrollbar h-135 overflow-y-auto p-4">
          <StartClassCard classes={upcomingClasses} />
        </div>
      </div>
    </div>
  );
};

export default TeacherView;
