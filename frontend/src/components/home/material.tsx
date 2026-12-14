import { useTranslation } from "react-i18next";
import mandLogo from "../../assets/home/mand_logo.svg";
import electLogo from "../../assets/home/elect_logo.svg";
import trLogo from "../../assets/home/tenses-rule-logo.webp";
import { FeaturedCard } from "./featured-card";
import FeatureTitle from "./feature-title";

export default function Material() {
  const { t } = useTranslation("home");
  const { t: tCommon } = useTranslation("common");

  return (
    <section className="container-fluid py-5" id="featured-3">
      <FeatureTitle title={t("sections.materials_title")} />
      <div className="container">
        <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
          <FeaturedCard
            iconSrc={mandLogo}
            iconAlt={t("sections.mandatory_courses")}
            title={t("sections.mandatory_courses")}
            description={t("sections.mandatory_courses_desc")}
            to="/books/mandatory"
            label={tCommon("actions.visit")}
          />
          <FeaturedCard
            iconSrc={electLogo}
            iconAlt={t("sections.elective_courses")}
            title={t("sections.elective_courses")}
            description={t("sections.elective_courses_desc")}
            to="/books/elective"
            label={tCommon("actions.visit")}
          />
          <FeaturedCard
            iconSrc={trLogo}
            iconAlt={t("sections.summaries_title")}
            title={t("sections.summaries_title")}
            description={t("sections.summaries_desc")}
            to="/books/tenses_rule"
            label={tCommon("actions.visit")}
          />
        </div>
      </div>
    </section>
  );
}
