import ItemCard from "./item-card";
import type { Book } from "../../types/books.types";
import ItemCardSkeleton from "../skeletons/item-card-skeleton";
import { useTranslation } from "react-i18next";
import type { Group } from "../../types/groups.types";

interface ItemListProps {
  items: Book[] | Group[] | undefined;
  isLoading: boolean;
  isError: boolean;
  isBooks?: boolean;
}

function isBook(item: Book | Group): item is Book {
  return "authors" in item;
}

export default function ItemList({
  items,
  isError,
  isLoading,
  isBooks = true,
}: ItemListProps) {
  const { t } = useTranslation("common");
  if (isError)
    return (
      <h3 className="text-danger  text-center  m-4 rounded-4">
        {t("errors.errorOccurred")}
      </h3>
    );
  if (isLoading) {
    return (
      <div className="container py-5">
        <div className="row g-4 py-5 row-cols-1 row-cols-md-2 row-cols-lg-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <ItemCardSkeleton key={index} isCircle={!isBooks} />
          ))}
        </div>
      </div>
    );
  }
  console.log(items);
  return (
    <div className="container py-5">
      <div className="row g-4 py-5 row-cols-1 row-cols-md-2 row-cols-lg-3">
        {!items ? (
          <h3 className="text-danger  text-center  m-4 rounded-4">
            {t("errors.emptyPage")}
          </h3>
        ) : (
          items.map((item) => {
            if (isBooks || isBook(item)) {
              const book = item as Book;
              return (
                <ItemCard
                  key={book._id}
                  src={book.image}
                  href={book.link}
                  isCircle={!isBooks}
                  title={book.name}
                  authors={book.authors}
                  courseCode={book.courseCode}
                />
              );
            }

            const group = item as Group;
            return (
              <ItemCard
                key={group._id}
                href={group.link}
                isCircle={true}
                title={group.name}
                courseCode={group.courseCode}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
