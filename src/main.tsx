import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import ClassView from "./components/ClassView.tsx";
import CreateClass from "./components/CreateClass.tsx";
import Login from "./components/Login.tsx";
import ProfilePage from "./components/ProfilePage.tsx";
import Signup from "./components/SignUp.tsx";
import StudentView from "./components/StudentView.tsx";
import TeacherView from "./components/TeacherView.tsx";
import AuthProvider from "./context/AuthProvider.tsx";
import "./index.css";
import AppLayout from "./layouts/AppLayout.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route element={<AppLayout />}>
            <Route path="/" element={<App />} />
            <Route path="/student" element={<StudentView />} />
            <Route path="/teacher" element={<TeacherView />} />
            <Route path="/create" element={<CreateClass />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/class/:classId" element={<ClassView />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
