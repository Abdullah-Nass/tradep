import { useTranslation } from "react-i18next";

export default function LoadingScreen() {
  const { t } = useTranslation("common");
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-white bg-opacity-75 d-flex flex-column justify-content-center align-items-center"
      style={{ zIndex: 1050 }}
      role="status"
      aria-live="polite"
    >
      <div
        className="spinner-border text-primary"
        style={{ width: "3rem", height: "3rem" }}
      >
        <span className="visually-hidden">{t("loading")}</span>
      </div>
      <p className="mt-3 fw-semibold text-secondary">{t("loading")}</p>
    </div>
  );
}
