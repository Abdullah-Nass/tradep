import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ItemList from "../components/common/item-list";
import PageTitle from "../components/common/page-title";
import { useTranslation } from "react-i18next";
import NotFoundPage from "./not-found-page";
import { groupsApi } from "../lib/api/groups.api";

export default function GroupsPage() {
  const { category } = useParams<{ category: string }>();
  const { t } = useTranslation("courses");
  const CATEGORIES = new Set(["mandatory", "elective"]);
  const {
    data: groups,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["groups", "category", category],
    queryFn: () => groupsApi.getByCategory(category!),
    enabled: !!category && CATEGORIES.has(category),
  });
  if (!category || !CATEGORIES.has(category)) {
    return <NotFoundPage />;
  }
  const pageTitleKey = `categories.${category}_groups`;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageTitle = t(pageTitleKey as any);
  return (
    <>
      <PageTitle title={pageTitle} />
      <ItemList
        items={groups}
        isLoading={isLoading}
        isError={isError}
        isBooks={false}
      />
    </>
  );
}
