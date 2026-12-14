import { useTranslation } from "react-i18next";

export default function SemanticsPage() {
  const { t } = useTranslation("articles");
  return (
    <>
      <h1 className="h2 fw-bold mb-4 text-center">
        {t("semantics_vs_pragmatics.page_title")}
      </h1>

      <p className="mb-4">{t("semantics_vs_pragmatics.intro")}</p>

      <div className="card mb-4">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">
            {t("semantics_vs_pragmatics.semantics_title")}
          </h3>
        </div>
        <div className="card-body">
          <p className="mb-3">{t("semantics_vs_pragmatics.semantics_def")}</p>

          <h4 className="h6 fw-bold mt-3">
            {t("semantics_vs_pragmatics.semantics_props_title")}
          </h4>
          <ul className="mb-3">
            <li>{t("semantics_vs_pragmatics.semantics_prop_1")}</li>
            <li>{t("semantics_vs_pragmatics.semantics_prop_2")}</li>
            <li>{t("semantics_vs_pragmatics.semantics_prop_3")}</li>
            <li>{t("semantics_vs_pragmatics.semantics_prop_4")}</li>
          </ul>

          <h4 className="h6 fw-bold mt-3">
            {t("semantics_vs_pragmatics.semantics_examples_title")}
          </h4>
          <ul>
            <li>{t("semantics_vs_pragmatics.sun_example")}</li>
            <li>{t("semantics_vs_pragmatics.star_example")}</li>
          </ul>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">
            {t("semantics_vs_pragmatics.pragmatics_title")}
          </h3>
        </div>
        <div className="card-body">
          <p className="mb-3">{t("semantics_vs_pragmatics.pragmatics_def")}</p>

          <h4 className="h6 fw-bold mt-3">
            {t("semantics_vs_pragmatics.pragmatics_props_title")}
          </h4>
          <ul className="mb-3">
            <li>{t("semantics_vs_pragmatics.pragmatics_prop_1")}</li>
            <li>{t("semantics_vs_pragmatics.pragmatics_prop_2")}</li>
            <li>{t("semantics_vs_pragmatics.pragmatics_prop_3")}</li>
            <li>{t("semantics_vs_pragmatics.pragmatics_prop_4")}</li>
          </ul>

          <h4 className="h6 fw-bold mt-3">
            {t("semantics_vs_pragmatics.pragmatics_examples_title")}
          </h4>
          <ul>
            <li>{t("semantics_vs_pragmatics.window_example")}</li>
            <li>{t("semantics_vs_pragmatics.cold_room_example")}</li>
          </ul>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">
            {t("semantics_vs_pragmatics.importance_title")}
          </h3>
        </div>
        <div className="card-body">
          <p className="mb-3">{t("semantics_vs_pragmatics.importance_desc")}</p>

          <h4 className="h6 fw-bold mt-3">
            {t("semantics_vs_pragmatics.practice_title")}
          </h4>
          <p className="mb-2">{t("semantics_vs_pragmatics.practice_source")}</p>
          <div className="row mb-3">
            <div className="col-md-6">
              <div className="border p-3 mb-2">
                <strong>{t("semantics_vs_pragmatics.semantics_label")}</strong>
                <br />
                {t("semantics_vs_pragmatics.semantics_translation")}
              </div>
            </div>
            <div className="col-md-6">
              <div className="border p-3 mb-2">
                <strong>{t("semantics_vs_pragmatics.pragmatics_label")}</strong>
                <br />
                {t("semantics_vs_pragmatics.pragmatics_translation")}
              </div>
            </div>
          </div>
          <p>{t("semantics_vs_pragmatics.practice_explanation")}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">{t("common.conclusion")}</h3>
        </div>
        <div className="card-body">
          <p className="mb-0">{t("semantics_vs_pragmatics.conclusion_text")}</p>
        </div>
      </div>
    </>
  );
}
