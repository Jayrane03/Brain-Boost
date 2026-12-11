import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import ScrollToHash from "./components/ScrooltoHash";
import LoginPage from "./pages/login";
import RegisterForm from "./pages/register";
import Profile from "./pages/complete_profile";
import Dashboard from "./pages/Dashboard";
import NotesHub from "./pages/NotesHub";
import Leaderboard from "./pages/Leaderboard";
import AdminPanel from "./pages/AdminPanel";
import AdminLogin from "./pages/AdminLogin";
import { applyTheme, getStoredTheme } from "./utils/theme";
import CourseDetail from "./components/Course/courseDeatils";
import EditorPage from "./components/Editor/EditorPage.jsx";
import CodeRoom from "./components/Editor/CodeRoom.jsx";

function App() {
  useEffect(() => {
    applyTheme(getStoredTheme());
  }, []);

  return (
    <Router>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes" element={<NotesHub />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/room" element={<CodeRoom />} />
        <Route path="/editor_page/:roomId" element={<EditorPage />} />
        <Route path="/room/:roomId" element={<EditorPage />} />
      </Routes>
    </Router>
  );
}

export default App;
