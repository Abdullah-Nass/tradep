import { useTranslation } from "react-i18next"

export default function MorphemesPage() {
    const { t } = useTranslation("articles")
  return (
    <>
      <h1 className="h2 fw-bold mb-4 text-center">
        {t("morpheme_vs_lexeme.page_title")}
      </h1>
      <p className="mb-4">
        {t("morpheme_vs_lexeme.intro")}
      </p>
      <div className="card mb-4">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">
            {t("morpheme_vs_lexeme.section_1_title")}
          </h3>
        </div>
        <div className="card-body">
          <p className="mb-3">
            {t("morpheme_vs_lexeme.section_1_def")}
          </p>
          <p className="mb-3">
            {t("morpheme_vs_lexeme.categories_title")}
          </p>

          <h4 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.free_morphemes_title")}
          </h4>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.free_morphemes_desc")}
          </p>
          <ul className="mb-3">
            <li>{t("morpheme_vs_lexeme.free_examples")}</li>
          </ul>
          <p className="mb-3">
            {t("morpheme_vs_lexeme.free_independent_note")}
          </p>

          <h4 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.bound_morphemes_title")}
          </h4>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.bound_morphemes_desc")}
          </p>
          <ul className="mb-3">
            <li>
              {t("morpheme_vs_lexeme.prefixes")}
            </li>
            <li>
              {t("morpheme_vs_lexeme.suffixes")}
            </li>
          </ul>
          <p className="mb-3">
            {t("morpheme_vs_lexeme.bound_role")}
          </p>

          <h4 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.bound_types_title")}
          </h4>

          <h5 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.inflectional_title")}
          </h5>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.inflectional_desc")}
          </p>
          <ul className="mb-3">
            <li>
              {t("morpheme_vs_lexeme.inflectional_example")}
            </li>
          </ul>

          <h5 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.derivational_title")}
          </h5>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.derivational_desc")}
          </p>
          <ul className="mb-3">
            <li>
              {t("morpheme_vs_lexeme.derivational_example")}
            </li>
          </ul>
        </div>
      </div>

      <div className="card mb-4">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">
            {t("morpheme_vs_lexeme.section_2_title")}
          </h3>
        </div>
        <div className="card-body">
          <p className="mb-3">
            {t("morpheme_vs_lexeme.section_2_def")}
          </p>

          <h4 className="h6 fw-bold mt-3">{t("morpheme_vs_lexeme.lexeme_props_title")}</h4>

          <h5 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.prop_1")}
          </h5>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.prop_1_example_intro")}
          </p>
          <ul className="mb-3">
            <li>{t("morpheme_vs_lexeme.run_present")}</li>
            <li>{t("morpheme_vs_lexeme.run_continuous")}</li>
            <li>{t("morpheme_vs_lexeme.run_past")}</li>
            <li>{t("morpheme_vs_lexeme.run_singular")}</li>
          </ul>
          <p className="mb-3">
            {t("morpheme_vs_lexeme.run_summary")}
          </p>

          <h5 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.prop_2")}
          </h5>
          <ul className="mb-3">
            <li>
              {t("morpheme_vs_lexeme.noun_example")}
            </li>
            <li>
              {t("morpheme_vs_lexeme.adj_example")}
            </li>
            <li>{t("morpheme_vs_lexeme.verb_example")}</li>
          </ul>

          <h5 className="h6 fw-bold mt-3">
            {t("morpheme_vs_lexeme.prop_3")}
          </h5>
          <p className="mb-2">
            {t("morpheme_vs_lexeme.prop_3_desc")}
          </p>
          <ul className="mb-3">
            <li>
              {t("morpheme_vs_lexeme.prop_3_example")}
            </li>
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-header bg-light">
          <h3 className="h5 fw-bold mb-0">{t("common.conclusion")}</h3>
        </div>
        <div className="card-body">
          <p className="mb-0">
            {t("morpheme_vs_lexeme.conclusion_text")}
          </p>
        </div>
      </div>
    </>
  )
}
