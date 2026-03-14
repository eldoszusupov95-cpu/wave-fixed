import { Routes, Route } from "react-router-dom";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PostDetail from "./pages/PostDetail";

function AppContent() {
  const { darkMode } = useTheme();

  return (
    <div style={{
      minHeight: "100vh",
      background: darkMode ? "#0d0520" : "#f0f2f5",
      display: "flex", alignItems: "flex-start",
      justifyContent: "center",
      padding: "30px 16px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      transition: "background 0.3s",
    }}>
      <div style={{
        width: "100%", maxWidth: 960,
        background: darkMode ? "#13072a" : "#fff",
        borderRadius: 16,
        border: `2px solid ${darkMode ? "#3b1a6e" : "#4a1d6e"}`,
        boxShadow: darkMode
          ? "0 8px 40px rgba(0,0,0,0.5)"
          : "0 8px 40px rgba(74,29,110,0.10)",
        overflow: "hidden",
        transition: "background 0.3s, border-color 0.3s",
      }}>
        <Navbar />
        <div style={{ padding: "0 36px 40px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
