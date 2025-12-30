import { useAuth } from "../context/useAuth";

// Welcome Component
const Welcome = () => {
  const { user } = useAuth();

  return (
    <div className="flex items-center justify-center">
      <h1 className="text-lg text-gray-600">
        Welcome,
        <span className="ml-1 font-semibold text-gray-900">
          {user?.role === "student" ? "Student" : "Teacher"}
        </span>
        <span className="ml-1">👋</span>
      </h1>
    </div>
  );
};

export default Welcome;
