import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ChooseSubjects from "./pages/onboarding/ChooseSubjects";
import ChoosePapers from "./pages/onboarding/ChoosePapers";
import AppLayout from "./layouts/AppLayout";
import Performance from "./pages/Performance";
import PaperTracker from "./pages/PaperTracker";
import LogPaper from "./pages/LogPaper";
import ManageSubjects from "./pages/ManageSubjects";
import Syllabus from "./pages/Syllabus";
import History from "./pages/History";
import Planner from "./pages/Planner";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";
import { useAuth } from "./context/AuthContext";

function RequireAccount() {
  const { account } = useAuth();
  if (!account) return <Navigate to="/register" replace />;
  return <Outlet />;
}

function RequireOnboarded() {
  const { account, onboardingComplete } = useAuth();
  if (!account) return <Navigate to="/register" replace />;
  if (!onboardingComplete) return <Navigate to="/onboarding/subjects" replace />;
  return <AppLayout />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<RequireAccount />}>
        <Route path="/onboarding/subjects" element={<ChooseSubjects />} />
        <Route path="/onboarding/papers" element={<ChoosePapers />} />
      </Route>

      <Route path="/app" element={<RequireOnboarded />}>
        <Route index element={<Navigate to="performance" replace />} />
        <Route path="performance" element={<Performance />} />
        <Route path="paper-tracker" element={<PaperTracker />} />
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
