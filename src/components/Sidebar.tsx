import { Link, useLocation } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineSearch,
  AiOutlineSetting,
  AiOutlineQuestionCircle,
  AiOutlineLogin,
  AiOutlineLogout,
} from "react-icons/ai";
import { BsBookmark, BsPen } from "react-icons/bs";
import { useAuth } from "../context/AuthContext";
import { useModal } from "../context/ModalContext";
import { useFont } from "../context/FontContext";
import Logo from "../assets/logo.png";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { openAuthModal } = useModal();
  const { fontSize, setFontSize } = useFont();

  const isActive = (path: string) => location.pathname === path;
  const isPlayerPage = location.pathname.startsWith("/player");

  return (
    <>
      {/* Dark background overlay for mobile */}
      <div
        className={`sidebar__overlay ${isOpen ? "" : "sidebar__overlay--hidden"}`}
        onClick={onClose}
      ></div>

      <aside className={`sidebar ${isOpen ? "sidebar--opened" : ""}`}>
        <Link to="/" className="sidebar__logo" onClick={onClose}>
          <img src={Logo} alt="Summarist Logo" />
        </Link>

        <div className="sidebar__wrapper">
          <div className="sidebar__top">
            <nav className="sidebar__nav">
              <Link
                to="/for-you"
                onClick={onClose}
                className="sidebar__link--wrapper"
              >
                <div
                  className={`sidebar__link--line ${isActive("/for-you") ? "active--tab" : ""}`}
                ></div>
                <div className="sidebar__icon--wrapper">
                  <AiOutlineHome />
                </div>
                <span className="sidebar__link">For you</span>
              </Link>

              <Link
                to="/library"
                onClick={onClose}
                className="sidebar__link--wrapper"
              >
                <div
                  className={`sidebar__link--line ${isActive("/library") ? "active--tab" : ""}`}
                ></div>
                <div className="sidebar__icon--wrapper">
                  <BsBookmark />
                </div>
                <span className="sidebar__link">My Library</span>
              </Link>

              <div
                className="sidebar__link--wrapper sidebar__link--not-allowed"
                style={{ pointerEvents: "none" }}
              >
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <BsPen />
                </div>
                <span className="sidebar__link">Highlights</span>
              </div>

              <div
                className="sidebar__link--wrapper sidebar__link--not-allowed"
                style={{ pointerEvents: "none" }}
              >
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <AiOutlineSearch />
                </div>
                <span className="sidebar__link">Search</span>
              </div>
            </nav>

            {isPlayerPage && (
              <div className="sidebar__font--size-wrapper">
                <button
                  onClick={() => setFontSize("16px")}
                  className={`sidebar__font--size-icon sidebar__font--size-icon-small ${
                    fontSize === "16px"
                      ? "sidebar__font--size-icon--active"
                      : ""
                  }`}
                >
                  <span>Aa</span>
                </button>
                <button
                  onClick={() => setFontSize("18px")}
                  className={`sidebar__font--size-icon sidebar__font--size-icon-medium ${
                    fontSize === "18px"
                      ? "sidebar__font--size-icon--active"
                      : ""
                  }`}
                >
                  <span>Aa</span>
                </button>
                <button
                  onClick={() => setFontSize("20px")}
                  className={`sidebar__font--size-icon sidebar__font--size-icon-large ${
                    fontSize === "20px"
                      ? "sidebar__font--size-icon--active"
                      : ""
                  }`}
                >
                  <span>Aa</span>
                </button>
                <button
                  onClick={() => setFontSize("22px")}
                  className={`sidebar__font--size-icon sidebar__font--size-icon-xlarge ${
                    fontSize === "22px"
                      ? "sidebar__font--size-icon--active"
                      : ""
                  }`}
                >
                  <span>Aa</span>
                </button>
              </div>
            )}
          </div>

          <div
            className="sidebar__bottom"
            style={{
              paddingBottom: isPlayerPage ? "80px" : "0px",
              transition: "padding-bottom 0.2s ease",
            }}
          >
            <Link
              to="/settings"
              onClick={onClose}
              className="sidebar__link--wrapper"
            >
              <div
                className={`sidebar__link--line ${isActive("/settings") ? "active--tab" : ""}`}
              ></div>
              <div className="sidebar__icon--wrapper">
                <AiOutlineSetting />
              </div>
              <span className="sidebar__link">Settings</span>
            </Link>

            <div
              className="sidebar__link--wrapper sidebar__link--not-allowed"
              style={{ pointerEvents: "none" }}
            >
              <div className="sidebar__link--line"></div>
              <div className="sidebar__icon--wrapper">
                <AiOutlineQuestionCircle />
              </div>
              <span className="sidebar__link">Help & Support</span>
            </div>

            {user ? (
              <div
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="sidebar__link--wrapper"
                style={{ cursor: "pointer" }}
              >
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <AiOutlineLogout />
                </div>
                <span className="sidebar__link">Logout</span>
              </div>
            ) : (
              <div
                onClick={() => {
                  openAuthModal("login");
                  onClose();
                }}
                className="sidebar__link--wrapper"
                style={{ cursor: "pointer" }}
              >
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <AiOutlineLogin />
                </div>
                <span className="sidebar__link">Login</span>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
