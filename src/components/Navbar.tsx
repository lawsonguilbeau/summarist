import { useModal } from "../context/ModalContext";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { openAuthModal } = useModal();

  return (
    <nav className="nav">
      <div className="nav__wrapper">
        <Link to="/" className="nav__img--mask">
          <img src={Logo} alt="Summarist Logo" className="nav__img" />
        </Link>
        <ul className="nav__list--wrapper">
          <li
            className="nav__list nav__list--login"
            onClick={() => openAuthModal("login")}
          >
            Login
          </li>
          <li className="nav__list nav__list--mobile">About</li>
          <li className="nav__list nav__list--mobile">Contact</li>
          <li className="nav__list nav__list--mobile">Help</li>
        </ul>
      </div>
    </nav>
  );
}
