import { useEffect } from "react";
import { useNavigate } from "react-router";
import "./App.css";
import Clock from "./components/Clock";
import Loading from "./components/Loading";
import Role from "./components/Role";
import StudentView from "./components/StudentView";
import TeacherView from "./components/TeacherView";
import Welcome from "./components/Welcome";
import { useAuth } from "./context/useAuth";

function App() {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    console.log("user: ", user);
  }, [user]);

  useEffect(() => {
    if (loading === false && !user) {
      navigate("/signup");
    }
  }, [user, navigate, loading]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex h-screen flex-col gap-2 p-4">
      <div className="relative flex items-center gap-2 px-4">
        <Clock />
        <Role />
      </div>
      <Welcome />

      {user?.role === "student" ? <StudentView /> : <TeacherView />}

      <button type="button" onClick={() => logout()}>
        Logout
      </button>
    </div>
  );
}

export default App;
