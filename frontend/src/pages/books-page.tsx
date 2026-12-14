import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { booksApi } from "../lib/api/books.api";
import ItemList from "../components/common/item-list";
import PageTitle from "../components/common/page-title";
import { useTranslation } from "react-i18next";
import NotFoundPage from "./not-found-page";

export default function BooksPage() {
  const { category } = useParams<{ category: string }>();
  const { t } = useTranslation("courses");
  const CATEGORIES = new Set(["mandatory", "elective", "tenses_rule"]);
  const {
    data: books,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["books", "category", category],
    queryFn: () => booksApi.getByCategory(category!),
    enabled: !!category && CATEGORIES.has(category),
  });
  if (!category || !CATEGORIES.has(category)) {
    return <NotFoundPage />;
  }
  const pageTitleKey = `categories.${category}_books`;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pageTitle = t(pageTitleKey as any);
  return (
    <>
      <PageTitle title={pageTitle} />
      <ItemList items={books} isLoading={isLoading} isError={isError} />
    </>
  );
}
