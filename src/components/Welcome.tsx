import { useAuth } from "../context/useAuth";

const Welcome = () => {
  const { user } = useAuth();

  return (
    <div className="flex items-center px-4 py-2">
      <h1 className="text-xl text-neutral-600">
        Welcome,
        <span className="ml-1 font-semibold text-neutral-900">
          {user?.role === "student" ? "Student" : "Teacher"}
        </span>
      </h1>
    </div>
  );
};

export default Welcome;
