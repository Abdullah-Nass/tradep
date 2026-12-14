import { useTranslation } from "react-i18next";
import BtnLink from "../common/btn-link";

export default function LoginOptions({
  isSmall = true,
}: {
  isSmall?: boolean;
}) {
  const { t } = useTranslation();
  const small = isSmall ? "btn-sm" : "";
  return (
    <div className="nav-item d-flex gap-2">
      <BtnLink
        label={t("auth.login")}
        to="/login"
        variant="secondary"
        fit
        className={small}
      >
        {t("auth.login")}
      </BtnLink>
      <BtnLink
        label={t("auth.signUp")}
        to="/signup"
        variant="secondary-outline"
        fit
        className={small}
      >
        {t("auth.signUp")}
      </BtnLink>
    </div>
  );
}
