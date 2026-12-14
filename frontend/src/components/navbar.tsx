import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/navbar/main_logo.webp";

import { List } from "react-bootstrap-icons";
import LanguageSwitcher from "./common/language-switcher";
import ProfileDropdown from "./profile-dropdown";

export default function Navbar() {
  const { t } = useTranslation("common");
  return (
    <nav
      className="sticky-top navbar navbar-expand-lg bg-primary"
      style={{ minHeight: "70px" }}
    >
      <div className="container justify-content-between">
        <Link to={"/"} className="navbar-brand">
          <img src={logo} alt={t("site_title")} width={150} />
        </Link>
        <button
          className="navbar-toggler shadow-none border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <List className="toggle-menu" color="white" size={35} />
        </button>
        <div
          className="collapse navbar-collapse flex-lg-grow-0"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav d-flex align-items-start align-items-lg-center me-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item mt-3 mt-lg-0">
              <NavLink className="text-subtle-secondary" to="/">
                {t("nav.home")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="text-subtle-secondary" to="/study_plan">
                {t("nav.study_plan")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="text-subtle-secondary"
                to="/faculty"
                title={t("nav.faculty_emails")}
              >
                {t("nav.faculty")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="text-subtle-secondary"
                to="/about"
                title={t("nav.about_department")}
              >
                {t("nav.about")}
              </NavLink>
            </li>

            <ProfileDropdown />
            <li className="nav-item">
              <LanguageSwitcher />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
