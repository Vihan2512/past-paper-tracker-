import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import AppLayout from "./layouts/AppLayout";
import Performance from "./pages/Performance";
import LogPaper from "./pages/LogPaper";
import ManageSubjects from "./pages/ManageSubjects";
import Syllabus from "./pages/Syllabus";
import History from "./pages/History";
import Planner from "./pages/Planner";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Navigate to="performance" replace />} />
        <Route path="performance" element={<Performance />} />
        <Route path="log-paper" element={<LogPaper />} />
        <Route path="subjects" element={<ManageSubjects />} />
        <Route path="syllabus" element={<Syllabus />} />
        <Route path="history" element={<History />} />
        <Route path="planner" element={<Planner />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
