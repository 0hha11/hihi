import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/components/Header";
import { Home } from "@/pages/Home";
import { ProjectPage } from "@/pages/ProjectPage";
import { ExamPage } from "@/pages/ExamPage";
import { ProgressPage } from "@/pages/ProgressPage";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

export default function App() {
  const { loadFromLocalStorage } = useAppStore();

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectPage />} />
          <Route path="/project/:id/exam" element={<ExamPage />} />
          <Route path="/progress" element={<ProgressPage />} />
        </Routes>
      </div>
    </Router>
  );
}
