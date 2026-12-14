import { useTranslation } from "react-i18next";
import BtnLink from "../components/common/btn-link";

export default function NotFoundPage() {
  const { t } = useTranslation("common");
  return (
    <div className="container-fluid mt-5 p-5" id="featured-3">
      <div className="row d-flex justify-content-center g-4 py-5">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body text-center p-4">
              <h1 className="card-title text-subtle-primary display-1 fw-bold mb-3">
                404
              </h1>
              <p className="text-muted mb-4">{t("errors.not_found_desc")}</p>
              <BtnLink label={t("actions.go_home")} variant="primary" to="/">
                {t("actions.go_home")}
              </BtnLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
