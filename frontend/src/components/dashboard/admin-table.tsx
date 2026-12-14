import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import DeleteModal from "./delete-modal";

export type AdminResource = "books" | "groups";

export interface AdminItem {
  id: string;
  name: string;
  courseCode: string;
}

export interface AdminTableProps {
  items: AdminItem[];
  resource: AdminResource;
}

export default function AdminTable({ items = [], resource }: AdminTableProps) {
  const { t } = useTranslation("dashboard");
  const { t: tCourses } = useTranslation("courses");
  const { t: tCommon } = useTranslation();

  if (items.length === 0) {
    return (
      <div className="text-center text-body-secondary py-4">
        {tCommon("errors.emptyPage")}
      </div>
    );
  }

  return (
    <Table responsive striped bordered hover className="align-middle mb-0">
      <thead>
        <tr>
          <th>{t("table.name")}</th>
          <th>{t("table.course")}</th>
          <th className="text-center">{t("table.actions")}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => {
          return (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>
                {tCourses(`list.${item.courseCode}`, {
                  defaultValue: item.courseCode,
                })}
              </td>
              <td>
                <DeleteModal id={item.id} resource={resource} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
