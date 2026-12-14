import PageTitle from "../components/common/page-title";
import { useTranslation } from "react-i18next";
import FeatureTitle from "../components/home/feature-title";
import EraCard from "../components/study-plan/era-card";

export default function StudyPlanPage() {
  const { t } = useTranslation("study_plan");
  return (
    <>
      <PageTitle title={t("dept_tree_plan")} />
      <FeatureTitle title={t("title")} className="pt-5" />
      <div className="container py-5">
        <div className="row row-cols-1 row-cols-md-2 g-4">
          <EraCard
            title={t("pre_2023.section_title")}
            mandatoryLink="/study_plan/pre_2023/mandatory"
            electiveLink="/study_plan/pre_2023/elective"
          />
          <EraCard
            title={t("post_2023.section_title")}
            mandatoryLink="/study_plan/post_2023/mandatory"
            electiveLink="/study_plan/post_2023/elective"
          />
        </div>
      </div>
    </>
  );
}
