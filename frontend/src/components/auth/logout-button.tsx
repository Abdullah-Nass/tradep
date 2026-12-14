import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";
import { AppAuthError } from "../../services/auth.service";
import Button from "../ui/button";
import { toast } from "sonner";

export default function LogoutButton() {
  const { t } = useTranslation("common");
  const { logOut, loading } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logOut();
      toast.success(t("auth.logged_out"));
      navigate("/", { replace: true });
    } catch (err) {
      const appError =
        err instanceof AppAuthError
          ? err
          : new AppAuthError("auth/unknown", "auth.errors.login_failed");
      toast.error(t(appError.i18nKey));
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <Button
      variant="ghost-danger"
      onClick={handleLogout}
      disabled={loading || loggingOut}
      className="btn-sm"
    >
      {t("auth.logout")}
    </Button>
  );
}
