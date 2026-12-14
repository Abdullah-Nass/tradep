import PageTitle from "../components/common/page-title";
import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation("faculty");
  return (
    <>
      <PageTitle title={t("about.title")} />
      <div className="container py-5">
        <div className="position-relative row row g-4 py-5">
          <div className="top-0 col-lg-4 col-12 mt-5">
            <div className="position-sticky" style={{ top: "75px" }}>
              <img
                src="/profs/dr.rafat_alrousan_image.webp"
                alt={t("members.rafat_alrousan")}
                className="img-thumbnail"
              />
            </div>
          </div>
          <div className="text-justify-hyphen col-12 col-lg-8 p-3">
            <h2 className="text-subtle-primary text-center font">
              {t("head_of_department_title")}
            </h2>
            <h5 className="text-primary text-center">
              {t("members.rafat_alrousan")}
            </h5>
            <div>
              {t("about.history_p1")} {t("about.history_p2")}
              <div className="fw-bold py-3">{t("about.vision_title")}</div>
              <div className="indent">{t("about.vision_text")}</div>
              <div className="fw-bold py-3">{t("about.message_title")}</div>
              <div className="indent">{t("about.message_text")}</div>
              <div className="fw-bold py-3">{t("about.mission_title")}</div>
              <ul>
                <li className="py-1">{t("about.goals.higher_ed")}</li>
                <li className="py-1">{t("about.goals.developments")}</li>
                <li className="py-1">{t("about.goals.relations")}</li>
                <li className="py-1">{t("about.goals.postgrad")}</li>
                <li className="py-1">{t("about.goals.curriculum")}</li>
                <li className="py-1">{t("about.goals.foundation")}</li>
                <li className="py-1">{t("about.goals.cohesion")}</li>
                <li className="py-1">{t("about.goals.respect")}</li>
                <li className="py-1">{t("about.goals.critical_thinking")}</li>
                <li className="py-1">{t("about.goals.evaluation")}</li>
                <li className="py-1">{t("about.goals.research")}</li>
                <li className="py-1">{t("about.goals.networking")}</li>
                <li className="py-1">{t("about.goals.community")}</li>
                <li className="py-1">{t("about.goals.excellence")}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
