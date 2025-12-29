import { useEffect } from "react";
import { useNavigate } from "react-router";
import "./App.css";
import Loading from "./components/Loading";
import StudentView from "./components/StudentView";
import TeacherView from "./components/TeacherView";
import { useAuth } from "./context/useAuth";

function App() {
  const navigate = useNavigate();
  const { user, loading, token } = useAuth();

  useEffect(() => {
    if (!loading && !token) {
      navigate("/login");
    }
  }, [navigate, loading, token]);

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Loading />;
  }

  return (
    <div className="flex h-screen flex-col gap-2 p-4">
      {user.role === "student" && <StudentView />}
      {user.role === "teacher" && <TeacherView />}
    </div>
  );
}

export default App;
