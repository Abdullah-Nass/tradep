import { useTranslation } from "react-i18next";
import whatsappLogo from "../../assets/home/whatsapp_logo.webp";
import facebookLogo from "../../assets/home/facebook_logo.webp";
import mandGroupsLogo from "../../assets/home/mand_groups_logo.svg";
import electGroupsLogo from "../../assets/home/elect_groups_logo.svg";
import { FeaturedCard } from "./featured-card";
import FeatureTitle from "./feature-title";

export default function Groups() {
  const { t } = useTranslation("home");
  const { t: tCommon } = useTranslation("common");

  return (
    <section className="container-fluid shadow-sm bg-light py-5">
      <FeatureTitle title={t("sections.groups_title")} />
      <div className="container">
        <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
          <div className="col d-flex flex-column align-items-start gap-2">
            <h2 className="fw-bold text-secondary">
              {t("sections.students_groups")}
            </h2>
            <p className="text-body-secondary">{t("sections.groups_desc")}</p>
          </div>
          <div className="col">
            <div className="row row-cols-1 row-cols-sm-2 g-4">
              <FeaturedCard
                iconSrc={whatsappLogo}
                iconAlt={t("groups.whatsapp")}
                title={t("groups.freshers")}
                description={t("groups.freshers_wa_desc")}
                href="/"
                label={tCommon("actions.visit")}
              />
              <FeaturedCard
                iconSrc={facebookLogo}
                iconAlt={t("groups.facebook")}
                title={t("groups.freshers")}
                description={t("groups.freshers_fb_desc")}
                href="/"
                label={tCommon("actions.visit")}
              />
              <FeaturedCard
                iconSrc={mandGroupsLogo}
                iconAlt={t("groups.mandatory_groups_title")}
                title={t("groups.mandatory_groups_title")}
                description={t("groups.mandatory_groups_desc")}
                to="/groups/mandatory"
                label={tCommon("actions.visit")}
              />
              <FeaturedCard
                iconSrc={electGroupsLogo}
                iconAlt={t("groups.elective_groups_title")}
                title={t("groups.elective_groups_title")}
                description={t("groups.elective_groups_desc")}
                to="/groups/elective"
                label={tCommon("actions.visit")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
