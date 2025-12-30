import { Link } from "react-router";
import type { Class } from "../dummy/classes";

const ClassCard = ({ classes }: { classes: Class[] }) => {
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
    <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
      {classes.map((cls) => (
        <Link
          key={cls.id}
          to={`/class/${cls.id}`}
          className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
        >
          <div className="flex flex-col gap-4">
            {/* Header Section */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-indigo-600">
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
              </div>

              <span
                className={`rounded-md px-3 py-1 text-xs font-semibold ${getStatusColor(cls.status)}`}
              >
                {cls.status}
              </span>
            </div>

            {/* Footer Section */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span>⏱️</span>
                <span>{cls.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>🌐</span>
                <span>{cls.primaryLanguage}</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ClassCard;
