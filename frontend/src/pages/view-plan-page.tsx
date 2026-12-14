import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import PageTitle from "../components/common/page-title";
import PlanCard from "../components/study-plan/plan-card";

export default function ViewPlanPage() {
  const { era, category } = useParams<{ era: string; category: string }>();
  const { t } = useTranslation("study_plan");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page_title = `${era}.${category}_title` as any;
  const fileName = `${era}.${category}`;
  return (
    <>
      <PageTitle title={t(page_title)} />
      <div className="container py-5">
        <PlanCard fileName={fileName} />
      </div>
    </>
  );
}
