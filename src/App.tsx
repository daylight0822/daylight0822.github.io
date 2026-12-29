import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import WorkDetailPage from "./pages/WorkDetailPage";
import ScrollToTop from "./components/ScrollToTop";
import SiteProtection from "./components/SiteProtection";

function App() {
  return (
    <HashRouter>
      <SiteProtection />
      <ScrollToTop />
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Archived project: retain source, redirect its former public routes. */}
          <Route path="/case-study/*" element={<Navigate to="/" replace />} />
          <Route path="/dokkaebi/*" element={<Navigate to="/" replace />} />
          <Route path="/works/:workId" element={<WorkDetailPage />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
