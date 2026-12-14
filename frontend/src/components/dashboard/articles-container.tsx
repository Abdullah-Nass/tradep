import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { articlesApi } from "../../lib/api/articles.api";
import ArticlesList from "./articles-list";

export default function ArticlesContainer() {
  const { t } = useTranslation("dashboard");
  const { t: tCommon } = useTranslation();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const {
    data: articles = [],
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["articles"],
    queryFn: articlesApi.getAll,
  });

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  if (isError) {
    return (
      <div className="container py-5">
        <h3 className="text-danger text-center">
          {tCommon("errors.errorOccurred")}
        </h3>
      </div>
    );
  }

  return (
    <section
      className="flex-grow-1 overflow-y-auto"
      style={{ height: "100vh" }}
    >
      <div className="container py-5">
        <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between mb-4">
          <div>
            <h2 className="h4 fw-bold mb-3">{t("manage_articles")}</h2>
            <p className="text-body-secondary">
              {t("articles_desc") || "Manage user-submitted articles."}
            </p>
          </div>
        </div>
        <ArticlesList
          articles={articles}
          expandedId={expandedId}
          loading={isLoading}
          onToggleExpand={toggleExpand}
        />
      </div>
    </section>
  );
}
