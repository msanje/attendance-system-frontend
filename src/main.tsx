import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import SignUp from "./components/SignUp.tsx";
import Login from "./components/Login.tsx";
import TeacherView from "./components/TeacherView.tsx";
import StudentView from "./components/StudentView.tsx";
import CreateClass from "./components/CreateClass.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student" element={<StudentView />} />
        <Route path="/teacher" element={<TeacherView />} />
        <Route path="create" element={<CreateClass />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
