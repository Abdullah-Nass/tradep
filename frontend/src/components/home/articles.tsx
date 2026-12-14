import { useTranslation } from "react-i18next";
import ArticleCard from "./article-card";
import FeatureTitle from "./feature-title";

export default function Articles() {
  const { t } = useTranslation("home");
  const { t: tArticle } = useTranslation("articles");

  return (
    <section className="container-fluid py-5">
      <FeatureTitle title={t("sections.articles_title")} />
      <div className="container" id="featured-3">
        <div className="row d-flex justify-content-center g-4 py-5 row-cols-lg-3">
          <ArticleCard
            title={tArticle("morpheme_vs_lexeme.card_title")}
            subtitle={tArticle("morpheme_vs_lexeme.card_desc")}
            to="/articles/morpheme_lexeme"
          />
          <ArticleCard
            title={tArticle("semantics_vs_pragmatics.card_title")}
            subtitle={tArticle("semantics_vs_pragmatics.card_desc")}
            to="/articles/semantics_pragmatics"
          />
        </div>
      </div>
    </section>
  );
}
