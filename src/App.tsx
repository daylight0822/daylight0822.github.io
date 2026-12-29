import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import WorkDetailPage from "./pages/WorkDetailPage";
import Navigation from "./components/Navigation";
import Career from "./components/Career";
import Works from "./components/Works";
import AICinema from "./components/AICinema";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SiteProtection from "./components/SiteProtection";

function App() {
  return (
    <HashRouter>
      <SiteProtection />
      <ScrollToTop />
      <div className="min-h-screen bg-bg flex flex-col">
        <Navigation />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/profile" replace />} />
            <Route path="/profile" element={<HomePage />} />
            <Route path="/career" element={<main><Career /></main>} />
            <Route path="/works" element={<main><Works /></main>} />
            <Route path="/personal-works" element={<main><AICinema /></main>} />
            <Route path="/gallery" element={<main><Gallery /></main>} />
            <Route path="/ai-works" element={<Navigate to="/personal-works" replace />} />
            {/* Archived project: retain source, redirect its former public routes. */}
            <Route path="/case-study/*" element={<Navigate to="/profile" replace />} />
            <Route path="/dokkaebi/*" element={<Navigate to="/profile" replace />} />
            <Route path="/works/:workId" element={<WorkDetailPage />} />
            <Route path="*" element={<Navigate to="/profile" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
