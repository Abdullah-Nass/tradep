import { useAuth } from "../../contexts/AuthContext";
import LoadingScreen from "../common/loading-screen";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Outlet, useNavigate } from "react-router-dom";
import { usePageMeta } from "../../hooks/use-page-meta";

export default function AdminLayout() {
  const { profile, loading } = useAuth();
  const { t } = useTranslation("common");
  const navigate = useNavigate();
  usePageMeta();
  if (loading) return <LoadingScreen />;
  if (!profile || profile.role !== "ADMIN") {
    navigate("/", { replace: true });
    return toast.error(t("errors.adminOnly"));
  }
  return <Outlet />;
}
