import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { groupsApi } from "../../lib/api/groups.api";
import AdminTable from "./admin-table";
import GroupsModal from "./groups-modal";

export default function GroupsContainer() {
  const { t } = useTranslation("dashboard");
  const { t: tCommon } = useTranslation();
  const { data: groups = [], isError } = useQuery({
    queryKey: ["groups"],
    queryFn: groupsApi.getAll,
  });

  const items = groups.map((group) => ({
    id: group._id,
    name: group.name,
    courseCode: group.courseCode,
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
            <h2 className="h4 fw-bold mb-3">{t("manage_groups")}</h2>
            <p className="text-body-secondary">{t("groups_desc")}</p>
          </div>
          <GroupsModal />
        </div>
        <AdminTable items={items} resource="groups" />
      </div>
    </section>
  );
}
