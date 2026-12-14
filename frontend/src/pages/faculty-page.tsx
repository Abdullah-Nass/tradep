import { useTranslation } from "react-i18next";
import FacultyList from "../components/faculty/faculty-list";
import PageTitle from "../components/common/page-title";

export default function FacultyPage() {
  const { t } = useTranslation("faculty");
  return (
    <>
      <PageTitle title={t("directory_title")} />
      <div className="container py-5">
        <FacultyList />
      </div>
    </>
  );
}
