import { useTranslation } from "react-i18next";
import DeleteModal from "./delete-modal";
import ArticleCardSkeleton from "../skeletons/article-card-skeleton";
import type { Article } from "../../types/articles.types";
import style from "./article-list.module.scss";

interface ArticlesListProps {
  articles: Article[];
  expandedId: string | null;
  loading: boolean;
  onToggleExpand: (id: string) => void;
}

export default function ArticlesList({
  articles,
  expandedId,
  onToggleExpand,
  loading,
}: ArticlesListProps) {
  const { t } = useTranslation("dashboard");
  const { t: tCommon } = useTranslation();
  if (loading) {
    return (
      <div className="accordion" id="articlesAccordion" aria-busy="true">
        {[...Array(3)].map((_, i) => (
          <ArticleCardSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (articles.length === 0) {
    return (
      <div className="text-center py-5 text-body-secondary">
        {tCommon("noArticles") || "No articles found."}
      </div>
    );
  }
  return (
    <div className="accordion d-flex flex-column gap-3" id="articlesAccordion">
      {articles.map((article: Article) => (
        <div key={article._id} className={`accordion-item ${style.article}`}>
          <h3 className="accordion-header">
            <button
              className={`accordion-button ${
                expandedId !== article._id ? "collapsed" : ""
              }`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#article-${article._id}`}
              aria-expanded={expandedId === article._id}
              aria-controls={`article-${article._id}`}
              onClick={() => onToggleExpand(article._id)}
            >
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 w-100">
                <div className="d-flex flex-column align-items-start">
                  <span className="fw-semibold text-primary">
                    {article.title}
                  </span>
                  <div className="text-muted small mt-1">
                    {t("articles_form.name") || "Author"}: {article.name}
                  </div>
                  <small className="text-body-secondary">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </small>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <DeleteModal id={article._id} resource="articles" />
                </div>
              </div>
            </button>
          </h3>
          <div
            id={`article-${article._id}`}
            className={`accordion-collapse collapse ${
              expandedId === article._id ? "show" : ""
            }`}
            data-bs-parent="#articlesAccordion"
          >
            <div className="accordion-body">
              <div className="prose prose-sm max-w-none">{article.body}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
