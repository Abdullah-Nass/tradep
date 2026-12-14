import { PersonCircle, Speedometer2 } from "react-bootstrap-icons";
import { useAuth } from "../contexts/AuthContext";
import LoginOptions from "./auth/login-options";
import BtnLink from "./common/btn-link";
import { useTranslation } from "react-i18next";
import LogoutButton from "./auth/logout-button";

export default function ProfileDropdown() {
  const { profile, loading } = useAuth();
  const { t } = useTranslation("common");

  if (loading) return null;
  if (profile) {
    return (
      <li className="nav-item dropdown">
        <button
          className="btn btn-link nav-link p-0 text-subtle-secondary d-flex align-items-center"
          type="button"
          id="accountDropdown"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          aria-label={t("nav.account")}
          title={profile?.displayName}
        >
          <PersonCircle size={28} color="white" />
        </button>
        <ul
          className="dropdown-menu dropdown-menu-end position-absolute"
          aria-labelledby="accountDropdown"
        >
          {profile?.role === "ADMIN" && (
            <>
              <li>
                <BtnLink
                  variant="ghost"
                  label={t("nav.dashboard")}
                  className="dropdown-item d-flex align-items-center justify-content-center gap-1"
                  to="/dashboard"
                >
                  <Speedometer2 className="me-2" size={16} />
                  {t("nav.dashboard")}
                </BtnLink>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
            </>
          )}
          <li className="nav-item">
            <LogoutButton />
          </li>
        </ul>
      </li>
    );
  }
  return <LoginOptions />;
}
