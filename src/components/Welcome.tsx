import { useAuth } from "../context/useAuth";

const Welcome = () => {
  const { user } = useAuth();

  return (
    <div>
      {user?.role === "student" ? (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Student.</h1>
        </div>
      ) : (
        <div className="w-full bg-red-400 text-center">
          <h1>Welcome, Teacher.</h1>
        </div>
      )}
    </div>
  );
};

export default Welcome;
