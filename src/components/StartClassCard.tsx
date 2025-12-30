import { Link } from "react-router";
import type { BackendClass } from "../dummy/classes";
import { getDate, getTime } from "../utils/helper";

const StartClassCard = ({ classes }: { classes: BackendClass[] | null }) => {
  const handleStart = () => {
    console.log("Class Started");
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      case "draft":
        return "bg-yellow-100 text-yellow-800";
      case "archive":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {classes && classes.length > 0 ? (
        classes.map((cls) => (
          <div
            key={cls.id}
            className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col gap-4">
              {/* Header Section */}
              <div className="flex items-start justify-between">
                <Link
                  to={`/class/${cls.id}`}
                  className="flex-1 transition-colors hover:text-indigo-600"
                >
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {cls.title}
                  </h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span>📚</span>
                      <span>{cls.subject}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>👨‍🏫</span>
                      <span>{cls.instructor}</span>
                    </div>
                  </div>
                </Link>

                <span
                  className={`rounded-md px-3 py-1 text-xs font-semibold ${getStatusColor(cls.status)}`}
                >
                  {cls.status}
                </span>
              </div>

              {/* Time Information */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span className="font-medium">
                      {getDate(cls.start_time)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🕐</span>
                    <span>
                      {getTime(cls.start_time)} - {getTime(cls.end_time)}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>{cls.duration}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-md"
                  onClick={handleStart}
                >
                  <span>▶</span>
                  Start
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
          <span className="mb-3 text-4xl">📅</span>
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            No Upcoming Classes
          </h3>
          <p className="text-sm text-gray-600">
            You don't have any upcoming classes scheduled
          </p>
        </div>
      )}
    </div>
  );
};

export default StartClassCard;
