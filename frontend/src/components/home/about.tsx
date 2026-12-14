import { useTranslation } from "react-i18next";
import FeatureTitle from "./feature-title";
import BtnLink from "../common/btn-link";

export default function About() {
  const { t } = useTranslation("faculty");
  const { t: tCommon } = useTranslation("common");
  const { t: tHome } = useTranslation("home");
  return (
    <section className="container-fluid bg-white py-5 shadow-sm mb-5">
      <FeatureTitle title={t("about.title")} />
      <div className="container text-center mt-4">
        <h3 className="text-primary">{tHome("sections.dept_head_title")}</h3>
        <p className="mx-auto lead text-justify-hyphen">
          {t("about.history_p1")}
        </p>

        <BtnLink label={tCommon("actions.read_more")} to="/about" fit={true}>
          {tCommon("actions.read_more")}
        </BtnLink>
      </div>
    </section>
  );
}
