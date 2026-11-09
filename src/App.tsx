import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ForYou from "./pages/ForYou";
import Library from "./pages/Library";
import BookDetails from "./pages/BookDetails";
import Player from "./pages/Player";
import ChoosePlan from "./pages/ChoosePlan";
import Settings from "./pages/Settings";
import AuthModal from "./components/AuthModal";
import SearchBar from "./components/SearchBar";
import { AuthProvider } from "./context/AuthContext";
import { ModalProvider, useModal } from "./context/ModalContext";
import { FontProvider } from "./context/FontContext";
import { LibraryProvider } from "./context/LibraryContext";
import { GiHamburgerMenu } from "react-icons/gi";

function Layout() {
  const location = useLocation();
  const { openAuthModal } = useModal();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // isDashboard controls sidebar & search bar. /choose-plan is excluded from dashboard sidebar/search.
  const isDashboard =
    location.pathname.startsWith("/for-you") ||
    location.pathname.startsWith("/library") ||
    location.pathname.startsWith("/highlights") ||
    location.pathname.startsWith("/search") ||
    location.pathname.startsWith("/book") ||
    location.pathname.startsWith("/player") ||
    location.pathname.startsWith("/settings");

  const isChoosePlan = location.pathname.startsWith("/choose-plan");

  return (
    <div className="flex flex-col min-h-screen">
      {!isDashboard && !isChoosePlan && <Navbar />}
      <div className="flex flex-grow">
        {isDashboard && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
        <main className="flex flex-col flex-grow overflow-y-auto">
          {isDashboard && (
            <div
              className="search__background"
              style={{
                height: "60px",
                display: "flex",
                alignItems: "center",
                width: "100%",
              }}
            >
              <div
                className="search__wrapper"
                style={{
                  width: "100%",
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: "16px",
                }}
              >
                <div style={{ width: "100%", maxWidth: "360px", flexGrow: 1 }}>
                  <SearchBar />
                </div>
                <button
                  className="sidebar__toggle--btn md:hidden"
                  onClick={() => setIsSidebarOpen(true)}
                  style={{
                    display: "none", // Fallback hide for larger screens unless overridden by media queries
                    background: "none",
                    border: "none",
                    fontSize: "24px",
                    cursor: "pointer",
                    color: "#032b41",
                    flexShrink: 0,
                  }}
                >
                  <GiHamburgerMenu />
                </button>
              </div>
            </div>
          )}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/for-you" element={<ForYou />} />
            <Route path="/library" element={<Library />} />
            <Route path="/book/:id" element={<BookDetails />} />
            <Route path="/player/:id" element={<Player />} />
            <Route
              path="/settings"
              element={<Settings onOpenAuth={openAuthModal} />}
            />
            <Route path="/choose-plan" element={<ChoosePlan />} />
          </Routes>
        </main>
      </div>
      {!isDashboard && !isChoosePlan && <Footer />}
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ModalProvider>
          <FontProvider>
            <LibraryProvider>
              <Layout />
            </LibraryProvider>
          </FontProvider>
        </ModalProvider>
      </AuthProvider>
    </Router>
  );
}
