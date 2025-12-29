import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App.tsx";
import CreateClass from "./components/CreateClass.tsx";
import Login from "./components/Login.tsx";
import SignUp from "./components/SignUp.tsx";
import StudentView from "./components/StudentView.tsx";
import TeacherView from "./components/TeacherView.tsx";
import AuthProvider from "./context/AuthProvider.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student" element={<StudentView />} />
          <Route path="/teacher" element={<TeacherView />} />
          <Route path="create" element={<CreateClass />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
