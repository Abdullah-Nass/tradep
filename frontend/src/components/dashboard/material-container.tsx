import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import MaterialModal from "./material-modal";
import AdminTable from "./admin-table";
import { booksApi } from "../../lib/api/books.api";

export default function MaterialContainer() {
  const { t } = useTranslation("dashboard");
  const { t: tCommon } = useTranslation();
  const { data: books = [], isError } = useQuery({
    queryKey: ["books"],
    queryFn: booksApi.getAll,
  });

  const items = books.map((book) => ({
    id: book._id,
    name: book.name,
    courseCode: book.courseCode,
  }));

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
            <h2 className="h4 fw-bold mb-3">{t("manage_material")}</h2>
            <p className="text-body-secondary">{t("material_desc")}</p>
          </div>
          <MaterialModal />
        </div>
        <AdminTable items={items} resource="books" />
      </div>
    </section>
  );
}
