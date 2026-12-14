import { Outlet, Navigate } from "react-router-dom";
import LanguageSwitcher from "../common/language-switcher";
import { usePageMeta } from "../../hooks/use-page-meta";
import { useAuth } from "../../contexts/AuthContext";

export default function AuthLayout() {
  const { profile, loading } = useAuth();
  usePageMeta();

  if (loading) return null;
  if (profile) {
    return <Navigate to="/" replace />;
  }
  return (
    <main className="min-vh-100 d-flex flex-column align-items-center justify-content-center bg-accent position-relative">
      <div
        className="position-absolute"
        style={{ insetInlineEnd: "20px", top: "20px" }}
      >
        <LanguageSwitcher />
      </div>
      <Outlet />
    </main>
  );
}
